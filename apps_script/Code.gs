/**
 * BAFS ASCEND — Backend API & Competency Portal Engine
 * Connected to Google Sheet: 1R7XK_lEm2QfQUEJxjDl-kxP9Fl7TX7ivSk6NGzCbVlg
 *
 * Role & Log Architecture:
 * - Evaluators & Assessees log in via Website (index.html) using Email/Employee_ID + PIN.
 * - Backend verifies SHA-256 Passcode_Hash in '0_Master_Roster' and issues a 2-hour session token.
 * - Evaluators ONLY receive and can score their assigned direct reports (Data Minimization).
 * - Assessments are appended to '0_Assessment_Log' (Append-only Audit Trail, A:K & M:N; Col L is ARRAYFORMULA).
 * - Department tabs (e.g. '6_MKT_PR_Com', '3_HR') auto-pull latest scores via XLOOKUP(..., 0, -1).
 */

const SHEET_ROSTER = '0_Master_Roster';
const SHEET_LOG = '0_Assessment_Log';
const PIN_SALT = 'BAFS_ASCEND_2026:';
const SESSION_TTL_SEC = 7200; // 2 hours

function doGet(e) {
  const params = (e && e.parameter) || {};
  if (params.action === 'ping') {
    return jsonResponse_({ ok: true, service: 'BAFS ASCEND API', timestamp: new Date().toISOString() });
  }
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('BAFS ASCEND — Competency & Gap Portal')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * JSON API Entry Point for external Website (index.html).
 * Note: Client sends Content-Type: text/plain;charset=utf-8 to avoid CORS OPTIONS preflight.
 */
function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const req = JSON.parse(raw);
    const action = req.action || '';

    switch (action) {
      case 'ping':
        return jsonResponse_({ ok: true, service: 'BAFS ASCEND API', timestamp: new Date().toISOString() });
      case 'login':
        return jsonResponse_(apiLogin_(req.identifier, req.pin));
      case 'getSession':
        return jsonResponse_(apiGetSession_(req.token));
      case 'getAssesseeDetail':
        return jsonResponse_(apiGetAssesseeDetail_(req.token, req.assesseeId));
      case 'saveAssessment':
        return jsonResponse_(apiSaveAssessment_(req.token, req.assesseeId, req.actionType, req.cycle, req.items));
      case 'changePin':
        return jsonResponse_(apiChangePin_(req.token, req.oldPin, req.newPin));
      case 'logout':
        return jsonResponse_(apiLogout_(req.token));
      default:
        return jsonResponse_({ ok: false, error: 'Unknown action: ' + action });
    }
  } catch (err) {
    return jsonResponse_({ ok: false, error: err && err.message ? err.message : String(err) });
  }
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// ==================== API ACTIONS ====================

function apiLogin_(identifier, pin) {
  const idClean = String(identifier || '').trim().toLowerCase();
  const pinClean = String(pin || '').trim();
  if (!idClean || !pinClean) {
    return { ok: false, error: 'กรุณากรอก Email หรือรหัสพนักงาน และรหัส PIN' };
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const roster = readRoster_(ss);
  const user = roster.find(r =>
    r.employeeId.toLowerCase() === idClean ||
    (r.email && r.email.toLowerCase() === idClean)
  );

  if (!user) {
    return { ok: false, error: 'ไม่พบผู้ใช้งานนี้ในระบบทะเบียน (0_Master_Roster)' };
  }
  if (user.status !== 'ACTIVE' && user.systemRole !== 'HR_ADMIN') {
    return { ok: false, error: 'บัญชีนี้ยังไม่ได้เปิดใช้งาน (Status: ' + user.status + ')' };
  }

  // Verify Passcode_Hash
  const expectedHash = hashPin_(user.employeeId, pinClean);
  let valid = false;

  if (!user.passcodeHash) {
    // First-time default PIN = 123456 if HR added row without hash
    if (pinClean === '123456') {
      valid = true;
      updateRosterPin_(ss, user.rowNumber, expectedHash, true);
    }
  } else if (user.passcodeHash.indexOf('SET_PIN:') === 0) {
    const plain = user.passcodeHash.substring(8).trim();
    if (pinClean === plain) {
      valid = true;
      updateRosterPin_(ss, user.rowNumber, expectedHash, true);
    }
  } else {
    valid = (user.passcodeHash.toLowerCase() === expectedHash.toLowerCase());
  }

  if (!valid) {
    return { ok: false, error: 'รหัส PIN ไม่ถูกต้อง' };
  }

  const token = Utilities.getUuid();
  const sessionData = {
    employeeId: user.employeeId,
    email: user.email,
    systemRole: user.systemRole
  };
  CacheService.getScriptCache().put('SESS_' + token, JSON.stringify(sessionData), SESSION_TTL_SEC);

  return buildUserPayload_(ss, token, user, roster);
}

function apiGetSession_(token) {
  const sess = requireSession_(token);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const roster = readRoster_(ss);
  const user = roster.find(r => r.employeeId === sess.employeeId);
  if (!user) throw new Error('ไม่พบข้อมูลผู้ใช้ใน Roster');
  return buildUserPayload_(ss, token, user, roster);
}

function apiLogout_(token) {
  if (token) CacheService.getScriptCache().remove('SESS_' + token);
  return { ok: true };
}

function apiGetAssesseeDetail_(token, assesseeId) {
  const sess = requireSession_(token);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const roster = readRoster_(ss);
  const user = roster.find(r => r.employeeId === sess.employeeId);
  const assessee = roster.find(r => r.employeeId === assesseeId);
  if (!user || !assessee) throw new Error('ไม่พบข้อมูลพนักงานที่ต้องการประเมิน');

  const isSelf = assessee.employeeId === user.employeeId;
  const isEvaluator = isAssignedEvaluator_(user, assessee);
  const isAdmin = user.systemRole === 'HR_ADMIN';

  if (!isSelf && !isEvaluator && !isAdmin) {
    throw new Error('คุณไม่มีสิทธิ์เข้าถึงข้อมูลของพนักงานรหัส ' + assesseeId);
  }

  const detail = getEmployeeAssessmentDetail_(ss, assessee);
  return { ok: true, detail };
}

function apiSaveAssessment_(token, assesseeId, actionType, cycle, items) {
  const sess = requireSession_(token);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const roster = readRoster_(ss);
  const evaluator = roster.find(r => r.employeeId === sess.employeeId);
  const assessee = roster.find(r => r.employeeId === assesseeId);
  if (!evaluator || !assessee) throw new Error('ไม่พบข้อมูลผู้ประเมินหรือผู้ถูกประเมิน');

  if (!isAssignedEvaluator_(evaluator, assessee) && evaluator.systemRole !== 'HR_ADMIN') {
    throw new Error('คุณไม่มีสิทธิ์ประเมินพนักงานรหัส ' + assesseeId);
  }

  const cleanItems = Array.isArray(items) ? items : [];
  const mode = (actionType === 'DRAFT') ? 'DRAFT' : 'SUBMITTED';
  const assessCycle = String(cycle || '2026-Q4').trim();

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const logSheet = ss.getSheetByName(SHEET_LOG);
    const lastRow = getTrueLastRow_(logSheet);

    // Build latest state map from existing log so we only append changed/new records
    const latestMap = {};
    if (lastRow >= 2) {
      const existing = logSheet.getRange(2, 1, lastRow - 1, 14).getValues();
      for (let i = 0; i < existing.length; i++) {
        if (String(existing[i][2] || '').trim() === assessee.departmentSheet &&
            String(existing[i][6] || '').trim() === assessee.employeeId) {
          latestMap[String(existing[i][8] || '').trim()] = {
            score: Number(existing[i][9] || 0),
            comment: String(existing[i][10] || '').trim(),
            actionType: String(existing[i][12] || '').trim()
          };
        }
      }
    }

    const nowStr = Utilities.formatDate(new Date(), 'Asia/Bangkok', 'yyyy-MM-dd HH:mm:ss');
    const akRows = [];
    const mnRows = [];
    let seq = lastRow;

    cleanItems.forEach(item => {
      const sc = Number(item.score);
      if (!(sc >= 1 && sc <= 4)) return;
      const skId = String(item.skillId || '').trim();
      if (!skId) return;
      const cmt = String(item.comment || '').trim();
      const prev = latestMap[skId];

      // Append-only: log when new, score/comment changed, or promoted from DRAFT -> SUBMITTED
      const changed = !prev || prev.score !== sc || prev.comment !== cmt || (mode === 'SUBMITTED' && prev.actionType === 'DRAFT');
      if (!changed) return;

      seq++;
      const logId = 'LOG-' + String(seq).padStart(5, '0');
      akRows.push([
        logId,
        nowStr,
        assessee.departmentSheet,
        evaluator.employeeId,
        evaluator.fullName,
        evaluator.email,
        assessee.employeeId,
        assessee.fullName,
        skId,
        sc,
        cmt
      ]);
      mnRows.push([mode, assessCycle]);
    });

    if (akRows.length > 0) {
      const startRow = lastRow + 1;
      // Write A:K and M:N separately so Col L (ARRAYFORMULA Lookup_Key) stays untouched
      logSheet.getRange(startRow, 1, akRows.length, 11).setValues(akRows);
      logSheet.getRange(startRow, 13, mnRows.length, 2).setValues(mnRows);
      SpreadsheetApp.flush();
    }

    const updatedDetail = getEmployeeAssessmentDetail_(ss, assessee);
    const updatedRoster = readRoster_(ss);
    const updatedReports = updatedRoster
      .filter(r => r.status === 'ACTIVE' && isAssignedEvaluator_(evaluator, r))
      .map(sanitizeRosterItem_);

    return {
      ok: true,
      loggedRows: akRows.length,
      actionType: mode,
      detail: updatedDetail,
      directReports: updatedReports
    };
  } finally {
    lock.releaseLock();
  }
}

function apiChangePin_(token, oldPin, newPin) {
  const sess = requireSession_(token);
  const oldClean = String(oldPin || '').trim();
  const newClean = String(newPin || '').trim();
  if (newClean.length < 4) {
    return { ok: false, error: 'รหัส PIN ใหม่ต้องมีอย่างน้อย 4 ตัวอักษร/ตัวเลข' };
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const roster = readRoster_(ss);
  const user = roster.find(r => r.employeeId === sess.employeeId);
  if (!user) return { ok: false, error: 'ไม่พบข้อมูลผู้ใช้' };

  const oldHash = hashPin_(user.employeeId, oldClean);
  if (user.passcodeHash && user.passcodeHash.toLowerCase() !== oldHash.toLowerCase()) {
    return { ok: false, error: 'รหัส PIN เดิมไม่ถูกต้อง' };
  }

  const newHash = hashPin_(user.employeeId, newClean);
  updateRosterPin_(ss, user.rowNumber, newHash, false);
  return { ok: true, message: 'เปลี่ยนรหัส PIN เรียบร้อยแล้ว' };
}

// ==================== INTERNAL HELPERS ====================

function buildUserPayload_(ss, token, user, roster) {
  // Strictly scope directReports to people THIS evaluator must assess
  const directReports = roster
    .filter(r => r.status === 'ACTIVE' && isAssignedEvaluator_(user, r))
    .map(sanitizeRosterItem_);

  const myGap = user.departmentSheet ? getEmployeeAssessmentDetail_(ss, user) : null;

  return {
    ok: true,
    token,
    user: sanitizeRosterItem_(user),
    mustChangePin: user.mustChangePin,
    directReports,
    myGap
  };
}

function sanitizeRosterItem_(r) {
  return {
    employeeId: r.employeeId,
    fullName: r.fullName,
    email: r.email,
    jobFamily: r.jobFamily,
    departmentSheet: r.departmentSheet,
    subFamily: r.subFamily,
    currentRole: r.currentRole,
    currentTier: r.currentTier,
    nextTierRole: r.nextTierRole,
    systemRole: r.systemRole,
    evaluatorId: r.evaluatorId,
    evaluatorName: r.evaluatorName,
    status: r.status,
    totalSkills: r.totalSkills,
    assessedCount: r.assessedCount,
    progressPct: r.progressPct,
    currentFitPct: r.currentFitPct,
    nextTierPct: r.nextTierPct,
    criticalGaps: r.criticalGaps
  };
}

function isAssignedEvaluator_(evaluator, assessee) {
  if (!evaluator || !assessee) return false;
  if (assessee.employeeId === evaluator.employeeId) return false;
  if (assessee.evaluatorId && assessee.evaluatorId === evaluator.employeeId) return true;
  if (assessee.evaluatorEmail && evaluator.email &&
      assessee.evaluatorEmail.toLowerCase() === evaluator.email.toLowerCase()) return true;
  return false;
}

function requireSession_(token) {
  if (!token) throw new Error('Session หมดอายุ กรุณา Login ใหม่');
  const raw = CacheService.getScriptCache().get('SESS_' + token);
  if (!raw) throw new Error('Session หมดอายุหรือไม่มีสิทธิ์ กรุณา Login ใหม่');
  return JSON.parse(raw);
}

function sha256Hex_(str) {
  const raw = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, str, Utilities.Charset.UTF_8);
  return raw.map(b => ('0' + ((b < 0 ? b + 256 : b)).toString(16)).slice(-2)).join('');
}

function hashPin_(employeeId, pin) {
  return sha256Hex_(PIN_SALT + String(employeeId || '').trim().toUpperCase() + ':' + String(pin || '').trim());
}

function updateRosterPin_(ss, rowNumber, hash, mustChange) {
  const sheet = ss.getSheetByName(SHEET_ROSTER);
  sheet.getRange(rowNumber, 21, 1, 2).setValues([[hash, mustChange ? 'TRUE' : 'FALSE']]);
}

function readRoster_(ss) {
  const sheet = ss.getSheetByName(SHEET_ROSTER);
  if (!sheet) return [];
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];
  const rows = sheet.getRange(2, 1, lastRow - 1, 22).getValues();
  const out = [];
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    const eid = String(r[0] || '').trim();
    if (!eid) continue;
    out.push({
      rowNumber: i + 2,
      employeeId: eid,
      fullName: String(r[1] || '').trim(),
      email: String(r[2] || '').trim(),
      jobFamily: String(r[3] || '').trim(),
      departmentSheet: String(r[4] || '').trim(),
      subFamily: String(r[5] || '').trim(),
      currentRole: String(r[6] || '').trim(),
      currentTier: String(r[7] || '').trim(),
      nextTierRole: String(r[8] || '').trim(),
      systemRole: String(r[9] || '').trim(),
      evaluatorId: String(r[10] || '').trim(),
      evaluatorName: String(r[11] || '').trim(),
      evaluatorEmail: String(r[12] || '').trim(),
      status: String(r[13] || '').trim(),
      totalSkills: Number(r[14] || 0),
      assessedCount: Number(r[15] || 0),
      progressPct: Number(r[16] || 0),
      currentFitPct: Number(r[17] || 0),
      nextTierPct: Number(r[18] || 0),
      criticalGaps: Number(r[19] || 0),
      passcodeHash: String(r[20] || '').trim(),
      mustChangePin: String(r[21] || '').trim().toUpperCase() === 'TRUE'
    });
  }
  return out;
}

function getEmployeeAssessmentDetail_(ss, employee) {
  const deptSheet = ss.getSheetByName(employee.departmentSheet);
  if (!deptSheet) return null;

  const lastRow = deptSheet.getLastRow();
  if (lastRow < 9) return null;
  const lastCol = deptSheet.getLastColumn();
  const data = deptSheet.getRange(1, 1, lastRow, lastCol).getValues();

  // Locate employee slot in Row 4 (idx 3) across cols 4..51 (E..AZ)
  let slotCol = -1;
  for (let c = 4; c <= Math.min(51, lastCol - 1); c += 4) {
    if (String(data[3][c] || '').trim() === employee.employeeId) {
      slotCol = c;
      break;
    }
  }

  // Fallback: locate role columns in Reference Matrix (col 53+ / BB+)
  let curRoleCol = -1;
  let nextRoleCol = -1;
  if (slotCol === -1) {
    for (let c = 53; c < lastCol; c++) {
      const title = String(data[4][c] || '').trim();
      if (title === employee.currentRole) curRoleCol = c;
      if (title === employee.nextTierRole) nextRoleCol = c;
    }
  }

  // Read latest score & comment per Skill_ID from Append-only 0_Assessment_Log
  const logSheet = ss.getSheetByName(SHEET_LOG);
  const logLastRow = logSheet ? getTrueLastRow_(logSheet) : 1;
  const logMap = {};
  if (logSheet && logLastRow >= 2) {
    const logs = logSheet.getRange(2, 1, logLastRow - 1, 14).getValues();
    for (let i = 0; i < logs.length; i++) {
      if (String(logs[i][2] || '').trim() === employee.departmentSheet &&
          String(logs[i][6] || '').trim() === employee.employeeId) {
        logMap[String(logs[i][8] || '').trim()] = {
          score: Number(logs[i][9] || 0),
          comment: String(logs[i][10] || '').trim(),
          timestamp: String(logs[i][1] || ''),
          evaluatorName: String(logs[i][4] || ''),
          actionType: String(logs[i][12] || '')
        };
      }
    }
  }

  const skills = [];
  const categoryStats = {};
  let applicableCount = 0;
  let assessedCount = 0;
  let currentFitCount = 0;
  let nextApplicableCount = 0;
  let nextFitCount = 0;
  let criticalGapCount = 0;
  let moderateGapCount = 0;

  for (let r = 8; r < lastRow; r++) {
    const skillId = String(data[r][0] || '').trim();
    if (!skillId) continue;

    const category = String(data[r][1] || '').trim();
    const domain = String(data[r][2] || '').trim();
    const atomicSkill = String(data[r][3] || '').trim();

    let expectedCur = '';
    let expectedNext = '';
    if (slotCol !== -1) {
      expectedCur = data[r][slotCol];
      expectedNext = data[r][slotCol + 3];
    } else {
      expectedCur = curRoleCol !== -1 ? data[r][curRoleCol] : '';
      expectedNext = nextRoleCol !== -1 ? data[r][nextRoleCol] : '';
    }

    const logEntry = logMap[skillId];
    const actualVal = logEntry ? logEntry.score : '';

    const expNum = Number(expectedCur);
    const nextNum = Number(expectedNext);
    const actNum = Number(actualVal);
    const hasExp = !isNaN(expNum) && expNum >= 1;
    const hasNext = !isNaN(nextNum) && nextNum >= 1;
    const hasAct = !isNaN(actNum) && actNum >= 1;

    let gapCur = null;
    if (hasExp && hasAct) gapCur = actNum >= expNum ? 0 : (expNum - actNum);
    let gapNext = null;
    if (hasNext && hasAct) gapNext = actNum >= nextNum ? 0 : (nextNum - actNum);

    if (hasExp) applicableCount++;
    if (hasNext) nextApplicableCount++;
    if (hasAct) assessedCount++;
    if (hasExp && hasAct && actNum >= expNum) currentFitCount++;
    if (hasNext && hasAct && actNum >= nextNum) nextFitCount++;
    if (gapCur !== null && gapCur >= 2) criticalGapCount++;
    if (gapCur !== null && gapCur === 1) moderateGapCount++;

    if (!categoryStats[category]) {
      categoryStats[category] = { category, count: 0, expSum: 0, actSum: 0, actCount: 0, nextSum: 0, nextCount: 0, gapCount: 0 };
    }
    const cs = categoryStats[category];
    cs.count++;
    if (hasExp) cs.expSum += expNum;
    if (hasAct) { cs.actSum += actNum; cs.actCount++; }
    if (hasNext) { cs.nextSum += nextNum; cs.nextCount++; }
    if (gapCur !== null && gapCur > 0) cs.gapCount++;

    skills.push({
      skillId,
      category,
      domain,
      atomicSkill,
      expectedCur: hasExp ? expNum : null,
      expectedNext: hasNext ? nextNum : null,
      actual: hasAct ? actNum : null,
      gapCur,
      gapNext,
      comment: logEntry ? logEntry.comment : '',
      actionType: logEntry ? logEntry.actionType : '',
      updatedAt: logEntry ? logEntry.timestamp : ''
    });
  }

  return {
    employee: sanitizeRosterItem_(employee),
    summary: {
      totalSkills: applicableCount || skills.length,
      assessedCount,
      progressPct: applicableCount ? (assessedCount / applicableCount) : 0,
      currentFitPct: applicableCount ? (currentFitCount / applicableCount) : 0,
      nextTierPct: nextApplicableCount ? (nextFitCount / nextApplicableCount) : 0,
      criticalGapCount,
      moderateGapCount
    },
    categories: Object.values(categoryStats).map(c => ({
      category: c.category,
      count: c.count,
      avgExpected: c.count ? (c.expSum / c.count) : 0,
      avgActual: c.actCount ? (c.actSum / c.actCount) : null,
      avgNext: c.nextCount ? (c.nextSum / c.nextCount) : 0,
      gapCount: c.gapCount
    })),
    skills
  };
}

function getTrueLastRow_(sheet) {
  const colA = sheet.getRange(1, 1, Math.max(sheet.getMaxRows(), 1), 1).getValues();
  for (let i = colA.length - 1; i >= 1; i--) {
    if (String(colA[i][0] || '').trim() !== '') {
      return i + 1;
    }
  }
  return 1;
}

// Keep compatibility if user opens Apps Script internal HTML directly
function getPortalBootstrap() {
  return { authenticated: false, needsManualLogin: true, message: 'กรุณาใช้งานผ่านหน้าเว็บไซต์ BAFS ASCEND (index.html) หรือ Login ด้วย Email + PIN' };
}
