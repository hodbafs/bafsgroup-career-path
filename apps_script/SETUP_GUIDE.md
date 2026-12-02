# คู่มือติดตั้งและใช้งาน BAFS ASCEND Website + Google Sheet Log Backend

## 1. สถาปัตยกรรมการทำงาน
- **หน้าเว็บไซต์ ([index.html](file:///c:/Users/110891/OneDrive%20-%20BAFS/Thanakrit%20(Mann)/Shared%20Documents%20-%20BAFS-HZ%20-%20BAFS-HOD/BAFS-HOD/10_HOD%20Team%20Project/N'Mann/Career%20Path/index.html)):** เป็นจุดเข้าใช้งานหลักสำหรับทุกคน
  - **ก่อนเข้าสู่ระบบ:** สำรวจ 14 Job Families และ Expected Skills ได้
  - **หลังเข้าสู่ระบบ (`Email / รหัสพนักงาน` + `PIN`):**
    - **ผู้ประเมิน (Evaluator):** เห็น **เฉพาะรายชื่อลูกทีมในสังกัดของตนเองเท่านั้น** กดให้คะแนน 1–4 และบันทึกแบบ Draft หรือ Submit
    - **ผู้ถูกประเมิน (Assessee):** เห็น **เฉพาะผล Gap และความพร้อม Next Tier ของตนเองเท่านั้น**
- **Google Sheet (`1R7XK_lEm2QfQUEJxjDl-kxP9Fl7TX7ivSk6NGzCbVlg`):** ทำหน้าที่เป็น Backend เก็บ Log และ Master Data
  - `0_Assessment_Log`: เก็บประวัติคะแนนแบบ Append-only (`Action_Type` = `DRAFT`/`SUBMITTED`, `Assessment_Cycle`)
  - `0_Master_Roster`: เก็บรายชื่อ สิทธิ์ผู้ประเมิน-ผู้ถูกประเมิน และ `Passcode_Hash` (SHA-256)
  - `6_MKT_PR_Com` / `3_HR`: ดึงคะแนนล่าสุดจาก `0_Assessment_Log` มาคำนวณ Gap และ KPI ของแต่ละฝ่ายให้อัตโนมัติ

---

## 2. ขั้นตอน Deploy Apps Script API (ทำครั้งเดียว)
1. เปิด Google Sheet: https://docs.google.com/spreadsheets/d/1R7XK_lEm2QfQUEJxjDl-kxP9Fl7TX7ivSk6NGzCbVlg/edit
2. ไปที่เมนู **Extensions > Apps Script**
3. นำโค้ดทั้งหมดจาก [Code.gs](file:///c:/Users/110891/OneDrive%20-%20BAFS/Thanakrit%20(Mann)/Shared%20Documents%20-%20BAFS-HZ%20-%20BAFS-HOD/BAFS-HOD/10_HOD%20Team%20Project/N'Mann/Career%20Path/apps_script/Code.gs) ไปวางแทนที่ไฟล์ `Code.gs` เดิม แล้วกด **Save**
4. กด **Deploy > New deployment > Web app**:
   - **Execute as:** `Me`
   - **Who has access:** **`Anyone`** *(สำคัญ: ต้องเลือก `Anyone` เพื่อให้ `index.html` เรียก JSON API ได้โดยไม่ติด CORS และระบบจะตรวจสิทธิ์ด้วย PIN + Session Token ฝั่ง Backend อยู่แล้ว)*
5. คัดลอก **Web App URL** (ลงท้ายด้วย `/exec`)

---

## 3. ขั้นตอนเชื่อมต่อกับหน้า Website (`index.html`)
- **วิธีที่ 1 (ผ่านหน้าเว็บ):** เปิด `index.html` > กดไอคอนฟันเฟือง (Settings) > วาง Web App URL แล้วกด **บันทึก & ทดสอบเชื่อมต่อ**
- **วิธีที่ 2 (ฝังถาวรในโค้ดก่อนส่งให้ทีม):** นำ Web App URL ไปใส่ในตัวแปร `DEFAULT_APPS_SCRIPT_API_URL` ในไฟล์ `index.html` เพื่อไม่ให้พนักงานต้องตั้งค่า URL เอง

---

## 4. ข้อมูลบัญชีทดสอบเริ่มต้น (MKT Pilot)
- **PIN เริ่มต้นของทุกบัญชีใน `0_Master_Roster`:** `123456` *(เข้าระบบแล้วกดปุ่ม "เปลี่ยน PIN" เพื่อตั้งรหัสส่วนตัวได้ทันที)*
- ตัวอย่างการ Login ทดสอบสิทธิ์การมองเห็น:
  - **`MKT-001` (`pich.p@bafs.co.th`):** เห็นเฉพาะ 3 Managers (`Tanai`, `Porhatai`, `Jaetnarong`)
  - **`MKT-002` (`tanai.s@bafs.co.th`):** เห็นเฉพาะ `Chariya` ในหน้าประเมิน + ดู Gap ของตัวเองได้
  - **`MKT-004` (`jaetnarong.t@bafs.co.th`):** เห็นเฉพาะ `Unchernporn` และ `Tanatcha` + ดู Gap ของตัวเองได้
  - **`MKT-005` (`chariya.k@bafs.co.th`):** เห็นเฉพาะแท็บ `ผล Gap ของฉัน` (ไม่มีเมนูประเมินคนอื่น)
