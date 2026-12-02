# BAFS ASCEND
## Career & Capability Hub — Antigravity Master Specification

**ชื่อภาษาไทย:** แพลตฟอร์มเส้นทางอาชีพและการพัฒนาทักษะ บาฟส์ กรุ๊ป  
**ชื่ออธิบายระบบ:** BAFS GROUP Career Path  
**Tagline:** เห็นเส้นทาง รู้ทักษะ ก้าวสู่โอกาสใหม่  
**Document version:** 1.0 — 2 November 2026  
**สถานะ:** ข้อกำหนดสำหรับสร้างต้นแบบที่ใช้งานได้และต่อยอดสู่ระบบภายในองค์กร  
**ข้อมูลจริง:** Family / Sub-family / Expected Skills อยู่ระหว่างเตรียม  
**เอกสารนี้เป็นงานเฉพาะ Career Path:** ไม่ผูกกับโครงการ Talent 2+2 หรือแบ่ง UL/YT

---

## 0. วิธีใช้เอกสารนี้กับ Antigravity

ให้ใช้ไฟล์นี้เป็นข้อกำหนดหลักสำหรับออกแบบและพัฒนาเว็บไซต์ BAFS ASCEND โดยอ่านให้ครบก่อนเริ่มเขียนโค้ด

1. สร้างเว็บไซต์ต้นแบบที่ใช้งานได้ครบตามหัวข้อ MVP ด้วยข้อมูลจำลองที่ระบุชัดเจน
2. ให้ความสำคัญกับ Landing / Login / Career Explorer / My Gap เป็นอันดับแรก
3. แยกข้อมูลออกจาก UI เพื่อเปลี่ยนเป็นข้อมูลจริงได้โดยไม่ต้องรื้อหน้าเว็บไซต์
4. สร้าง Mock Data Adapter และ Production API Adapter แยกกัน
5. ถ้ายังไม่มี Identity Provider, API หรือฐานข้อมูลจริง ให้ส่งมอบเป็น Demo Mode พร้อมรายงานสิ่งที่ยังไม่เชื่อมต่อ ห้ามแสดงว่าระบบพร้อมใช้ข้อมูลพนักงานจริงแล้ว
6. ห้ามเผยแพร่ระบบหรือข้อมูลภายในสู่สาธารณะโดยอัตโนมัติ การส่งมอบรอบแรกคือ source code และ preview สำหรับตรวจงาน
7. ปุ่มและเมนูใน MVP ต้องทำงานจริงในขอบเขต Demo; สิ่งที่ยังไม่ทำให้ซ่อนหรือระบุว่าอยู่ระหว่างเตรียม
8. เมื่อขาดข้อมูล ให้ดำเนินงานส่วนที่ไม่ขึ้นกับข้อมูลนั้นต่อได้ พร้อมแยกสมมติฐานไว้ใน README

**ข้อความเริ่มงานที่คัดลอกไปใช้ได้**

> อ่าน BAFS_ASCEND_ANTIGRAVITY_MASTER_SPEC.md ทั้งฉบับ แล้วสร้าง BAFS ASCEND ตามข้อกำหนด เริ่มจากต้นแบบ Responsive ที่มี Landing, Login, Career Explorer ก่อน Login และหลัง Login, Expected Skills, Self-assessment, My Gap และหน้าจัดการข้อมูล HROD แบบ Demo ใช้ทิศทาง Corporate Ascension พร้อมข้อมูลสมมติที่แยกจากข้อมูลจริงอย่างชัดเจน สร้างโครงสร้างข้อมูลและ API Adapter รองรับการนำเข้า Family / Sub-family ภายหลัง แสดงผลให้ตรวจได้ก่อนเชื่อมระบบจริง ห้ามสมมติข้อมูล BAFS GROUP เป็นข้อเท็จจริง และห้าม Deploy สาธารณะเอง

---

## 1. โจทย์และผลลัพธ์ที่ต้องได้

พนักงานต้องตอบคำถามได้ว่า:

- งานที่สนใจอยู่ใน Family และ Sub-family ใด
- งานหรือระดับเป้าหมายนั้นต้องใช้ทักษะอะไร และคาดหวังระดับใด
- ตนเองมีทักษะระดับใด มีข้อมูลจากการประเมินรอบไหน
- มีช่องว่างใดที่ควรพัฒนาก่อน และควรเริ่มจากอะไร

เจ้าของข้อมูลต้องเติมและปรับปรุงข้อมูลได้ โดยไม่ต้องแก้ source code ของแต่ละหน้า

### 1.1 สิ่งที่อ่านได้จากภาพแนบ 1

| รายการในภาพ | ข้อกำหนดที่ต้องทำ |
|---|---|
| Before Login | เลือก 14 Family → Sub-family → Expected Skills |
| After Login | เลือก 14 Family → Sub-family → Expected Skills + Gap ของตนเอง |
| รายการ Mockup พนักงาน 2 คน พร้อม 50% และ 100% | มีผู้ใช้สมมติ 2 คนสำหรับทดสอบสถานะการประเมิน |

ภาพไม่ได้กำหนดรายชื่อ Family จริง, ตำแหน่ง, ระดับทักษะ, สูตร Gap, ผู้ประเมิน, ระบบ Login หรือความหมายแน่ชัดของเปอร์เซ็นต์ จึงต้องแยกข้อเสนอในเอกสารนี้ออกจากข้อมูลที่องค์กรอนุมัติแล้ว

### 1.2 หลักสำคัญของโครงสร้าง

**คงเส้นทาง 3 ขั้นตามภาพ:** Family → Sub-family → Expected Skills

ถ้า Expected Skills ของ Sub-family เดียวกันแตกต่างตามตำแหน่งหรือระดับ ให้เพิ่มตัวเลือก “ตำแหน่ง / ระดับเป้าหมาย” ภายในขั้นที่ 3 ก่อนแสดง Expected Skills ไม่เพิ่มขั้นถาวรที่ทำให้ทุกคนต้องคลิกมากขึ้น หากมีเป้าหมายเดียวให้เลือกให้อัตโนมัติและแสดงชื่อเป้าหมายชัดเจน

### 1.3 นิยาม Before Login สำหรับระบบภายใน

Before Login หมายถึงก่อนเข้าสู่พื้นที่ส่วนบุคคลของแอป ไม่ใช่การอนุญาตให้บุคคลทั่วไปอ่านข้อมูลองค์กรผ่านอินเทอร์เน็ต

- ตั้งค่า Production เริ่มต้นเป็น `catalogAccess = internalOnly`
- ระบบอาจอยู่หลังเครือข่ายองค์กรหรือ Access Gateway ที่ IT อนุมัติ ก่อนเข้าถึงหน้าแอป
- ถ้าเปิดเว็บไซต์ผ่านอินเทอร์เน็ตโดยไม่มี Gateway ให้ผู้ใช้ทั่วไปเห็นเพียง Landing และตัวอย่างสมมติ จนกว่า IT จะอนุมัติการเผยแพร่ Catalog
- API ต้องบังคับสิทธิ์ Catalog ตามการตั้งค่านี้ด้วย การซ่อนหน้า UI อย่างเดียวไม่เพียงพอ
- Demo Mode อาจเปิดดู Catalog สมมติได้ก่อน Login โดยต้องไม่มีข้อมูลจริงปะปน

---

## 2. ชื่อโปรเจกต์และภาษาแบรนด์

### ชื่อหลักที่เสนอ: BAFS ASCEND

ASCEND สื่อถึงการก้าวขึ้นและเติบโต เชื่อมกับภาพขั้นบันไดและเส้นทางอาชีพได้ตรง ใช้ชื่อสั้นบนเมนูและจดจำง่าย

รูปแบบชื่อ:

- Header: **BAFS ASCEND**
- Descriptor: **Career & Capability Hub**
- ชื่อสำหรับเอกสารภายใน: **BAFS ASCEND — BAFS GROUP Career Path**
- Project slug ที่เสนอ: `bafs-ascend` — ยังไม่ได้ตรวจสอบชื่อซ้ำหรือจดทะเบียน

| ตัวเลือกอื่น | แนวคิด | เหมาะเมื่อ |
|---|---|---|
| BAFS HORIZON | เปิดมุมมองสู่โอกาสในอนาคต | ต้องการบุคลิกกว้างและสงบ |
| BAFS NEXT | ก้าวถัดไปของทุกคน | ต้องการชื่อสั้น เป็นกันเอง |
| BAFS ELEVATE | ยกระดับทักษะและศักยภาพ | เน้นพัฒนาความสามารถ |

ใช้ BAFS ASCEND เป็นชื่อทำงานในต้นแบบ โดยออกแบบให้เปลี่ยนชื่อผ่าน Brand Config จุดเดียวได้

### น้ำเสียง

- ภาษาไทยเป็นหลัก เมนูอังกฤษสั้นพร้อมคำอธิบายไทยเมื่อจำเป็น
- ชวนให้สำรวจและพัฒนา ไม่ใช้ถ้อยคำตัดสินคุณค่าพนักงาน
- ใช้ “ทักษะที่ควรพัฒนาต่อ” แทน “จุดอ่อน”
- ใช้ “ความสอดคล้องกับทักษะเป้าหมาย” แทนการรับรองว่า “พร้อมเลื่อนตำแหน่ง”
- ไม่มีคำสัญญาเรื่องการย้ายงาน การเลื่อนตำแหน่ง หรือการปรับเงินเดือน

---

## 3. ขอบเขตงานและสิ่งที่ยังไม่ทำ

### MVP — ต้องทำในรอบต้นแบบ

1. Landing ที่สื่อภาพลักษณ์องค์กรและนำเข้าสู่การสำรวจอาชีพ
2. Login และ Demo Login 2 ผู้ใช้
3. Career Explorer ครบ 3 ขั้น พร้อมค้นหาและกรอง
4. Expected Skills แยกตามตำแหน่ง / ระดับเป้าหมายเมื่อมีข้อมูล
5. My Overview หลัง Login
6. Self-assessment: กรอก บันทึกร่าง ส่งประเมิน และดูสถานะ
7. My Gap: เปรียบเทียบระดับปัจจุบันกับระดับคาดหวัง
8. Development Actions: บันทึกสิ่งที่จะพัฒนาต่อแบบเรียบง่าย
9. HROD Demo: จัดการ Master Data, Preview Import และ Draft / Publish
10. Loading / Empty / Error / No access / Session expired states
11. Responsive, Keyboard navigation และ Reduced motion
12. README, ตัวอย่างโครงสร้างข้อมูล, Data Adapter และผลตรวจรับ

### ระยะเชื่อมระบบจริง

- SSO ตามระบบที่ IT ยืนยัน
- API และฐานข้อมูลจริง พร้อมสิทธิ์ระดับรายการ
- Master Data จริงและการกำกับสิทธิ์ Catalog
- บันทึกประวัติการเปลี่ยนแปลง ข้อมูลสำรอง และทดสอบการกู้คืน
- นำร่องกับกลุ่มพนักงานที่ HROD กำหนด

### ระยะต่อยอด — ไม่บังคับใน MVP

- Manager Review / Calibration
- แผนพัฒนารายบุคคลแบบเต็มรูปแบบและ Approval Workflow
- เชื่อม LMS / HRIS / ข้อมูลการอบรมจริง
- เส้นทางย้ายงานที่องค์กรอนุมัติ พร้อมเส้นเชื่อมตำแหน่ง
- เปรียบเทียบหลายเป้าหมาย, รายงานเชิงภาพรวม, แจ้งเตือนผ่านระบบองค์กร

ห้ามสร้าง Career Ladder หรือเส้นทางเลื่อนตำแหน่งจริงจากการคาดเดา หากยังไม่มีข้อมูลให้ใช้คำว่า “สำรวจทักษะของเป้าหมายนี้”

---

## 4. Art Direction — Corporate Ascension

### 4.1 การตีความภาพแนบ 2

คงแนวคิด “ขั้นบันไดสู่ประตูแห่งโอกาส” และพื้นที่ว่างสำหรับข้อความ แต่เปลี่ยนจากภาพโปสเตอร์อาชีพทั่วไปเป็นสถาปัตยกรรมองค์กรร่วมสมัยที่สงบ มั่นคง และมีพลัง

| องค์ประกอบอ้างอิง | สิ่งที่จะปรับ |
|---|---|
| บันไดหินกว้าง | ขั้นบันไดคอนกรีตละเอียดหรือหินสี Pearl เชื่อมเป็นเส้นทางเดียว |
| ช่องเปิดวงกลม | ช่องเปิดทรงวงรีหรือประตูสถาปัตยกรรมขนาดใหญ่ กรอบ Navy / Brushed Metal |
| เมืองและห้องทำงาน | เส้นขอบฟ้าสมัยใหม่ เงาอาคารและโครงสร้างที่สื่อถึงกลุ่มธุรกิจอย่างนามธรรม |
| คนเดินขึ้นบันได | ไม่จำเป็นต้องมีคน; ใช้สถาปัตยกรรมเป็นภาพหลัก หากมีให้เป็นคนขนาดเล็กและชุดทำงานสุภาพที่ไม่จำกัดเฉพาะชุดสูท |
| ไอคอนลอยรอบประตู | ลดหรือเอาออก เพื่อให้ภาพดูน่าเชื่อถือและไม่รก |
| โทนครีมเขียว | Pearl / Deep Navy / Champagne พร้อมแสงอุ่นเฉพาะจุด |
| ข้อความอยู่ในภาพ | แยกข้อความเป็น HTML จริงเพื่อให้อ่านได้ทุกอุปกรณ์ |

ไม่วาดสถานประกอบการ เครื่องแบบ เครื่องหมาย หรือโลโก้บริษัทขึ้นเอง เส้นขอบฟ้าคือภาพแนวคิด ไม่อ้างว่าเป็นสถานที่จริงของ BAFS GROUP

### 4.2 ภาพ Hero ที่ต้องการ

- Desktop: ภาพด้านขวาราว 55% ข้อความด้านซ้ายราว 45%
- ช่องเปิดอยู่ใกล้ตำแหน่ง 70% ของความกว้างภาพ มีแสงอุ่นจากด้านใน
- พื้นหลังซ้ายเรียบ ลดรายละเอียดเพื่อวางหัวข้อ
- บันไดเริ่มจากขอบล่างขวา นำสายตาเข้าประตู มีมิติสมจริง
- วัสดุ: หินสีอ่อน ผิวโลหะด้าน กระจก และ Navy ที่มีความลึก
- ใช้ความใหญ่ของสถาปัตยกรรม แสง และ Typography สร้างความว้าว
- หลีกเลี่ยงจักรวาล ม่วง Neon อุโมงค์ Sci-fi แสงฟุ้งทั่วภาพ และภาพคนจับมือแบบ Stock

### 4.3 Hero asset brief / Prompt

ใช้เมื่อเครื่องมือสร้างภาพพร้อมใช้งานและมีสิทธิ์สร้าง Asset ในขั้นพัฒนา ภาพแนบ 2 เป็นแรงบันดาลใจเชิงแนวคิด ไม่ใช่ภาพ Background ที่นำมาใส่ทั้งโปสเตอร์

```text
Create an architectural editorial hero background for an internal corporate
career and capability platform called BAFS ASCEND. Premium, credible,
human-centered corporate atmosphere. A monumental sculptural oval gateway
on the right, reached by broad refined pearl-stone steps. Deep navy metal,
subtle brushed champagne details, restrained warm daylight through the portal.
Beyond it, an understated modern business skyline and abstract infrastructure
forms suggesting connected industries, without identifiable real facilities.
Realistic materials, calm authority, precise geometry, soft volumetric light,
generous negative space on the left for real HTML typography. Architectural
photography quality, not a fantasy game scene. No text, no letters, no logos,
no floating icons, no holographic dashboards, no purple neon. Prefer no people.
Wide desktop composition, approximately 16:9, subject positioned right.
```

Mobile variant: วางช่องเปิดกลางค่อนไปล่าง เว้นพื้นที่บนสำหรับข้อความ; ไม่เพียง Crop Desktop จนประตูหรือบันไดขาด

### 4.4 Asset delivery specification

| Asset | ขนาดเป้าหมาย | การใช้งาน |
|---|---|---|
| hero-desktop.webp | ประมาณ 2400 × 1350 | Landing Desktop |
| hero-mobile.webp | ประมาณ 1080 × 1440 | Landing Mobile |
| login-architecture.webp | ประมาณ 1600 × 1600 | แผงภาพ Login |
| ambient-gateway.webp | ประมาณ 1600 × 900 | แถบหัวข้อบางหน้าที่ลดรายละเอียด |

ขนาดเป็นเป้าหมายการผลิต ไม่ใช่ข้อบังคับของไฟล์ต้นฉบับ ใช้ AVIF ได้หาก Workflow รองรับ มี WebP fallback; อย่าแสดงภาพหนักพร้อมกันทั้งหมด

ถ้ายังไม่มีภาพที่สร้างใหม่ ให้สร้าง Architectural Placeholder ด้วย CSS/SVG อย่างประณีตและติดสถานะ Asset pending ในเอกสารส่งมอบ ห้ามใช้ภาพเสีย ลิงก์ภายนอกสุ่ม หรือภาพคนละโทนมาทดแทนโดยไม่แจ้ง

---

## 5. Design System

สีทั้งหมดด้านล่างเป็นข้อเสนอ UI ไม่ใช่ Corporate Brand Guideline ที่ได้รับการรับรอง หากมีคู่มือแบรนด์จริงให้ใช้คู่มือนั้นเป็นหลัก

### 5.1 Design tokens

```css
:root {
  --navy-950: #081B2C;
  --navy-800: #14354D;
  --navy-650: #28516F;
  --pearl-50: #FAFAF7;
  --pearl-100: #F3F3EE;
  --surface: #FFFFFF;
  --champagne-500: #B29361;
  --champagne-100: #EFE6D6;
  --teal-600: #287B75;
  --ink: #162A38;
  --muted: #586875;
  --border: #DCE3E7;
  --success: #24674D;
  --warning: #8B580F;
  --danger: #A33E3E;
  --focus: #1A6EAA;
  --radius-card: 20px;
  --radius-control: 12px;
  --content-max: 1360px;
}
```

Champagne ใช้กับเส้น วัสดุ และ Accent; ข้อความเล็กต้องใช้สีที่ผ่านการตรวจ Contrast จริง ห้ามถือว่าคู่สีทุกคู่ในตารางอ่านได้โดยอัตโนมัติ

### 5.2 Typography

- ภาษาไทย: Noto Sans Thai หรือ Corporate Font ที่มีสิทธิ์ใช้งานบนเว็บ
- ภาษาอังกฤษ: ใช้ฟอนต์เดียวกับไทยเป็นค่าเริ่มต้น ลดจำนวนไฟล์ฟอนต์
- Hero: `clamp(40px, 5vw, 76px)` และทดสอบหัวข้อไทยไม่ถูกตัดบนจอเล็ก
- Body: 16–18px; Line height 1.65–1.8 สำหรับข้อความไทย
- Label / Metadata: 13–14px; ไม่ใช้ข้อความเล็กจางเกินไป
- ใช้ตัวหนาเพื่อสร้างลำดับ ไม่ใส่ Gradient ในข้อความยาว
- ฟอนต์ที่โหลดไม่สำเร็จต้องมี fallback และไม่ทำให้ layout ใช้งานไม่ได้

### 5.3 Layout และองค์ประกอบ

- Spacing scale: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96
- Desktop margin: 40–64px; Mobile: 20–24px
- Surface หลักสีขาวบนพื้น Pearl; Header สีขาวโปร่งบางหรือ Navy ตามบริบท
- Card ขอบบาง เงาเบา; ยกเงาเฉพาะ Hover หรือ Selected
- ใช้เส้นนำสายตาและวงโค้งอ้างอิงประตูเป็นรายละเอียดเฉพาะแบรนด์
- Logo ทางการต้องมาจากไฟล์ที่องค์กรให้เท่านั้น ระหว่างรอใช้ข้อความ BAFS GROUP
- หน้าข้อมูลต้องเรียบ อ่านตารางได้ง่าย ไม่ใช้ภาพ Background หลังข้อมูลทักษะ

### 5.4 Motion

| จุด | Motion |
|---|---|
| เปิด Landing ครั้งแรก | ภาพและหัวข้อ Fade / Translate 12–20px ใน 500–800ms |
| เปลี่ยน Family / Sub-family | Crossfade เนื้อหา 180–250ms |
| เลือกเป้าหมาย | Highlight และแสดง Context ใหม่ 180–250ms |
| บันทึกข้อมูล | สถานะกำลังบันทึก → สำเร็จ ไม่มี Confetti |
| แสดง Gap | Animate ความกว้างแถบสั้น ๆ พร้อมค่าตัวเลขจริง |

ห้าม Mouse-follow tilt, Custom Cursor, Scroll hijacking, Particle เต็มจอ หรือ Loop animation ที่รบกวนการอ่าน เคารพ `prefers-reduced-motion`; ไม่มีข้อมูลใดที่เข้าถึงได้เฉพาะเมื่อ Animation จบ

---

## 6. Information Architecture และ Route

| Route | หน้าที่ | สิทธิ์ |
|---|---|---|
| `/` | Landing | ตามนโยบายเข้าถึงเว็บไซต์ |
| `/explore` | Family → Sub-family → Expected Skills | Catalog entitlement |
| `/login` | เข้าสู่พื้นที่ส่วนบุคคล | ผู้เข้าชมที่เข้าถึงแอปได้ |
| `/auth/callback` | รับผลจากระบบ SSO ถ้าเลือกใช้ SPA SSO | Auth flow |
| `/my` | My Overview | Employee |
| `/my/assessment` | Self-assessment | เจ้าของข้อมูล |
| `/my/gap` | My Gap | เจ้าของข้อมูล |
| `/my/development` | Development Actions | เจ้าของข้อมูล |
| `/admin/catalog` | Master Data และ Version | HROD ที่ได้รับสิทธิ์ |
| `/admin/import` | Validate / Preview / Apply Import | HROD ที่ได้รับสิทธิ์ |
| `/help` | คำอธิบายระดับทักษะ สูตร และติดต่อ HROD | ตามบริบทข้อมูล |

รองรับ Query Parameters เช่น `/explore?family=F01&subfamily=SF01&profile=TP01` โดย Validate ID ทุกครั้ง ห้ามใช้ Query เพื่อข้ามสิทธิ์

Before Login Header: Brand / Explore / How It Works / เข้าสู่ระบบ  
After Login Header: Brand / Explore / My Overview / My Gap / Development / Profile

Admin Menu แสดงเฉพาะผู้มีสิทธิ์; ข้อมูลสิทธิ์ต้องได้จาก Server ไม่รับจาก Query หรือ localStorage

---

## 7. Landing Page — รายละเอียดราย Section

### 7.1 Header

- สูงประมาณ 76–88px บน Desktop
- ซ้ายเป็น Brand Wordmark และ Descriptor ที่ไม่แย่งความเด่น
- ขวาเป็น Navigation และปุ่มเข้าสู่ระบบ
- Sticky ได้เมื่อเลื่อนลง แต่ต้องไม่บัง Focus หรือ Anchor
- Mobile ใช้เมนูที่เปิดปิดด้วย Keyboard ได้และคืน Focus ถูกต้อง

### 7.2 Hero

**Eyebrow:** BAFS GROUP · CAREER & CAPABILITY  
**Headline:** มองเห็นเส้นทาง  
**Headline บรรทัดถัดไป:** ก้าวต่ออย่างมั่นใจ  
**Body:** สำรวจสายงานและทักษะที่คาดหวัง พร้อมมองเห็นสิ่งที่คุณอยากพัฒนาสำหรับก้าวถัดไป  
**Primary CTA:** สำรวจเส้นทางอาชีพ  
**Secondary CTA:** ดูทักษะของฉัน  
**Supporting line:** 14 Job Families · เชื่อมทักษะกับโอกาสในการเติบโต

Primary CTA ไป Career Explorer ภายใต้นโยบาย Catalog; Secondary CTA ไป `/my` ถ้ามี Session หรือไป Login พร้อม Return path ถ้ายังไม่ Login

ถ้าข้อมูลจริงยังไม่พร้อม ให้ Supporting line เป็น “โครงสร้าง 14 Job Families อยู่ระหว่างจัดเตรียมข้อมูล” ในโหมดข้อมูลจริง ห้ามทำให้เข้าใจว่าทั้ง 14 หมวดเผยแพร่ครบแล้ว

ภาพ Hero ไม่บังคับเต็ม 100vh จน CTA หลุดจอ Desktop ทั่วไป ให้เห็นหัวข้อ คำอธิบาย และปุ่มหลักใน First view โดยไม่ต้องเลื่อน

### 7.3 Three-step introduction

1. **Explore** — เลือกสายงานและเป้าหมายที่สนใจ
2. **Understand** — ทำความเข้าใจทักษะที่คาดหวัง
3. **Develop** — มองเห็นทักษะที่อยากพัฒนาต่อหลังเข้าสู่ระบบ

ใช้ข้อมูลสั้น แสดงเป็นแถบเดียวบน Desktop และเรียงลงบน Mobile

### 7.4 Explore preview

- แสดง Family เด่น 4–6 รายการจากข้อมูลที่เผยแพร่จริง หรือ Placeholder ใน Demo
- ไม่เรียก Family ใดว่าเป็นข้อมูลจริงของ BAFS GROUP หากยังไม่รับไฟล์จริง
- CTA: ดู Job Families ทั้งหมด
- จำนวนที่แสดงต้องมาจากข้อมูล ไม่เขียน “14 พร้อมใช้งาน” ตายตัว

### 7.5 Personal growth invitation

พื้น Navy ขนาดกะทัดรัด มีเส้นโค้งสถาปัตยกรรมจาง ๆ

**หัวข้อ:** รู้ว่าต้องพัฒนาอะไร เพื่อก้าวต่อได้ชัดขึ้น  
**ข้อความ:** เข้าสู่ระบบเพื่อเปรียบเทียบทักษะของคุณกับเป้าหมายที่สนใจ และบันทึกสิ่งที่จะเริ่มพัฒนา  
**CTA:** เข้าสู่พื้นที่ของฉัน

### 7.6 Footer

BAFS ASCEND / BAFS GROUP / ใช้งานภายในองค์กร / Help / Privacy information

ช่องทางติดต่อ HROD ต้องใช้ค่าจริงจาก Config หากยังไม่มีให้ระบุ “ช่องทางติดต่ออยู่ระหว่างกำหนด” ไม่สร้างอีเมลขึ้นเอง

---

## 8. Login Page

Desktop: แผงภาพ 55% / แผง Login 45%; Mobile: แผง Login มาก่อน ภาพลดเหลือส่วนประกอบเล็กหรือไม่แสดง

**ข้อความฝั่งภาพ:** Your next step starts with clarity.  
**หัวข้อฟอร์ม:** เข้าสู่ BAFS ASCEND  
**คำอธิบาย:** ใช้บัญชีองค์กรเพื่อดูทักษะและข้อมูลการพัฒนาของคุณ

- ข้อเสนอเริ่มต้นคือ Microsoft 365 / Microsoft Entra ID แต่ต้องยืนยันกับ IT ก่อนเชื่อมจริง
- ถ้า IT ใช้ระบบอื่น ให้เปลี่ยน Auth Adapter โดยคง UI และสิทธิ์ทางธุรกิจเดิม
- ไม่สร้างสมัครบัญชีเองหรือรหัสผ่านใหม่โดยไม่มีข้อกำหนดจากองค์กร
- ปุ่ม SSO ต้องมี Loading, Cancelled, Access denied, Account not provisioned และ Retry
- Return path ต้องเป็น Relative path ที่อนุญาต ไม่รับ External URL เพื่อป้องกัน Redirect ไปเว็บอื่น

### Demo Login

แสดงเฉพาะ Demo build พร้อมป้าย “โหมดสาธิต — ข้อมูลสมมติ” มี 2 ตัวเลือก:

| Demo user | Assessment completion | Skill alignment หลังส่งแบบประเมิน |
|---|---:|---|
| พนักงานตัวอย่าง A | 50%: ตอบ 2 จาก 4 ทักษะ, ยังเป็น Draft | ไม่แสดงผลรวม เพราะยังไม่ส่ง |
| พนักงานตัวอย่าง B | 100%: ตอบ 4 จาก 4 และส่งแล้ว | 75% ตามตัวอย่างสูตรในหัวข้อ 13 |

เปอร์เซ็นต์ 50% / 100% ในภาพต้นฉบับตีความเป็นความคืบหน้าการประเมินเพื่อการสาธิตเท่านั้น ต้องให้ HROD ยืนยันความหมายก่อนใช้กับข้อมูลจริง

อย่าแสดง “Login สำเร็จด้วย Microsoft” เมื่อเป็น Demo Login และห้ามมีทางลัด Demo ใน Production ที่บรรจุข้อมูลจริง

---

## 9. Career Explorer — ก่อน Login

### 9.1 Desktop layout

| พื้นที่ | ความกว้างโดยประมาณ | เนื้อหา |
|---|---:|---|
| Panel 1 | 25% | รายการ Family พร้อมค้นหา |
| Panel 2 | 27% | Sub-family ของ Family ที่เลือก |
| Panel 3 | 48% | เป้าหมายและ Expected Skills |

ที่ 1024–1199px ให้สองรายการแรกอยู่คู่กันและรายละเอียดอยู่ด้านล่าง หาก 3 คอลัมน์ทำให้เนื้อหาทักษะอ่านยาก อย่าบีบตารางจนข้อความไทยแตกเป็นคำสั้น ๆ

### 9.2 Family panel

- หัวข้อ “Job Families” และจำนวนจริงที่โหลดได้
- โครงสร้างเริ่มต้นมี 14 Family Slot แต่ห้ามตั้งชื่อจริงเอง
- Selected state มีขอบ/พื้น/เครื่องหมายและ `aria-selected` ตาม Pattern ที่เลือกใช้
- ค้นหาได้ทั้งชื่อไทยและอังกฤษ ไม่แยกตัวพิมพ์เล็กใหญ่
- Family ที่ยังไม่มีข้อมูลแสดง “กำลังจัดเตรียมข้อมูล” และไม่มีทักษะปลอม
- ไม่ใช้ Department แทน Family โดยอัตโนมัติ เพราะโครงสร้างอาจไม่เหมือนกัน

### 9.3 Sub-family panel

- เลือก Family แล้วโหลดเฉพาะ Sub-family ที่สัมพันธ์กัน
- แสดงชื่อ คำอธิบายสั้น และจำนวนเป้าหมายหากมี
- เมื่อเปลี่ยน Family ต้องล้าง Sub-family / Target เดิมที่ไม่สัมพันธ์กัน
- หากไม่มีข้อมูลให้แสดง “Sub-family ของสายงานนี้อยู่ระหว่างจัดเตรียม”

### 9.4 Expected Skills panel

ส่วนหัวแสดง Family / Sub-family และเป้าหมายที่กำลังดู

| Field | การแสดงผล |
|---|---|
| Skill name | ชื่อที่องค์กรกำหนด |
| Skill category | หมวดจาก Master Data ถ้ามี |
| Description | ความหมาย / ขอบเขตทักษะ |
| Expected level | ระดับที่คาดหวังพร้อมคำอธิบายพฤติกรรม |
| Required / Optional | ความจำเป็นตามโปรไฟล์เป้าหมาย |
| Framework version | Version และวันที่มีผล |

ก่อน Login ไม่แสดง Current Level, Gap, ชื่อพนักงาน หรือผลรวมส่วนบุคคล ใช้ CTA “เข้าสู่ระบบเพื่อดู Gap ของคุณ” ใต้รายการทักษะ โดยไม่ปิดบัง Expected Skills ที่ผู้ใช้มีสิทธิ์อ่าน

### 9.5 Mobile behavior

- ใช้ Stepper: Family → Sub-family → Skills
- แสดงชื่อรายการที่เลือกไว้ด้านบน พร้อมปุ่มย้อนกลับ
- การย้อนกลับต้องคงตำแหน่งเลื่อนและรายการเดิมเท่าที่เหมาะสม
- ไม่บังคับ Swipe และไม่มี Horizontal scroll ทั้งหน้า
- ทักษะเป็น Card; Expand ดูรายละเอียดและพฤติกรรมคาดหวัง

---

## 10. Career Explorer — หลัง Login

คงโครงสร้างเดียวกับก่อน Login เพิ่มข้อมูลของเจ้าของ Session โดย Server เป็นผู้ระบุพนักงาน

### Context bar

- Current context: ตำแหน่งปัจจุบันตามข้อมูลที่องค์กรให้ หากยังไม่มีแสดง “ยังไม่มีข้อมูลตำแหน่งปัจจุบัน”
- Selected target: เป้าหมายที่กำลังสำรวจ
- Assessment source: Self-assessed หรือ Reviewed ตามข้อมูลจริง
- Assessment date / Framework version
- ถ้ายังไม่มีเป้าหมายให้เลือก ห้ามสมมติเป้าหมายจากชื่อแผนก

### ตาราง Expected Skills + My Gap

| คอลัมน์ | รายละเอียด |
|---|---|
| Skill | ชื่อทักษะ |
| Expected | ระดับคาดหวัง |
| Current | ระดับที่ประเมิน พร้อมที่มาของผล |
| Gap | จำนวนระดับที่ควรพัฒนาเพิ่ม |
| Status | ยังไม่ประเมิน / ควรพัฒนา / ตรงตามคาดหวัง / สูงกว่าคาดหวัง |
| Action | ดูพฤติกรรม / ประเมิน / เพิ่มแผนพัฒนา |

- ไม่ใช้สีอย่างเดียวในการแยกสถานะ
- คะแนนร่างแสดงได้เป็น “ตัวอย่างผลจากร่าง” เฉพาะเจ้าของข้อมูล แต่ไม่ใช้คำนวณผลรวมทางการ
- มี Toggle “ดูเฉพาะทักษะที่ควรพัฒนา”
- ไม่มี Personal ranking หรือเปรียบเทียบชื่อพนักงานคนอื่น
- ถ้า Framework เปลี่ยนหลังประเมิน แสดง “ผลประเมินอ้างอิงมาตรฐานรุ่นก่อน” ไม่คำนวณกับรุ่นใหม่เงียบ ๆ

---

## 11. My Overview

หลัง Login เข้าหน้านี้เป็นค่าเริ่มต้น เว้นแต่มี Return path จากการสำรวจ

### เนื้อหา

1. คำทักทายชื่อผู้ใช้ และคำชวนสั้น ๆ “วันนี้อยากเริ่มพัฒนาทักษะไหน”
2. Selected Target พร้อมปุ่มเปลี่ยนเป้าหมาย
3. Assessment completion: ตอบแล้วกี่ทักษะจากทั้งหมด
4. Skill alignment: แสดงเมื่อมีผล Submitted ที่ครบตามเกณฑ์
5. ทักษะที่ควรพัฒนาต่อไม่เกิน 3 รายการ พร้อมที่มาของการเรียงลำดับ
6. Development Actions ที่ยังเปิดอยู่และ Due date ถ้ากำหนด
7. ล่าสุดที่บันทึก / ประเมิน / Version

ไม่แสดงกราฟวงกลมซ้ำหลายวงหรือ KPI ที่ไม่มีความหมาย หลีกเลี่ยงคำว่า “คุณเก่งกว่าพนักงาน X%”

กรณีใหม่ทั้งหมด: แสดง CTA หลัก “เลือกเป้าหมายเพื่อเริ่มต้น” พร้อมภาพ Empty state เล็ก ๆ ไม่แสดง 0% ให้ดูเหมือนทำผลงานไม่ผ่าน

---

## 12. Self-assessment

### Rating scale — ข้อเสนอชั่วคราวสำหรับ Demo

ใช้ 4 ระดับแบบ Configurable โดย HROD ต้องกำหนดพฤติกรรมของแต่ละทักษะ ไม่ใช้คำอธิบายกลางแทน Rubric เฉพาะทักษะในระบบจริง

| ระดับ | Label ตัวอย่าง | ความหมายกลางสำหรับ Demo |
|---|---|---|
| 1 | Foundation | เข้าใจพื้นฐานและทำงานโดยมีผู้แนะนำ |
| 2 | Working | ทำงานตามขอบเขตได้ด้วยตนเอง |
| 3 | Advanced | จัดการกรณีซับซ้อนและแนะนำผู้อื่นได้ |
| 4 | Expert | กำหนดแนวทางหรือพัฒนามาตรฐานในเรื่องนั้นได้ |

- `null` คือยังไม่ประเมิน แยกจากค่าระดับ 1; ห้ามใช้เลข 0 แทนข้อมูลหาย
- ใช้ค่า 1–4 ตาม Rubric ที่ระบุจริง ห้ามเฉลี่ยหรือแปลงข้าม Scale โดยไม่กำหนด Mapping
- มีคำอธิบายพฤติกรรมของ Expected Level และแต่ละตัวเลือก
- ต่อทักษะมี Rating, Note และ Evidence reference แบบข้อความ/ลิงก์ใน MVP
- ไม่บังคับ Upload เอกสารใน MVP ลดภาระการจัดการไฟล์และสิทธิ์ไฟล์
- รองรับ “ยังไม่มีประสบการณ์เพียงพอในการประเมิน” เป็นสถานะที่ไม่เท่ากับคะแนนต่ำ และไม่เข้า Completion แบบตอบครบ

### Draft และ Submit

1. เปิดร่างของรอบและเป้าหมายที่เลือก
2. กรอกคะแนนและหมายเหตุ
3. บันทึกร่างแบบ Explicit save; ถ้ามี Auto-save ต้องแสดงเวลาที่ Server บันทึกสำเร็จจริง
4. Submit เมื่อทักษะที่กำหนดให้ประเมินครบและผ่าน Validation
5. Submitted เป็น Snapshot แก้ทับไม่ได้; การประเมินใหม่สร้าง Revision / รอบใหม่

Draft ที่ยังไม่ครบไม่สามารถ Submit ได้ ต้องระบุทักษะที่ขาดและนำ Focus ไปยังข้อแรกที่ยังไม่ตอบ มี Unsaved changes prompt เมื่อออกจากหน้าเท่านั้น ไม่แสดง Prompt ทุกครั้งที่เปลี่ยนแท็บข้อมูล

หาก Session หมดอายุขณะกรอก ให้คงร่างในหน่วยความจำของหน้าและนำกลับสู่การบันทึกหลัง Login ตามนโยบาย IT โดยไม่เก็บข้อมูลประเมินจริงลง localStorage อัตโนมัติ

---

## 13. สูตร Gap, Completion และ Alignment

สูตรทั้งหมดเป็นข้อเสนอเพื่อสร้างต้นแบบ ไม่ใช่นโยบายประเมินของ BAFS GROUP ที่ยืนยันแล้ว ต้องให้ HROD รับรองก่อนใช้จริง

### 13.1 Gap รายทักษะ

```text
เมื่อ currentLevel เป็น null: gap = null; status = not_assessed
เมื่อมี currentLevel: gap = max(expectedLevel - currentLevel, 0)

current < expected  → development_needed
current = expected  → meets_expectation
current > expected  → exceeds_expectation
```

ทักษะต้องอ้างอิง Skill ID, Scale และ Framework Version ที่เปรียบเทียบกันได้ ห้ามจับคู่โดยชื่อคล้ายกัน

### 13.2 Assessment completion

```text
completion = answeredRequiredItems / totalRequiredAssessmentItems × 100
```

ถ้าไม่มีรายการให้ประเมิน ให้ผลเป็น `null` และข้อความ “ยังไม่มีรายการประเมิน” ไม่หารด้วยศูนย์และไม่แสดง 100%

ตัวอย่าง 2 จาก 4 = 50%, 4 จาก 4 = 100% โดยค่า 100% หมายถึงตอบครบเท่านั้น

### 13.3 Skill alignment — ใช้เกณฑ์ตรงตามคาดหวัง

ระดับทักษะเป็นลำดับเชิงพฤติกรรม ไม่ควรแสดงว่าระดับ 2 มีทักษะเป็น 2 เท่าของระดับ 1 จึงใช้สัดส่วนทักษะที่ตรงหรือสูงกว่าเป้าหมายในต้นแบบ

```text
alignment = count(currentLevel >= expectedLevel) / totalRequiredSkills × 100
```

เงื่อนไข:

- ใช้เฉพาะ Required Skills ของ Target Profile และ Framework Version เดียวกัน
- ต้องมี Submitted Assessment และค่าปัจจุบันครบทุก Required Skill
- ถ้าข้อมูลไม่ครบ ให้ `alignment = null` และแสดง Coverage แทน เช่น “มีผลประเมิน 2 จาก 4 ทักษะ”
- ถ้าไม่มี Required Skills ให้ `alignment = null`
- Optional Skills แสดง Gap แยกได้ แต่ไม่รวมสูตรนี้
- เกินเป้าหมายไม่ทำให้ Alignment เกิน 100%
- ไม่ใช้คะแนนของหลายรอบมาต่อรวมโดยไม่มีนโยบายกำหนด

### 13.4 Dataset คำนวณสำหรับ Demo B

| Skill ID | Expected | Current | Gap | ตรงตามคาดหวังหรือสูงกว่า |
|---|---:|---:|---:|---|
| SK_DEMO_01 | 3 | 2 | 1 | ไม่ใช่ |
| SK_DEMO_02 | 2 | 2 | 0 | ใช่ |
| SK_DEMO_03 | 2 | 3 | 0 | ใช่ |
| SK_DEMO_04 | 3 | 3 | 0 | ใช่ |

Completion = 100%; Alignment = 3 / 4 = 75%; ทักษะที่ควรพัฒนา = 1 รายการ

**ข้อความกำกับผล:** “ผลนี้แสดงความสอดคล้องกับทักษะเป้าหมายตามข้อมูลประเมินที่มี เพื่อใช้วางแผนพัฒนา” ไม่ใช้เป็นผลตัดสินเลื่อนตำแหน่งอัตโนมัติ

### 13.5 ลำดับการพัฒนาตัวอย่าง

เรียง Required Skills ที่ Gap > 0 โดย `priority` ที่ HROD กำหนดก่อน จากนั้น Gap มากก่อน และ Skill name เพื่อให้ผลคงที่ ไม่สร้าง Priority จาก AI เอง ทักษะที่ยังไม่ประเมินอยู่ในกลุ่ม “ประเมินเพิ่มเติม” แยกจากกลุ่ม Gap

---

## 14. My Gap และ Development Actions

### My Gap

- แสดง Target, Assessment source, วันที่, Version และ Coverage ไว้ใกล้ผลรวม
- แถบ Expected / Current คู่กันแบบ Horizontal พร้อมตัวเลขและคำอธิบาย
- ใช้ตารางเป็นมุมมองหลัก ไม่บังคับ Radar chart เพราะทักษะหลายรายการจะอ่านยาก
- Filter: ทั้งหมด / ควรพัฒนา / ตรงตามคาดหวัง / ยังไม่ประเมิน
- CTA ต่อรายการ: เพิ่มสิ่งที่จะพัฒนา
- ถ้ามีผลเก่าให้เลือกดูประวัติ โดยไม่แก้ Snapshot เดิม

### Development Actions — MVP แบบเรียบง่าย

| Field | กฎ |
|---|---|
| Skill reference | ผูก Skill / Target / Framework Version |
| Action title | ต้องมี ไม่เกิน 160 ตัวอักษร |
| Action description | สิ่งที่จะลงมือทำ |
| Type | Learn / Practice / Coaching / Work Assignment |
| Due date | ไม่บังคับ |
| Status | Planned / In progress / Completed |
| Reflection | ข้อสังเกตหลังทำ ไม่บังคับ |

เสนอชื่อกิจกรรมทั่วไปได้ เช่น “ขอฝึกปฏิบัติงานร่วมกับผู้มีประสบการณ์” แต่ห้ามสร้างชื่อหลักสูตรหรืออ้างว่ามีหลักสูตรจริงในองค์กร บันทึกกิจกรรมเสร็จแล้วไม่เพิ่ม Current Level อัตโนมัติ ต้องประเมินใหม่ตามกระบวนการ

---

## 15. Roles และสิทธิ์

| การกระทำ | Catalog visitor ที่ได้รับอนุญาต | Employee | HROD Catalog Admin | HROD Assessment Admin |
|---|---|---|---|---|
| ดู Published Catalog | ได้ | ได้ | ได้ | ได้ |
| ดูร่าง Catalog | ไม่ได้ | ไม่ได้ | ได้ | ตามสิทธิ์เพิ่ม |
| ดูคะแนนตนเอง | ไม่ได้ | ได้ | เฉพาะตนเอง | เฉพาะตนเองและขอบเขตที่ได้รับมอบหมาย |
| แก้ร่างประเมินตนเอง | ไม่ได้ | ได้ | เฉพาะตนเอง | เฉพาะตนเอง |
| แก้ Master / Publish | ไม่ได้ | ไม่ได้ | ได้ | ไม่ได้ เว้นได้รับอีก Role |
| อ่านผลของพนักงานอื่น | ไม่ได้ | ไม่ได้ | ไม่ได้โดยอัตโนมัติ | เฉพาะ Scope ที่อนุมัติ |
| Export ผลประเมิน | ไม่ได้ | ปิดใน MVP | ไม่ได้ | ปิดจนกำหนดนโยบาย |

- แยก Technical Admin ออกจากสิทธิ์อ่านผลประเมิน ไม่ให้ผู้ดูแลระบบอ่านผลทุกคนโดยอัตโนมัติ
- Manager Role เป็นระยะต่อยอด ต้องมีข้อมูล Reporting line จริงและนโยบายอนุญาตก่อน
- ทุก API ตรวจสิทธิ์และ Scope ของข้อมูล ไม่พึ่งการซ่อนปุ่ม
- การมี Role ซ้อนกันต้องตรวจอย่างชัดเจน ใช้ Least privilege เป็นค่าเริ่มต้น

---

## 16. Master Data และแบบข้อมูล

### Entity ขั้นต่ำ

| Entity | Key fields |
|---|---|
| Family | id, code, nameTh, nameEn, description, sortOrder, status |
| SubFamily | id, familyId, code, nameTh, nameEn, description, status |
| TargetProfile | id, subFamilyId, titleTh, titleEn, levelCode, frameworkVersionId, status |
| Skill | id, code, nameTh, nameEn, category, scaleId, description |
| SkillRubric | skillId, frameworkVersionId, levelValue, label, behavioralIndicators |
| TargetSkillRequirement | targetProfileId, skillId, frameworkVersionId, expectedLevel, isRequired, priority |
| FrameworkVersion | id, versionLabel, effectiveFrom, state, publishedAt, publishedBy |
| EmployeeProfile | id, identitySubject, tenantId, displayName, currentTargetProfileId, active |
| Assessment | id, employeeId, targetProfileId, frameworkVersionId, cycleId, revision, state, rowVersion, submittedAt |
| AssessmentItem | assessmentId, skillId, currentLevel, responseStatus, note, evidenceReference |
| DevelopmentAction | id, employeeId, targetProfileId, frameworkVersionId, skillId, title, type, status, dueDate, reflection |
| RoleAssignment | identitySubject, role, organizationScope, validFrom, validTo |
| AuditEvent | id, actorId, action, entityType, entityId, timestamp, correlationId |

ทุกข้อมูลที่แก้ไขได้ควรมี `createdAt`, `updatedAt`, `updatedBy` และ Version สำหรับตรวจ Concurrent update ตามความเหมาะสม

### ความสัมพันธ์

- Family หนึ่งมีหลาย Sub-family
- Sub-family หนึ่งมีหนึ่งหรือหลาย Target Profiles
- Target Profile หนึ่งมีหลาย Skill Requirements ตาม Version
- Skill เดียวถูกใช้หลาย Target ได้ โดย Expected Level อาจต่างกัน
- Assessment ผูกพนักงาน เป้าหมาย และ Version ที่แน่นอน
- ถ้าข้อมูลไม่มี Position / Level ให้สร้าง Target Profile กลางที่ HROD ยืนยัน ไม่บังคับคิดตำแหน่งขึ้นเอง
- Stable ID ต้องไม่ผูกกับชื่อที่เปลี่ยนได้ ห้ามใช้ Array index เป็น Persistent ID
- ถ้ามีหลายบริษัทในกลุ่ม ใช้ Organization / Scope mapping ที่กำหนดชัด ไม่ตีความว่า Family ที่มีเหมือนกันต้องมีมาตรฐานเดียวกันเสมอ

### Seed data pattern

```json
{
  "dataMode": "demo",
  "frameworkVersion": {
    "id": "FW_DEMO_1",
    "versionLabel": "DEMO v1",
    "state": "published"
  },
  "family": {
    "id": "F_DEMO_01",
    "code": "DEMO-F01",
    "nameTh": "สายงานตัวอย่าง 01",
    "nameEn": "Demo Family 01",
    "status": "published"
  },
  "subFamily": {
    "id": "SF_DEMO_01",
    "familyId": "F_DEMO_01",
    "nameTh": "กลุ่มงานย่อยตัวอย่าง 01",
    "status": "published"
  },
  "targetProfile": {
    "id": "TP_DEMO_01",
    "subFamilyId": "SF_DEMO_01",
    "titleTh": "เป้าหมายตัวอย่าง 01",
    "levelCode": "DEMO-L1",
    "frameworkVersionId": "FW_DEMO_1"
  }
}
```

สร้าง Demo 14 Family Slots โดยมี 3 Family ที่มีข้อมูลครบเพื่อทดสอบการเปลี่ยนรายการ อีก 11 รายการระบุ Pending อย่างชัดเจน แต่สามารถเลือกดู Empty state ได้ Dataset สำหรับตัวอย่างคำนวณต้องมี Target ที่มี Required Skills 4 รายการตามหัวข้อ 13

Production ต้องไม่สร้าง 14 ชื่อปลอมมาทดแทนข้อมูลที่ยังขาด การตั้งค่าจำนวนเป้าหมาย 14 ใช้เพื่อแจ้งความครบถ้วนของการนำเข้า ไม่ Hard-code จำกัดระบบไว้ตลอดไป

---

## 17. ไฟล์ข้อมูลที่ HROD ต้องเตรียม

รับข้อมูลเป็น Excel หรือ CSV ได้ โดย Import ผ่าน Server ที่ตรวจสิทธิ์ใน Production ส่วน Demo ใช้ไฟล์จำลองใน Browser ได้

| Sheet / CSV | คอลัมน์จำเป็น |
|---|---|
| Families | family_id, family_code, name_th, name_en, description, sort_order, status |
| SubFamilies | subfamily_id, family_id, subfamily_code, name_th, name_en, description, status |
| TargetProfiles | target_profile_id, subfamily_id, title_th, title_en, level_code, framework_version_id, status |
| Skills | skill_id, skill_code, name_th, name_en, category, scale_id, description |
| SkillRubrics | skill_id, framework_version_id, level_value, label, behavioral_indicators |
| Requirements | target_profile_id, skill_id, framework_version_id, expected_level, is_required, priority |
| FrameworkVersions | framework_version_id, version_label, effective_from, state |
| EmployeeMapping | employee_id, identity_subject, tenant_id, current_target_profile_id, active |

`EmployeeMapping` เป็นข้อมูลจำกัดสิทธิ์ ต้องนำเข้าผ่านช่องทางที่องค์กรอนุมัติ ห้ามเก็บใน Public Repository หรือไฟล์ JSON ของ Frontend

### Import workflow

1. Upload → Parse → Validate
2. แสดงจำนวนเพิ่ม / เปลี่ยน / ไม่เปลี่ยน / ผิดพลาด พร้อม Sheet และแถว
3. ตรวจ Duplicate ID, Foreign key, Expected Level นอก Scale, Rubric ขาด และ Required field
4. รับ Boolean แบบที่กำหนดไว้ชัด เช่น `true` / `false` ไม่เดาว่าช่องว่างคืออะไร
5. Preview ความต่างก่อน Apply
6. Apply เป็น Draft แบบ Transaction; ถ้ามี Error ต้องไม่ลงข้อมูลบางส่วนโดยเงียบ ๆ
7. Preview หน้า Explorer จาก Draft ได้เฉพาะ Admin
8. Publish เป็น Immutable Version พร้อมวันที่มีผล

การ Import แถวหายไม่ใช่คำสั่งลบอัตโนมัติ ใช้ Retire / Archive ที่ระบุชัด; Published Version ที่ถูกใช้ประเมินแล้วต้องยังเปิดดูประวัติได้

ถ้ามี Export CSV ในอนาคต ต้องจัดการ Cell ที่เริ่มด้วยเครื่องหมายสูตรเพื่อป้องกัน Spreadsheet formula execution

---

## 18. HROD Admin ในต้นแบบ

- แถบเมนู Families / Sub-families / Profiles / Skills / Versions / Import
- Data table พร้อม Search, Filter และแสดง Status
- Edit ผ่าน Drawer หรือหน้าฟอร์มที่มี Validation
- Draft ไม่ปรากฏต่อ Employee จน Publish
- ปุ่ม Preview / Publish มี Summary ของสิ่งที่เปลี่ยน และการยืนยันภายในหน้า
- Demo สามารถจำลองการแก้และ Publish ในหน่วยความจำของแอป พร้อมปุ่ม Reset Demo
- แสดงข้อความ “ข้อมูลสาธิตจะถูกรีเซ็ตเมื่อเริ่ม Session ใหม่” หากไม่ได้เก็บถาวร
- บันทึก Published จริงต้องมี API, Permission และ Audit Log ก่อนใช้ Production

ไม่ให้ Catalog Admin เปลี่ยนผลคะแนนพนักงานผ่านหน้าจอนี้

---

## 19. Technical Architecture สำหรับ Antigravity

### 19.1 แนวทางต้นแบบที่เสนอ

- Frontend: React + TypeScript + Vite เพื่อจัดการหน้าหลายสถานะและแยก Component ได้ชัดเจน
- ใช้ Package versions ที่รองรับร่วมกัน ณ วันที่พัฒนา และ Commit Lockfile
- Styling: CSS tokens + Component styles; ใช้ Utility CSS ได้หากทีมถนัด แต่ต้องคง Design System
- Client routing ต้องรองรับ Direct link และ Refresh โดยเลือก History fallback หรือ Hash routing ให้ตรงกับ Hosting
- Mock repository ใช้ข้อมูลจำลองเท่านั้น ไม่ฝังข้อมูลพนักงานจริงใน Bundle
- Production repository เรียก API ที่องค์กรอนุมัติ
- แยก Calculation functions เป็น Pure functions ที่ทดสอบได้
- ปิด Analytics / Third-party tracking เป็นค่าเริ่มต้น

### 19.2 โครงสร้างโฟลเดอร์ที่เสนอ

```text
bafs-ascend/
  public/
    assets/
  src/
    app/
    components/
    features/
      landing/
      auth/
      career-explorer/
      assessment/
      skill-gap/
      development/
      admin/
    domain/
      models.ts
      calculations.ts
      validation.ts
    data/
      contracts/
      mock/
      api/
    config/
      brand.ts
      feature-flags.ts
    styles/
  docs/
    data-dictionary.md
    deployment.md
    production-readiness.md
  tests/
  .env.example
  README.md
```

โครงสร้างเป็นแนวทาง เปลี่ยนได้หากความรับผิดชอบยังแยกชัด ไม่ต้องเพิ่ม Framework หรือบริการเพียงเพื่อให้ดูซับซ้อน

### 19.3 ถ้าต้องการ index.html + Google Apps Script + GitHub

เป็นทางเลือกสำหรับต้นแบบเบา ๆ แต่ไม่ใช่ข้อกำหนดที่ผู้ใช้ยืนยันในงานนี้

- Frontend แบบ Static ไม่สามารถป้องกันข้อมูลส่วนตัวได้ด้วย JavaScript ฝั่งเดียว
- GitHub ใช้เก็บ Source ที่ไม่มีข้อมูลลับได้; การเปิด Pages เป็น Public ต้องไม่ทำให้ Catalog ภายในถูกเผยแพร่
- Apps Script ต้องพิสูจน์ตัวตนและตรวจสิทธิ์จริงทุกคำขอ ไม่รับ Employee ID หรือ Email จาก Client แล้วเชื่อทันที
- ต้องทำ Proof of Concept เรื่อง Auth, Cross-origin requests, Deployment identity และ Access policy ก่อนเลือกเป็น Production
- ไม่แนะนำให้เพิ่มหลายบริการเชื่อมต่อกันโดยยังไม่มีผู้ดูแลและหลักฐานว่า Auth ทำงานครบ
- ห้ามใช้ Google Sheet ที่เปิดลิงก์สาธารณะเป็นฐานข้อมูลผลประเมิน

หากผู้ใช้เลือก Single HTML ภายหลัง ให้คง Domain Model และ Adapter contract ในเอกสารนี้ ไม่ลดสิทธิ์หรือปลอม SSO เพื่อให้เหลือไฟล์เดียว

### 19.4 Production boundary

Frontend → Authenticated API → Authorization / Domain services → Database

เลือก Backend / Database / Hosting ตามมาตรฐาน IT ขององค์กร เอกสารนี้ไม่สมมติว่ามี Azure, Firebase หรือบริการใดเปิดใช้อยู่แล้ว

Static Hosting ใช้ส่ง UI ได้ แต่ข้อมูลส่วนบุคคลและการบันทึกต้องผ่านบริการที่ตรวจสิทธิ์ ไม่ Commit ผลประเมินลง Git

---

## 20. API contract ที่ต้องเตรียม

ทุก Endpoint ที่มีข้อมูลส่วนบุคคลต้องตรวจ Session / Access token และ Business permission ฝั่ง Server

| Method | Path | หน้าที่ |
|---|---|---|
| GET | `/api/catalog/families` | Published Families ตาม Catalog entitlement |
| GET | `/api/catalog/subfamilies?familyId=...` | Sub-families ที่สัมพันธ์กัน |
| GET | `/api/catalog/profiles?subFamilyId=...` | เป้าหมายที่เผยแพร่แล้ว |
| GET | `/api/catalog/profiles/:id/requirements` | Expected Skills พร้อม Version และ Rubric |
| GET | `/api/me` | ข้อมูลเจ้าของ Session และสิทธิ์ |
| GET | `/api/me/assessments?targetProfileId=...` | รายการรอบ/Revision ของตนเอง |
| POST | `/api/me/assessments` | สร้าง Draft สำหรับ Target และ Version |
| PATCH | `/api/me/assessments/:id` | บันทึกร่างพร้อม Concurrency token |
| POST | `/api/me/assessments/:id/submit` | ตรวจความครบและ Submit |
| GET | `/api/me/gap?assessmentId=...` | ผล Gap จาก Snapshot ของตนเอง |
| GET/POST | `/api/me/development-actions` | อ่าน / เพิ่มกิจกรรมพัฒนา |
| PATCH | `/api/me/development-actions/:id` | แก้กิจกรรมของตนเอง |
| POST | `/api/admin/imports/validate` | Parse / Validate / Preview โดยยังไม่เปลี่ยน Catalog |
| POST | `/api/admin/imports/:id/apply` | Apply Draft ที่ตรวจผ่าน |
| POST | `/api/admin/framework-versions/:id/publish` | Publish Version ที่พร้อม |

Admin CRUD อื่นให้สร้างตาม Entity ที่ใช้จริงและ Permission matrix ไม่เปิด Generic table editor ที่อ่านได้ทุกตาราง

### Error และ Concurrency

- `401`: Session ไม่ถูกต้องหรือหมดอายุ
- `403`: ไม่มีสิทธิ์
- `404`: ไม่พบหรือไม่อนุญาตให้เปิดเผยว่ามีรายการนั้น
- `409`: Version เปลี่ยน / บันทึกชนกัน / Submit ซ้ำที่สถานะไม่ตรง
- `422`: Validation ไม่ผ่าน พร้อม Field errors
- `429`: มีการเรียกถี่เกินไป
- `5xx`: บริการขัดข้อง พร้อม Correlation ID ที่ไม่มีข้อมูลส่วนบุคคล

Submit และ Apply Import ต้องป้องกันคำขอซ้ำด้วย Idempotency mechanism ตามการออกแบบ Backend ส่วน PATCH ต้องไม่เขียนทับ Draft รุ่นใหม่ที่เปิดจากอีกหน้าต่างโดยไม่เตือน

---

## 21. Identity และการปกป้องข้อมูล

### ถ้าเลือก Microsoft Entra ID

- ใช้ไลบรารี Authentication ที่รองรับอย่างเป็นทางการ ไม่เขียน OAuth flow เอง
- สำหรับ SPA ใช้ Authorization Code Flow + PKCE และ Redirect URI ประเภท SPA
- ไม่ใส่ Client Secret ใน JavaScript หรือ Build-time variable ของ Frontend
- Client ID / Tenant ID เป็น Config ที่เปิดเผยได้ แต่ไม่ได้เป็นหลักฐานยืนยันตัวตนของผู้ใช้
- API ตรวจ Signature, Issuer, Audience, Lifetime และ Scope / Role ของ Access token ด้วย Middleware ที่เหมาะสม
- ใช้ Token สำหรับ API นี้ ไม่รับ Microsoft Graph token หรือ ID token แทน Access token ของ API
- ผูกบัญชีจาก Tenant / Subject identifier ที่ยืนยันแล้ว ไม่ใช้เพียงอีเมลจากแบบฟอร์ม
- ตรวจ Employee active status และ Application entitlement หลัง SSO; Login ผ่านไม่ได้แปลว่ามีสิทธิ์ทุกข้อมูล

### ข้อกำหนดทั่วไป

- ไม่ส่งคะแนนของพนักงานอื่นลง Browser แล้วค่อย Filter
- ไม่ฝัง API keys, Secrets, Employee mapping หรือผลประเมินใน Repo / Frontend Bundle
- ไม่เก็บผลประเมินจริงหรือ Token ผ่าน Custom localStorage code ที่ไม่ได้รับการออกแบบร่วมกับ IT
- ถ้าเลือก Cookie session ต้องใช้ Secure / HttpOnly / SameSite และมี CSRF protection ตามรูปแบบระบบ
- แยก Dev / Demo / Staging / Production และฐานข้อมูลแต่ละ Environment
- Response ของข้อมูลส่วนบุคคลต้องไม่ Cache แบบ Shared; ใช้นโยบาย Private / No-store ตามประเภทข้อมูล
- Logs ไม่บันทึก Token, หมายเหตุประเมิน หรือหลักฐานทั้งข้อความ
- Limit ความยาว Note / URL และ Escape เนื้อหา ไม่ Render HTML จากไฟล์นำเข้าหรือช่อง Note โดยตรง
- Logout ต้อง Clear Client cache ของข้อมูลส่วนตัว และทดสอบ Browser Back ไม่เปิดข้อมูลที่ยังค้างอยู่
- ให้ HROD / IT กำหนดอายุข้อมูล การเข้าถึง และกระบวนการแก้ไขข้อมูลก่อน Production

เอกสารนี้ไม่กำหนดระยะเวลาเก็บข้อมูลหรือฐานกฎหมายแทนผู้รับผิดชอบองค์กร

---

## 22. States ที่ต้องออกแบบ

| State | ข้อความ / พฤติกรรม |
|---|---|
| ยังไม่เลือก Family | เลือกสายงานเพื่อเริ่มสำรวจ |
| Family ไม่มี Sub-family | ข้อมูลกลุ่มงานย่อยอยู่ระหว่างจัดเตรียม |
| Target ไม่มี Requirements | ทักษะที่คาดหวังของเป้าหมายนี้อยู่ระหว่างจัดเตรียม |
| ค้นหาไม่พบ | ไม่พบรายการที่ตรงกัน พร้อมปุ่มล้างคำค้น |
| ไม่มีผลประเมิน | เริ่มประเมินเพื่อดูทักษะที่ควรพัฒนา |
| มีร่างบางส่วน | ประเมินแล้ว 2 จาก 4 ทักษะ พร้อมปุ่มทำต่อ |
| ไม่ครบสำหรับ Alignment | แสดง Coverage และเหตุผลที่ยังไม่มีผลรวม |
| Catalog loading | Skeleton ขนาดคงที่ ไม่กระโดด Layout |
| API error | โหลดข้อมูลไม่สำเร็จ พร้อม Retry โดยไม่ล้างคำตอบร่าง |
| Session expired | เข้าสู่ระบบอีกครั้งเพื่อบันทึกต่อ |
| ไม่มี Employee mapping | บัญชีนี้ยังไม่ได้รับการเชื่อมโยงกับข้อมูลพนักงาน |
| ไม่มีสิทธิ์ | คุณยังไม่มีสิทธิ์เข้าถึงส่วนนี้ พร้อมทางกลับ |
| Version เปลี่ยน | มีมาตรฐานรุ่นใหม่ เลือกดูประวัติหรือเริ่มประเมินใหม่ |
| บันทึกชนกัน | มีการเปลี่ยนแปลงจากอีกหน้าต่าง ให้โหลดข้อมูลล่าสุดก่อน |

ห้ามใช้ 0%, Dash และ Empty Card แทนทุก State โดยไม่บอกความหมาย

---

## 23. Responsive, Accessibility และ Performance

### Responsive

- ทดสอบอย่างน้อย 390px, 768px, 1024px และ 1440px
- รองรับข้อความไทยยาว ชื่อ Family 2–3 บรรทัด และ Browser zoom 200%
- Touch target เป้าหมายไม่น้อยกว่า 44 × 44px
- Mobile ไม่มี Hover-only action และไม่มี Tooltip เป็นแหล่งข้อมูลเดียว
- ตารางบนจอเล็กแปลงเป็น Card หรือมีพื้นที่เลื่อนเฉพาะตารางพร้อม Label ชัดเจน

### Accessibility

- ตั้ง `lang="th"`, Heading hierarchy และ Landmarks ถูกต้อง
- เป้าหมาย Contrast: ข้อความทั่วไปอย่างน้อย 4.5:1, ข้อความใหญ่ 3:1; ตรวจจาก Render จริง
- Focus visible ทุก Control และอ่านลำดับด้วย Keyboard ได้
- Input มี Label และ Error association; Form ไม่ใช้ Placeholder แทน Label
- Status save / load ประกาศผ่าน Live region อย่างพอดี
- Chart มีข้อความ/ตารางค่าเดียวกัน ไม่พึ่งสีอย่างเดียว
- Decorative background ใช้ Alt ว่างหรือ CSS background; ภาพสาระสำคัญมี Alt ที่อธิบายความหมาย

### Performance targets สำหรับตรวจต้นแบบ

- Hero Desktop เป้าหมายไม่เกินประมาณ 500KB หลังปรับคุณภาพ; Mobile ประมาณ 300KB
- Preload เฉพาะ Asset Hero ที่จำเป็น ไม่ Lazy-load ภาพสำคัญเหนือ Fold
- Lazy-load ภาพรองและ Admin code
- ไม่มี WebGL / Video background เป็นข้อบังคับ
- เป้าหมาย CLS ≤ 0.1 และ LCP ≤ 2.5 วินาทีในเงื่อนไขทดสอบที่บันทึกไว้ ไม่อ้างเป็นผลวัดจริงจนทดสอบแล้ว
- ถ้าทดสอบบนเครื่องมือไม่ได้ ให้ระบุข้อจำกัดและส่งผล Static / Build checks แทน ห้ามแต่งคะแนน Performance

---

## 24. Implementation Sequence

### Phase 1 — Foundation + Visual Direction

- Brand config, Tokens, Layout, Navigation
- Landing / Login และ Hero placeholder หรือ Asset ที่ได้รับอนุญาต
- Responsive เบื้องต้น

### Phase 2 — Core Career Explorer

- Mock Dataset และ Domain Model
- Family → Sub-family → Target / Expected Skills
- Search, Selection reset, Deep links และ Empty states

### Phase 3 — Personal Experience

- Demo Login A / B
- Self-assessment Draft / Submit
- My Overview / My Gap / Development Actions
- Calculation functions และ Data source labels

### Phase 4 — Content Administration

- HROD Demo, Import validation, Draft / Preview / Publish
- Version history ที่มีผลต่อ Assessment

### Phase 5 — Production Integration

- ยืนยันระบบ SSO และ Catalog access กับ IT
- เชื่อม API / Database และสิทธิ์
- นำเข้าข้อมูลจริงผ่าน Validation
- ตรวจสิทธิ์เชิงลบ, Pilot และการกู้คืนข้อมูล

แต่ละ Phase ส่ง Preview ที่กดได้พร้อมสรุปงานค้าง การผ่านต้นแบบไม่เท่ากับผ่าน Production readiness

---

## 25. Acceptance Criteria และการทดสอบที่มีความหมาย

### Visual / UX

- [ ] ชื่อ BAFS ASCEND และ Descriptor ใช้สม่ำเสมอ แก้ได้จาก Config
- [ ] Hero มีประตู / บันได / แสงตาม Corporate Ascension และข้อความเป็น HTML
- [ ] Landing ดูเป็นองค์กร มี CTA ชัด และภาพไม่รบกวนการอ่าน
- [ ] หน้าข้อมูลใช้พื้นเรียบ ไม่วางตารางบนภาพ Background
- [ ] Desktop และ Mobile ใช้โครงสร้างที่เหมาะสม ไม่มีเนื้อหาทับหรือหลุดจอ
- [ ] Keyboard และ Reduced motion ใช้งานได้

### Core function

- [ ] Demo มี 14 Family Slots โดยแยกข้อมูลพร้อมใช้และ Pending
- [ ] เปลี่ยน Family แล้วไม่มี Sub-family หรือ Target ของ Family เดิมค้าง
- [ ] เมื่อเปลี่ยน Target ชุด Requirements และ Context เปลี่ยนตรงกัน
- [ ] Before Login แสดงเฉพาะ Catalog ที่มีสิทธิ์ ไม่มี Current / Gap ส่วนบุคคล
- [ ] Login A เห็น Completion 50% และไม่แสดง Alignment รวมจากร่าง
- [ ] Login B เห็น Completion 100%, Alignment 75% และ Gap ตามตัวอย่าง
- [ ] บันทึกร่าง Submit และแสดงผลตามสถานะได้จริงใน Demo
- [ ] คะแนนเกิน Expected มี Gap = 0 แต่แสดงสถานะสูงกว่าคาดหวัง
- [ ] ข้อมูลหายเป็น null ไม่ใช่ 0 และไม่มี NaN / Infinity
- [ ] Development Action เสร็จแล้วไม่เปลี่ยนคะแนนอัตโนมัติ

### Data / API / Permission สำหรับ Production

- [ ] Import แถวผิดไม่ทำให้ข้อมูลบางส่วนถูก Publish
- [ ] Version เก่ายังใช้เปิดประวัติผลเดิมได้
- [ ] ผู้ใช้ A เรียก Assessment ID ของ B แล้วถูกปฏิเสธฝั่ง Server
- [ ] Employee เรียก Admin API โดยตรงไม่ได้ แม้แก้ Client role
- [ ] Catalog Admin อ่านคะแนนคนอื่นไม่ได้หากไม่ได้รับ Assessment scope
- [ ] Token ของ Tenant / Audience ที่ไม่ตรงถูกปฏิเสธ
- [ ] บันทึก Draft รุ่นเก่าทับรุ่นใหม่ไม่ได้โดยเงียบ ๆ
- [ ] Submit ซ้ำไม่สร้างผลซ้ำ
- [ ] Logout แล้วข้อมูลของคนก่อนหน้าไม่ปรากฏให้ผู้ใช้ถัดไป
- [ ] Production ไม่เปิด Demo login หรือโหลด Seed data ที่มีข้อมูลบุคคลจริง

### Test scope ที่ควรมี

- Unit: สูตร Completion / Gap / Alignment, Missing data, Empty requirements, Version mismatch
- Integration: Server authorization, Draft → Submit, Concurrency และ Import validation
- End-to-end: เลือก Family จนดู Gap, Login A / B, บันทึกร่าง, กลับเข้าใช้งาน และ Mobile navigation
- Visual QA: ตรวจหน้า Landing / Login / Explorer / My Gap ที่ขนาดจอที่กำหนด

อย่าเพิ่ม Tests ที่ตรวจเพียงว่าข้อความ Static ตรงกับ source ให้เน้นพฤติกรรม การคำนวณ และสิทธิ์ที่อาจผิดแล้วกระทบข้อมูล

---

## 26. สิ่งที่ Antigravity ต้องส่งมอบ

1. Source code ที่รันได้ พร้อมคำสั่งติดตั้ง / Development / Build ใน README
2. Preview สำหรับตรวจรอบแรก และ Screenshot สำคัญเมื่อสภาพแวดล้อมรองรับ
3. Mock Dataset ที่แยกจาก Production และระบุความหมายตัวอย่างทุกชุด
4. Data Dictionary และตัวอย่างคอลัมน์นำเข้า
5. Brand / Feature Config และตำแหน่งเปลี่ยน Asset
6. API contracts / Repository interfaces และรายการที่ยังเป็น Mock
7. Test results ที่รันจริง พร้อมข้อจำกัดที่ยังไม่ทดสอบ
8. Production readiness report: Auth, API, Data, Permission, Hosting และงานค้าง
9. ห้ามใส่ Credential จริงในไฟล์ส่งมอบ `.env.example` ต้องมีเฉพาะชื่อค่าและ Placeholder

หากมีหน้าใดเป็นภาพจำลองหรือฟังก์ชันยังไม่เชื่อมต่อ ให้แจ้งโดยตรง ห้ามใช้คำว่า Complete หรือ Production-ready ครอบคลุมส่วนที่ยังไม่ทำ

---

## 27. รายการที่ต้องยืนยันก่อนใช้ข้อมูลจริง

| เรื่อง | ผู้รับผิดชอบที่เสนอ | ค่าที่ใช้ในต้นแบบระหว่างรอ |
|---|---|---|
| ชื่อโปรเจกต์ | เจ้าของโครงการ | BAFS ASCEND เป็นชื่อเสนอหลัก |
| รายชื่อ 14 Family / Sub-family | HROD | Demo IDs และ Pending states |
| ตำแหน่ง / ระดับเป้าหมาย | HROD / หน่วยงานเจ้าของงาน | Demo Target Profile |
| Skill definitions / Rubric / Scale | HROD / SME | Scale 1–4 ตัวอย่าง |
| ความหมาย 50% / 100% | HROD | Assessment completion |
| ผู้ประเมินและรอบประเมิน | HROD | Self-assessment Demo |
| สูตร Alignment และวิธีใช้งานผล | HROD | สัดส่วน Required Skills ที่ตรงตามคาดหวัง |
| Corporate font / Logo / Brand colors | Corporate Communications | Tokens ข้อเสนอและ Text wordmark |
| Catalog ก่อน Login เข้าถึงจากไหน | IT / เจ้าของข้อมูล | Internal-only หรือ Demo Catalog |
| SSO และบัญชีที่มีสิทธิ์ | IT / HROD | Demo Login แยกชัดเจน |
| Hosting / API / Database | IT | Adapter architecture ยังไม่ผูกผู้ให้บริการ |
| อายุข้อมูล / Scope การอ่านผล | HROD / IT / ผู้รับผิดชอบข้อมูล | ไม่เปิดผลให้ผู้อื่นโดยอัตโนมัติ |

ตารางนี้เป็นรายการเตรียมเชื่อมระบบจริง ไม่ใช่เหตุให้หยุดสร้างต้นแบบ Landing และ Career Explorer

---

## 28. เอกสารอ้างอิงด้าน Authentication

ตรวจสอบเอกสาร Microsoft สำหรับแนวทาง Auth ในวันที่จัดทำ Spec; ผู้พัฒนาต้องตรวจความเข้ากันได้กับไลบรารีและการตั้งค่าจริงขององค์กรอีกครั้ง

- [Microsoft identity platform — OAuth 2.0 authorization code flow](https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow)
- [Microsoft identity platform — Access tokens and validation](https://learn.microsoft.com/en-us/entra/identity-platform/access-tokens)
- [MSAL — Public and confidential client applications](https://learn.microsoft.com/en-us/entra/identity-platform/msal-client-applications)

ส่วน Microsoft อ้างอิงเฉพาะข้อกำหนด Auth ที่เกี่ยวข้อง ไม่ได้แปลว่าองค์กรยืนยันเลือก Microsoft Entra ID หรือสถาปัตยกรรม Production แล้ว

---

## 29. Final Build Instruction

สร้างประสบการณ์ที่ทำให้พนักงานรู้สึกว่า “เห็นก้าวถัดไปของตัวเอง” ตั้งแต่หน้าแรก ความว้าวมาจากสถาปัตยกรรม แสง พื้นที่ว่าง และรายละเอียดที่ประณีต ส่วนหน้าที่ใช้ทำงานต้องอ่านง่ายและตอบสนองรวดเร็ว

แกนหลักที่ห้ามหลุดคือ:

**ก่อน Login: 14 Family → Sub-family → Expected Skills**  
**หลัง Login: เส้นทางเดิม + Current Skills + Personal Gap**

ทำต้นแบบให้ครบด้วยข้อมูลสมมติที่ตรวจสอบได้ เตรียมรับข้อมูลจริงโดยไม่รื้อ UI และแสดงสถานะการเชื่อมต่อระบบอย่างตรงไปตรงมา
