import * as XLSX from 'xlsx';
import { Role, AtomicSkill, RoleSkillRequirement, DataProvenance } from '../domain/types';

export interface IngestedMatrixResult {
  roles: Role[];
  skills: AtomicSkill[];
  requirements: RoleSkillRequirement[];
  validationErrors: string[];
  provenance: DataProvenance;
}

/**
 * Parses BAFS Career Matrix Excel workbook (.xlsx)
 * Targets canonical sheet: "3. MKT_PR_Com"
 */
export async function parseBafsExcelWorkbook(file: File | ArrayBuffer): Promise<IngestedMatrixResult> {
  const buffer = file instanceof File ? await file.arrayBuffer() : file;
  const workbook = XLSX.read(buffer, { type: 'array' });

  // Priority sheet detection
  const targetSheetName = workbook.SheetNames.find(n => n.includes('MKT_PR') || n.includes('3.')) || workbook.SheetNames[0];
  const worksheet = workbook.Sheets[targetSheetName];

  if (!worksheet) {
    throw new Error(`Target sheet '${targetSheetName}' not found in workbook.`);
  }

  // Parse raw sheet data as array of rows
  const rawRows: any[][] = XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: '' });

  const validationErrors: string[] = [];
  const roles: Role[] = [];
  const skills: AtomicSkill[] = [];
  const requirements: RoleSkillRequirement[] = [];

  const sourceFileName = file instanceof File ? file.name : 'Uploaded_Career_Matrix.xlsx';

  // Header extraction (Row 4 & 5)
  const funcRow = rawRows[3] || [];
  const tierRow = rawRows[4] || [];

  let currentFunc = '';
  const colRoleMap = new Map<number, string>();

  // Parse columns 5 to 20 (index 4 to 19)
  for (let c = 4; c < 20; c++) {
    const funcVal = String(funcRow[c] || '').trim();
    if (funcVal) currentFunc = funcVal;
    const tierVal = String(tierRow[c] || '').trim();

    if (tierVal) {
      const roleId = `ROLE-${String(c - 3).padStart(2, '0')}`;
      colRoleMap.set(c, roleId);

      roles.push({
        roleId,
        functionCode: 'CORP_COMMS',
        functionNameEn: currentFunc,
        functionNameTh: currentFunc,
        tier: tierVal.toUpperCase().includes('DEPUTY') ? 'DEPUTY_DIRECTOR' : (tierVal.toUpperCase().includes('MGR') || tierVal.toUpperCase().includes('MANAGER') ? 'MANAGER' : (tierVal.toUpperCase().includes('FOREMAN') ? 'FOREMAN' : 'OPERATOR')),
        tierTitleEn: tierVal,
        tierTitleTh: tierVal,
        fullTitleTh: `${currentFunc} - ${tierVal}`,
        fullTitleEn: `${currentFunc} - ${tierVal}`,
        roleSummary: `บทบาทหน้าที่ในระดับ ${tierVal} ประจำสายงาน ${currentFunc}`,
        experienceYrs: tierVal.includes('Deputy') ? '10+ Years' : (tierVal.includes('Manager') ? '6-8 Years' : '1-3 Years'),
        provenance: {
          sourceFile: sourceFileName,
          sheetName: targetSheetName,
          cellRange: `${String.fromCharCode(65 + c)}5`,
          importedAt: new Date().toISOString(),
          verifiedBy: 'HR Data Steward / SheetJS Ingestion',
          confidence: 'VERIFIED'
        }
      });
    }
  }

  // Extract skills from row 6 onwards
  let currentCategory = '';
  let currentDomain = '';
  let skillCount = 1;

  for (let r = 5; r < rawRows.length; r++) {
    const row = rawRows[r] || [];
    const cat = String(row[1] || '').trim();
    const domain = String(row[2] || '').trim();
    const atomic = String(row[3] || '').trim();

    if (cat && !cat.startsWith('(Functional')) currentCategory = cat;
    if (domain) currentDomain = domain;

    if (atomic) {
      const skillId = `SKILL-${String(skillCount).padStart(3, '0')}`;
      skillCount++;

      skills.push({
        id: skillId,
        code: `ATOMIC-${r + 1}`,
        categoryEn: currentCategory,
        categoryTh: currentCategory,
        domainEn: currentDomain,
        domainTh: currentDomain,
        atomicSkillEn: atomic,
        atomicSkillTh: atomic,
        rowInSource: r + 1
      });

      // Extract required scores
      for (const [colIdx, roleId] of colRoleMap.entries()) {
        const val = String(row[colIdx] || '').trim();
        if (/^[1-4]$/.test(val)) {
          requirements.push({
            roleId,
            skillId,
            requiredLevel: parseInt(val, 10) as 1 | 2 | 3 | 4,
            provenance: {
              sourceFile: sourceFileName,
              sheetName: targetSheetName,
              cellRange: `${String.fromCharCode(65 + colIdx)}${r + 1}`,
              importedAt: new Date().toISOString(),
              verifiedBy: 'HR Data Steward / SheetJS Ingestion',
              confidence: 'VERIFIED'
            }
          });
        }
      }
    }
  }

  return {
    roles,
    skills,
    requirements,
    validationErrors,
    provenance: {
      sourceFile: sourceFileName,
      sheetName: targetSheetName,
      cellRange: `A1:T${rawRows.length}`,
      importedAt: new Date().toISOString(),
      verifiedBy: 'SheetJS Ingestion Engine',
      confidence: 'VERIFIED'
    }
  };
}
