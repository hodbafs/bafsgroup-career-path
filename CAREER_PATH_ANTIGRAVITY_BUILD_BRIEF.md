# CAREER & GROWTH — Antigravity Build Brief

Version: 1.0 | Prepared: 19 October 2026
Pilot department: Marketing / PR / Communication
Input department spelling supplied by owner: “Marketing / PR / Comminication”
Document language: Thai with English implementation terms

## 0. คำสั่งเริ่มงานสำหรับ Antigravity

คุณคือทีม Product Designer, UX Engineer และ Full-stack Engineer ให้สร้างเว็บไซต์ Career & Growth จากเอกสารนี้และไฟล์แนบ สร้างประสบการณ์ระดับผู้บริหารที่ดูโดดเด่น ใช้งานได้จริง และตรวจสอบที่มาของข้อมูลได้ เป้าหมายคือให้พนักงานเห็นทางเติบโต หัวหน้าสนับสนุนการพัฒนา และ HR บริหารข้อมูลอาชีพอย่างเป็นระบบ

ลงมือสร้างโค้ดและทดสอบ ไม่หยุดเพียงเสนอแผน ใช้ repository และ stack ที่มีอยู่ก่อน หากเริ่มใหม่ให้เลือกเทคโนโลยีตามข้อ 17 สร้าง Landing Page, Hero และ Login ให้สมบูรณ์เป็นลำดับแรก แล้วเชื่อมหน้าภายในตามขอบเขต V1 ห้ามอ้างว่าระบบ Production พร้อมหากยังเป็น Demo หรือยังไม่มี Identity Provider

### ข้อเท็จจริงและสถานะไฟล์

- ภาพอ้างอิง 3 ภาพได้รับการตรวจดูแล้ว รายละเอียดในข้อ 3
- ยังไม่ได้รับหรืออ่าน Excel ในขั้นตอนจัดทำเอกสารนี้ ไม่มีชื่อตำแหน่ง ระดับ Competency หรือเส้นทางใดได้รับการยืนยันจาก Excel
- ผู้ใช้จะนำ Excel จริงของฝ่าย Marketing / PR / Communication มาแนบให้ Antigravity อ่าน
- อย่าสร้างข้อเท็จจริงของฝ่ายนี้จากความรู้ทั่วไป อย่านำตำแหน่งตัวอย่างไปนำเสนอเป็นข้อมูลจริง
- ชื่อผลิตภัณฑ์ BAFS Career & Growth เป็นชื่อเสนอ ใช้เป็นค่าปรับแก้ได้ ไม่ถือว่าเป็น Brand Guideline ที่รับรองแล้ว
- เอกสารนี้เป็น Build Specification ไม่ใช่ผลวิเคราะห์ Excel และไม่ใช่เว็บไซต์ที่สร้างเสร็จ

### ลำดับความสำคัญของแหล่งข้อมูล

1. คำสั่งล่าสุดของเจ้าของโครงการ
2. Excel จริง: โครงสร้างตำแหน่ง เงื่อนไข ทักษะ และข้อมูลทางธุรกิจ
3. ภาพอ้างอิง: ทิศทางภาพและบรรยากาศ
4. เอกสารนี้: UX, Interaction, สถาปัตยกรรม และ Acceptance Criteria

เมื่อข้อมูลขัดกัน บันทึกความขัดแย้ง แยกส่วนที่ยังไม่ยืนยัน และทำส่วนอื่นต่อ ห้ามรวมข้อมูลที่ขัดกันแบบเงียบ ๆ

## 1. ผลลัพธ์และขอบเขต

### V1 — ต้องส่งมอบและใช้งานได้

1. Responsive Landing Page พร้อม Hero, การเล่าเรื่อง, Career Preview และ CTA
2. Login Page ที่มีทุกสถานะ พร้อมแยก Demo ออกจาก Corporate Login ชัดเจน
3. App Shell: Navigation, Search, Notifications และ Profile menu
4. My Overview: ตำแหน่งปัจจุบัน เป้าหมาย และสิ่งที่ทำต่อ
5. Career Explorer: Map + List + Filters + Keyboard navigation
6. Role Detail และ Compare Roles จากข้อมูล Excel ที่ยืนยันแล้ว
7. My Profile, Skill Gap และ IDP ที่แยกข้อมูลจริง/สาธิต
8. Manager Workspace และ HR Import/Review Workspace
9. Executive Overview ที่ไม่แต่งตัวเลขและไม่สร้างข้อมูลพนักงานขึ้นเอง
10. Import pipeline พร้อม Mapping, Validation, Provenance และการเผยแพร่แบบ Draft → Review → Publish

V1 อนุญาตให้ใช้ Local Demo persistence สำหรับข้อมูลผู้ใช้จำลอง แต่ต้องแสดงสถานะ Demo บนหน้าที่เกี่ยวข้อง ข้อมูลพนักงานจริงต้องใช้ระบบจัดเก็บและสิทธิ์ฝั่ง Server ห้ามเก็บใน public bundle หรือ localStorage

### V2 — เตรียม Extension points แต่ไม่ทำปุ่มหลอกว่าใช้ได้แล้ว

Internal Jobs, Project Marketplace, Mentoring, LMS/HRIS sync, Certification expiry, Career Conversation scheduling, AI Assistant และ Succession ให้แสดงเป็น Roadmap ในเอกสารส่งมอบ ไม่ใส่ Feature ที่ยังไม่ทำในเมนูหลัก หากจำเป็นต้องแสดง ให้ระบุ “ยังไม่เปิดใช้งาน” และอธิบายชัดเจน

## 2. Product Principles

- Career Path ต้องมีเงื่อนไขและที่มา ไม่ใช่เส้นทางที่วาดจากความรู้สึก
- Growth ไม่เท่ากับ Promotion: แยกแผนพัฒนา ความพร้อม และตำแหน่งว่าง
- ไม่ใช้คะแนนความพร้อมรวมจนกว่า HR รับรองเกณฑ์และน้ำหนัก
- ใช้ข้อมูลที่ไม่มีเป็น “ยังไม่มีข้อมูล” ไม่ใช้ 0 หรือ “ไม่ผ่าน” แทน
- พนักงานต้องรู้ว่าตนเองทำอะไรต่อได้ใน 10 วินาทีแรกหลัง Login
- ทุก CTA ต้องไปปลายทางจริง มี loading/success/error หรือ disabled พร้อมเหตุผล
- กราฟทุกชิ้นต้องมีคำนิยาม ช่วงเวลา จำนวนฐานข้อมูล และที่มา
- เนื้อหาทางธุรกิจใช้ภาษาไทยเป็นหลัก มีชื่อบทบาท/ศัพท์ภาษาอังกฤษตามแหล่งข้อมูล

## 3. ทิศทางภาพจาก Reference จริง

### ภาพที่ 1 — image.png

พื้นขาวกริดจาง ตัวอักษรใหญ่สีดำและเขียวอมฟ้า เส้นทางถนนโค้งมีมิติ จุดหมายและหมุดตำแหน่ง ความรู้สึก Journey ที่เข้าใจง่าย นำแนวคิดเส้นทางและจุดหมายมาใช้ ไม่คัดลอกโลโก้ ชื่อสถาบัน หรือข้อความ Career After Engineering

### ภาพที่ 2 — image(1).png

พื้น Royal Blue เข้ม ตัวอักษร ONE BIG STEP ขนาดใหญ่ สีขาวและ Cyan มุมมองก้าวไปข้างหน้าที่มีพลัง นำ Typography scale, Confidence และ Visual depth มาใช้ ไม่คัดลอกรองเท้า โลโก้ โฆษณาการศึกษา หรือข้อความ Admission

### ภาพที่ 3 — image(2).png

พื้นขาว พื้นที่ว่างมาก ทางเดินน้ำเงินทรงโค้งขึ้นสู่ประตูสูง สถาปัตยกรรมเรียบและแสงเงาสะอาด เป็น Reference หลักสำหรับ Hero และ Login นำแนวคิด Open Door / Future / Upward Journey มาใช้ ไม่คัดลอกบุคคล องค์ประกอบและข้อความทั้งหมดตามต้นฉบับ

### Design direction ที่เลือก: ONE PATH. MANY POSSIBILITIES.

White architectural canvas + sculptural blue path + oversized editorial typography + restrained cyan/teal accents ให้รู้สึกกล้า ทันสมัย มีความหวัง และเหมาะกับองค์กร ใช้เส้นทางเป็น Visual identity ต่อเนื่องระหว่าง Landing → Login → Career Explorer

ห้ามใช้หน้าตา Dashboard สำเร็จรูปที่เต็มไปด้วยการ์ดเท่ากัน ห้ามใส่ Glow, Gradient, Glassmorphism ทุกจุด ห้ามใช้ภาพนักธุรกิจจับมือหรือคนใส่สูทลอย ๆ เป็นภาพหลัก ห้ามนำ Reference ทั้งภาพมาเป็นพื้นหลังจนข้อความและแบรนด์เดิมติดมา

### Proposed design tokens — ค่าสีเสนอ ไม่ใช่การสุ่มวัดสีจากภาพ

| Token | Value | Usage |
|---|---|---|
| blue-950 | #071D59 | Headings, dark panels |
| blue-800 | #123DA6 | Primary CTA, hero path |
| blue-650 | #175CE5 | Active states |
| cyan-500 | #16B8E6 | Small emphasis and route highlight |
| teal-500 | #22A89A | Secondary journey accent |
| canvas | #F8FAFD | Page background |
| surface | #FFFFFF | Content surfaces |
| text | #17233B | Body text |
| muted | #52617B | Secondary readable text |
| border | #DFE6F0 | Dividers |
| warning | #946200 | Pending review |
| danger | #B42338 | Error |

ตรวจ Contrast ของคู่สีจริงทุกครั้ง Cyan ไม่ใช้เป็นข้อความเล็กบนพื้นขาวโดยไม่ตรวจ Contrast ใช้สีร่วมกับข้อความและไอคอน ไม่ใช้สีอย่างเดียวบอกสถานะ

Typography: English ใช้ Manrope หรือ Plus Jakarta Sans; Thai ใช้ Noto Sans Thai หรือ IBM Plex Sans Thai เลือกชุดเดียวที่เข้ากัน Self-host หากทำได้ มี fallback ห้ามกำหนด line-height ที่ตัดวรรณยุกต์ไทย Hero EN 64–112px Desktop, TH 40–64px; Mobile EN 44–60px, TH 30–40px ใช้ clamp และตรวจจริง Body 16–18px, line-height 1.6–1.8

Layout: Desktop max-width 1280–1440px, margin 48–80px; Tablet 24–32px; Mobile 20px; 12-column desktop, 4-column mobile; 8px spacing system; radius 12–20px; pill เฉพาะ chips/labels ไม่ใช้กับทุกองค์ประกอบ

## 4. Landing Page — รายละเอียดระดับสร้างจริง

Route `/` ใช้ข้อมูลที่อนุมัติให้เผยแพร่เท่านั้น ถ้าไม่ทราบนโยบายให้ใช้ข้อมูลทั่วไปหรือข้อมูลสาธิตที่ติดป้าย ห้ามนำชื่อตำแหน่ง/โครงสร้างภายในจาก Excel ไปเปิดเผยโดยอัตโนมัติ

### 4.1 Header

- Brand ซ้าย: ชื่อผลิตภัณฑ์แบบ Wordmark ชั่วคราว ไม่มีโลโก้ที่แต่งขึ้นให้เหมือนทางการ
- Desktop nav: เส้นทางการเติบโต / วิธีใช้งาน / เรื่องราวการเติบโต / คำถามที่พบบ่อย
- หากไม่มีเรื่องราวที่อนุมัติ ให้ตัด nav และ section เรื่องราวออก ไม่แต่งคำรับรองบุคลากร
- ขวา: ภาษา TH/EN เมื่อแปลครบ และปุ่ม “เข้าสู่ระบบ” → `/login`
- Sticky header สูงประมาณ 80px Desktop / 64px Mobile; เริ่มโปร่งบนพื้นขาวและเพิ่มพื้นหลังเมื่อ scroll; focus ชัด; skip-to-content
- Mobile menu เปิดเป็น accessible dialog ปิดด้วย Escape และคืน focus

### 4.2 Hero — Signature Scene

Composition Desktop: ข้อความฝั่งซ้าย 46% ภาพฝั่งขวา 54% เส้นทางสีน้ำเงินเริ่มด้านล่างของ viewport โค้งผ่าน milestone ไปยังประตูทรงสูงที่เปิดสู่แสงขาว บนเส้นทางมี milestone abstract 3 จุด ไม่ใช้ตำแหน่งจริงที่ยังไม่ได้ยืนยัน ไม่ต้องมีคนเพื่อหลีกเลี่ยงภาพ stock และคงความพรีเมียม

Visual implementation: ใช้ SVG ที่มี perspective, layered geometry, gradient และเงาอย่างพอดี หรือ lightweight Three.js หากมีเหตุผลและทำ performance target ได้ SVG/static fallback ต้องมีเสมอ ข้อความ Hero เป็น HTML จริง ไม่ฝังในภาพ Canvas หรือ SVG text

Hero copy:

```text
EYEBROW: CAREER & GROWTH
HEADLINE EN: YOUR NEXT CHAPTER.
HEADLINE TH: เห็นเส้นทางของคุณ
             เติบโตไปได้ไกลกว่าเดิม
BODY: สำรวจโอกาส เข้าใจทักษะที่ต้องพัฒนา
      และวางแผนก้าวต่อไปภายในองค์กร
PRIMARY CTA: ค้นพบเส้นทางของคุณ
SECONDARY CTA: ดูวิธีการเติบโต
SMALL NOTE: ทุกเส้นทางเริ่มจากการเข้าใจจุดที่คุณอยู่
```

- Primary → `/login?returnTo=/app/explore` ตรวจ returnTo ให้อยู่ origin เดียวกัน
- Secondary → scroll `#how-it-works` แบบเคารพ reduced motion
- Desktop minimum hero height ประมาณ 720px แต่เนื้อหาต้องไม่ถูกตัดบนจอสั้น ไม่บังคับ 100vh จน CTA หลุด
- Mobile: ข้อความก่อน ภาพตามหลัง ลดรายละเอียดภาพ ไม่ให้ภาพดันปุ่มออกไกลเกินไป
- Entrance: eyebrow 0ms, heading 100ms, body 180ms, CTA 260ms; fade/translate 12–20px, duration 450–650ms
- เส้นทางเผยตัว 900–1400ms ครั้งเดียวหลัง first paint; ประตูมี subtle light shift เท่านั้น ไม่ใช้แสงกระพริบหรือ zoom วน
- Pointer parallax ไม่เกิน 6px เฉพาะอุปกรณ์รองรับ; reduced motion ปิดทั้งหมด
- Decorative art `aria-hidden`; คำอธิบายสาระอยู่ใน HTML

### 4.3 Possibilities Section

Headline “เติบโตได้มากกว่าหนึ่งเส้นทาง” แสดงความหมาย 3 ด้าน: ต่อยอดความเชี่ยวชาญ / พัฒนาสู่บทบาทผู้นำ / เปิดประสบการณ์ข้ามงาน ระบุว่าเส้นทางที่มีจริงขึ้นกับโครงสร้างและเกณฑ์ขององค์กร ไม่อ้างว่า Excel มีทั้ง 3 track โดยยังไม่ตรวจ

ใช้ editorial layout 3 บล็อกพร้อมไอคอนเรียบและเส้นเชื่อม ไม่มี fake metrics

### 4.4 How It Works — `#how-it-works`

Explore → Understand → Develop → Move ใช้ 4 ขั้นใน Desktop และแนวตั้งบน Mobile แต่ละขั้นมีคำอธิบาย 1–2 บรรทัด พร้อมภาพ UI crop ที่สร้างจาก component จริง ห้ามใส่ภาพ Dashboard ที่ทำงานคนละแบบกับระบบ

### 4.5 Career Preview

พื้น navy เฉพาะ section เพื่อสร้างจังหวะภาพ มีตัวอย่าง path แบบกดดู milestone ได้ หากไม่อนุมัติข้อมูลจริง ให้ใช้ชื่อ “บทบาทปัจจุบัน / บทบาทเป้าหมาย / ประสบการณ์ที่ต้องพัฒนา” และป้าย “ตัวอย่างแนวคิด” CTA “สำรวจเส้นทางของฉัน” → Login

ห้ามแสดง readiness, เงินเดือน หรือ employee information สาธารณะ

### 4.6 Growth Commitment / Stories

แสดงบทบาทร่วมกันของพนักงาน หัวหน้า และองค์กร หากมี case study จริงที่อนุมัติแล้วจึงแสดงเรื่องเล่าและรูปบุคคลพร้อมสิทธิ์ใช้งาน ไม่มี fake testimonial, avatar ปลอม หรือข้อความอ้างว่าเป็นพนักงานจริง

### 4.7 FAQ

Accessible accordion พร้อมคำตอบที่ไม่ให้คำสัญญาเกินจริง:
- Career Path หมายความว่าจะได้รับเลื่อนตำแหน่งหรือไม่? → เป็นข้อมูลวางแผน การพิจารณาเป็นไปตามเกณฑ์และโอกาสจริง
- เริ่มต้นอย่างไร? → Login ตรวจโปรไฟล์ สำรวจเป้าหมาย และคุยกับหัวหน้า
- ใครเห็นข้อมูลของฉัน? → แสดงตามนโยบายสิทธิ์ที่องค์กรรับรอง; หากยังไม่มี ห้ามแต่งรายละเอียด
- ข้อมูลไม่ตรงต้องทำอย่างไร? → ปุ่มแจ้งแก้ไขหรือช่องทาง Support ที่ตั้งค่าได้

### 4.8 Closing CTA / Footer

Headline “ก้าวต่อไป เริ่มจากวันนี้” CTA “เข้าสู่ Career & Growth” → `/login`; footer แสดง Privacy, Help, Accessibility และชื่อเจ้าของระบบเมื่อได้รับข้อมูล ลิงก์ต้องใช้งานได้จริง หากยังไม่มีผู้รับผิดชอบให้แสดง Support panel แบบสถานะยังไม่ตั้งค่า ไม่แต่งอีเมลหรือเบอร์

## 5. Login — รายละเอียดระดับสร้างจริง

Route `/login`; Desktop 60/40 split, tablet 50/50, mobile ซ่อน visual ขนาดใหญ่แต่คงแถบ blue path

### ฝั่งภาพ

ฉากเส้นทางและประตูเดียวกับ Hero แต่ crop ใหม่อย่างมีเจตนา พื้นน้ำเงินเข้มหรือขาวตาม contrast; ข้อความ “YOUR NEXT CHAPTER STARTS HERE.” และ “ทุกการเติบโต เริ่มจากการเห็นทางไปต่อ” เส้นทางไม่ทับข้อความ มี soft shadow และความลึก ไม่มีภาพคนจำเป็น

### ฝั่งฟอร์ม

```text
ยินดีต้อนรับ
เข้าสู่ Career & Growth
ใช้บัญชีองค์กรเพื่อเริ่มสำรวจเส้นทางของคุณ
[เข้าสู่ระบบด้วยบัญชีองค์กร]
ต้องการความช่วยเหลือ? [ดูวิธีติดต่อผู้ดูแลระบบ]
[กลับหน้าแรก]
```

- ปุ่มกว้างเต็มพื้นที่ฟอร์ม max-width 400–440px สูงอย่างน้อย 48px
- ไม่ทำช่อง Password เองถ้าใช้ SSO; ไม่ทำ Forgot password ปลอม
- Identity Provider และ Protocol ต้องเลือกตามระบบองค์กร ไม่สมมติว่าใช้ Microsoft หรือ Google
- ใช้ Authorization Code flow และ PKCE ตาม library/provider ที่รองรับ; ไม่มี secret ใน frontend
- ไม่สร้าง self-registration สำหรับระบบบุคลากรภายในโดยปริยาย
- Authorization มาจาก Server ไม่ใช่ Dropdown เลือกบทบาท
- Session หมดอายุ → แจ้งและให้ Login ใหม่ โดยไม่สูญเสีย Draft ที่จัดเก็บอย่างเหมาะสม

### สถานะที่ต้องทำ

| State | Behavior |
|---|---|
| Idle | CTA ชัดเจน กดได้ |
| Redirecting | Spinner + “กำลังเชื่อมต่อบัญชีองค์กร” กัน double submit |
| Authentication error | ข้อความอ่านง่าย ปุ่มลองใหม่และช่วยเหลือ ไม่แสดง raw token/error stack |
| Cancelled | กลับหน้าเดิมพร้อมลองใหม่ |
| Authenticated but unauthorized | 403 อธิบายว่าบัญชียังไม่ได้รับสิทธิ์ |
| Employee record missing | แยกจาก unauthorized พร้อมขอแก้ไขข้อมูล |
| Provider unavailable | แจ้งบริการไม่พร้อม ไม่เปลี่ยนไป Demo อัตโนมัติ |
| Session expired | แจ้งเหตุผลและ returnTo ที่ผ่าน validation |

### Demo mode

หากไม่มี SSO configuration ให้ Corporate CTA disabled พร้อมข้อความ “ยังไม่ได้เชื่อมต่อระบบบัญชีองค์กร” และมี “เปิดตัวอย่างระบบ” แยกอย่างชัดเจน เฉพาะ environment ที่เปิด DEMO_ENABLED ปุ่มนี้ใช้ synthetic personas พร้อม Demo banner ไม่ใช่การ Login จริง Production ต้องปิด Demo และไม่ยอมรับ role switch จาก client

ห้ามสร้างชื่อพนักงานจริงหรือรหัสผ่านตัวอย่างสำหรับ Production

## 6. Routes และโครงสร้าง Navigation

| Route | Purpose | Permission |
|---|---|---|
| `/` | Landing | Public approved content |
| `/login` | Login | Public |
| `/auth/callback` | Provider callback | Validated auth flow |
| `/app` | My Overview | Employee |
| `/app/explore` | Career Map / List | Employee |
| `/app/roles/:roleId` | Role Detail | Role-data access |
| `/app/compare?roles=...` | Compare max 3 roles | Employee |
| `/app/profile` | My Profile | Self |
| `/app/skills` | Skills & Gap | Self |
| `/app/development` | IDP | Self |
| `/app/development/:planId` | Plan Detail | Self / authorized manager |
| `/app/team` | Manager Workspace | Scoped manager |
| `/app/executive` | Executive Overview | Scoped executive |
| `/app/admin/imports` | Excel imports | HR data steward |
| `/app/admin/imports/:id` | Mapping / Review | HR data steward |
| `/app/admin/roles` | Role and Path maintenance | HR editor |
| `/app/admin/access` | Access administration | Authorized admin |
| `/help`, `/privacy` | Help / approved policy | As configured |

Shared app header: Search, Notifications, user menu. Sidebar desktop; mobile drawer. Hide unauthorized menus and enforce the same rules on every Server endpoint. 401/403/404/500 pages required. No horizontal scrolling at page level except deliberately contained tables/maps.

## 7. อ่าน Excel จริง — หัวใจของงาน

### 7.1 ก่อนเขียนข้อมูลธุรกิจ

1. ค้นไฟล์ Excel ที่ผู้ใช้แนบใน workspace ของงานนี้ รองรับ .xlsx; .xls ใช้ parser ที่รองรับหรือแปลงอย่างรักษาต้นฉบับ ไม่เปลี่ยน extension หลอก
2. ถ้ามีหลายเวอร์ชัน ห้ามเลือกไฟล์ใหม่สุดจากชื่ออย่างเดียว สร้างรายชื่อไฟล์/วันที่/ชีตและระบุ canonical source ที่ยืนยันได้
3. อ่านทุกชีต พร้อมระบุ hidden sheets, hidden rows/columns, merged ranges, formulas, comments และ legend ที่อาจอธิบายเกณฑ์ ไม่เผยแพร่ hidden content อัตโนมัติ
4. ตรวจหัวตารางหลายแถว merged cells ตารางหลายส่วน และหมายเหตุใต้ตาราง รักษา raw value และ normalized value แยกกัน
5. หากต้องอ่านสูตร ให้แยก formula กับ cached result; cached result อาจเก่า/ไม่มี ห้ามแทนสูตรที่คำนวณไม่ได้ด้วยศูนย์ และห้าม execute macro/external link
6. ทำ Workbook Inventory, Column Mapping และ Data Quality Report ก่อน publish
7. ตรวจว่าชื่อ Marketing / PR / Comminication เป็นชื่อในไฟล์จริงหรือเพียงคำสะกดจากผู้ใช้ เก็บ source spelling และให้ชื่อแสดงผลปรับได้ ห้ามแก้ raw source

### 7.2 ห้ามอนุมานสิ่งเหล่านี้

- ลำดับแถวไม่ใช่ลำดับเลื่อนตำแหน่ง
- Level สูงกว่าไม่ใช่เส้นทางที่เชื่อมกันโดยอัตโนมัติ
- ชื่อตำแหน่งคล้ายกันไม่แปลว่าเป็น role เดียวกัน
- ช่องว่างไม่แปลว่า “ไม่จำเป็น” หรือ “ไม่มีทักษะ”
- สีของเซลล์ไม่ใช่เกณฑ์จนกว่าอ่าน legend หรือได้รับคำอธิบาย
- หลักสูตรที่เรียนจบไม่เท่ากับมี Competency ตามระดับ
- Excel ที่มีเฉพาะตำแหน่งไม่เพียงพอจะสร้างข้อมูลพนักงาน Skill Gap หรือ Executive readiness
- ห้ามสรุปว่า Marketing เป็นสายบังคับบัญชาของ PR หรือ Communication หากไม่มีหลักฐาน

### 7.3 ตัวอย่าง Mapping ที่ต้องตรวจจากไฟล์จริง

| Canonical field | คอลัมน์ที่อาจพบ — เป็นตัวอย่าง ไม่ใช่ข้อมูลที่ยืนยัน |
|---|---|
| department | ฝ่าย / Department / Function |
| job_family | สายงาน / Job Family |
| role_code | รหัสตำแหน่ง / Position Code |
| title_th / title_en | ชื่อตำแหน่ง / Job Title |
| level_code | ระดับ / Grade / Level |
| purpose | วัตถุประสงค์ / Job Purpose |
| responsibilities | หน้าที่ / Responsibilities |
| competency_name | สมรรถนะ / Skill / Competency |
| required_level | ระดับที่ต้องการ / Target Level |
| prerequisites | คุณสมบัติ / Qualifications / Experience |
| pathway | จากตำแหน่ง / ไปตำแหน่ง / Career Route |

Competency scale ต้องเก็บนิยามจากไฟล์ ถ้า scale ไม่ตรงกันห้าม normalize หรือเฉลี่ยข้ามชุดโดยอัตโนมัติ ข้อมูลในเซลล์หลายบรรทัดต้องรักษาลำดับและความหมาย

### 7.4 Import Wizard

Upload → Workbook inventory → Sheet/table selection → Column mapping → Validation → Preview → HR review → Publish

- Excel จริงใช้ restricted server storage หรือ local build preprocessing ที่ไม่ส่งไฟล์ไปบริการภายนอกโดยไม่ได้รับอนุญาต
- Validate ขนาดไฟล์ MIME และ signature; จำกัดขนาด/จำนวนเซลล์อย่างตั้งค่าได้; parser failure ต้องอ่านได้
- Preview แสดงจำนวนแถวที่จะนำเข้า ข้าม เพิ่ม แก้ไข และข้อผิดพลาด
- Blocking errors: duplicate identity ที่แก้ไม่ได้, missing required role identity, broken reference และ invalid scale
- Warning: missing optional content, unverified edges, stale formula cache
- ไม่ใช้ title เป็น primary key; ถ้าไม่มี role code สร้าง internal immutable ID และเก็บ mapping table
- Reimport ต้อง idempotent; ใช้ business key ที่ยืนยัน ไม่จับคู่ด้วยลำดับแถว
- แถวที่หายไปในไฟล์ใหม่เป็น “candidate for archival” ไม่ลบเงียบ ๆ
- Publish ใช้ transaction เก็บ import version และ audit log; failure ไม่ทิ้งข้อมูลครึ่งชุด
- Rollback version ได้โดยไม่ลบประวัติ และไม่เขียนทับ source Excel

### 7.5 Provenance

ทุก role, requirement, edge และ field สำคัญต้อง trace กลับได้ถึง filename, file hash, sheet, cell/range, import ID และวันที่นำเข้า เช่น `source: <filename> | <sheet>!<range>` ตัวอย่างนี้เป็นรูปแบบ ไม่ใช่ที่มาจริง Tooltip “แหล่งข้อมูล” และหน้า HR ต้องตรวจได้

### 7.6 เมื่อข้อมูลขาด

- ไม่มี Excel: สร้าง design shell และ labeled demo fixtures ต่อได้ ห้ามสร้าง canonical department dataset
- ไม่มี approved path: แสดง searchable Role Catalog พร้อม “รอยืนยันความเชื่อมโยง” ไม่วาดเส้นจริง
- ไม่มี employee/assessment: Profile และ Gap เป็น Demo หรือ empty state ไม่เชื่อม synthetic data กับพนักงานจริง
- ไม่มี opportunity: ไม่แสดงตำแหน่งว่างหรือวันที่คาดว่าจะเลื่อนตำแหน่ง
- ขอเฉพาะข้อมูลที่บล็อกงานจริง ส่วน UI และระบบอื่นทำต่อได้

## 8. Career Explorer และ Role Detail

### Explorer

- Toggle Map/List โดยใช้ชุดข้อมูลและ filter เดียวกัน
- Search title/code/skill; filters ตาม field ที่มีจริง เช่น department, family, level, track
- Map มี pan/zoom, fit-to-view, reset, legend และ search focus
- Node แสดงชื่อตำแหน่ง ระดับเมื่อมี และสถานะยืนยัน; edge มีชนิดและเงื่อนไข
- Confirmed edges ใช้เส้นทึบ; Proposed edges ไม่รวมใน employee canonical map จนอนุมัติ
- แยก reporting line กับ career route ไม่ใช้เส้นเดียวกัน
- Layout ไม่บังคับให้ทุก track เป็นบันไดแนวตั้ง หลีกเลี่ยง node ทับกันและเส้นผ่านข้อความ
- Click node เปิด detail panel; “ดูรายละเอียด” เปิด URL ที่แชร์ได้
- แสดงเส้นทางที่เป็นไปได้เฉพาะ connected approved edges ไม่สร้าง route ใหม่จาก shortest-path ที่ไม่มีเงื่อนไข
- Save target role ต้องบันทึกจริงหรือแจ้งว่า Demo persistence
- Map keyboard และ List fallback ต้องทำงานได้เทียบเท่ากัน

### Role Detail

Header: title, department, level, source freshness. Sections: Purpose / Responsibilities / Requirements / Skills / Pathways / Development suggestions / Sources. ข้อมูลขาดแสดงข้อความสุภาพ ไม่ใส่ placeholder lorem ipsum

Actions: ตั้งเป็นเป้าหมาย / เปรียบเทียบ / ดูเส้นทาง / แจ้งข้อมูลไม่ตรง. Target selection ไม่ถือว่าได้รับอนุมัติย้ายตำแหน่ง

### Compare

เปรียบเทียบ 2–3 roles ในตารางและ mobile stacked view แยก requirement ที่เหมือน ต่าง และยังไม่มีข้อมูล ไม่สรุปว่าบทบาทใดดีกว่า ไม่ประเมิน Fit หากไม่มี assessment ที่อนุมัติ

## 9. My Overview / Profile / Skills / IDP

### Overview

Welcome แบบไม่ใช้ชื่อจริงหากยังไม่มีข้อมูล; Current role → Target role → Next action เป็น focal component ถัดมาคือแผนพัฒนาที่กำลังทำและกำหนดทบทวน ไม่ใส่ KPI decorative cards

### Profile

ข้อมูลพื้นฐาน ประวัติบทบาท การศึกษา ใบรับรอง ผลงาน ทักษะและ career interests แยก read-only fields จาก HRIS และ editable self-declared fields ทุกค่ามี status/source เช่น Self-declared / Manager-reviewed / HR-verified

### Skills / Gap

แสดง Required level เทียบ Current level จาก scale เดียวกัน; statuses: Meets requirement / Development needed / Not assessed / Pending review. Self และ Manager assessment แยกกัน ไม่เฉลี่ยเอง ใช้แถบระดับที่มี text label มากกว่า Radar chart

หากมีการสรุป “ผ่าน x จาก y เกณฑ์ที่มีข้อมูล” ต้องแสดงจำนวน Not assessed แยกและระบุว่านี่ไม่ใช่โอกาสเลื่อนตำแหน่ง ห้ามแสดง overall readiness percentage โดยไม่มี rubric ที่รับรอง

### IDP

Fields: goal, target role optional, linked gap, activity type, activity, expected outcome, evidence, owner, supporter, start/due date, review date, status, comments และ history

Workflow: Draft → Submitted → Changes requested หรือ Approved → In progress → Outcome review → Completed. Completed ต้องมี outcome review ตาม policy ไม่ใช่แค่ติ๊กเรียนจบ Reject/withdraw/reopen ต้องบันทึกเหตุผลและผู้ทำ

กิจกรรมใช้ประเภท Learning / Project / Coaching / Mentoring / On-the-job experience โดยไม่แต่งชื่อหลักสูตรจริงที่ไม่มีในข้อมูล บันทึก Draft, validation, unsaved changes, retry และ permission checks ต้องมี

## 10. Manager / HR / Executive Workspaces

### Manager

เฉพาะทีมในขอบเขตที่ Server อนุญาต: members, review queue, IDP progress, skill coverage และ career conversation notes กำหนด visibility ของ note ก่อนบันทึก ไม่ปะปน shared notes กับ restricted notes

### HR

Role/Competency/Path CRUD พร้อม Draft review; Excel import; unresolved mappings; data quality; version history; scoped exports; correction requests; approved content management; access requests; audit history. HR editor ไม่ได้สิทธิ์ system administration ทุกอย่างโดยอัตโนมัติ

### Executive

ตอบ 4 คำถาม: ทักษะสำคัญครอบคลุมแค่ไหน / ช่องว่างอยู่ตรงไหน / การพัฒนาคืบหน้าหรือไม่ / ข้อมูลน่าเชื่อถือเพียงใด

- Skill heatmap แสดง assessed count และ unassessed count
- Development progress แยก activity completion กับ demonstrated outcomes
- Data coverage panel: source/date/assessment coverage
- Filter หน่วยงานและช่วงเวลา พร้อม definitions
- ถ้ามีเพียง Role Excel ให้แสดง Role Architecture Overview: จำนวน role/family/requirements และ data completeness ที่คำนวณได้จริง ห้ามแสดง workforce readiness
- ไม่มี fake “92% ready”, “18 successors” หรือ “ลดต้นทุน 30%”
- กลุ่มขนาดเล็กต้องใช้ aggregation/suppression ตาม policy ที่ตกลงเพื่อป้องกันระบุตัวบุคคล
- Succession/retention predictions ไม่อยู่ใน V1

## 11. Data Model — Logical Schema

ออกแบบ migration และ constraints ตามระบบจริง ชื่อด้านล่างเป็น logical model ไม่จำเป็นต้องใช้ทุกตารางหาก source ไม่มีข้อมูล

| Entity | Key fields |
|---|---|
| Department | id, source_code, raw_name, display_name |
| JobFamily | id, department_id, name |
| JobLevel | id, code, label, explicit_sort_order, scale_id |
| Role | id, source_role_code, department_id, family_id, level_id, titles, purpose, status |
| RoleResponsibility | id, role_id, text, display_order |
| Competency | id, name, type, scale_id, definition |
| ProficiencyLevel | id, scale_id, code, label, descriptor, explicit_order |
| RoleRequirement | id, role_id, competency_id, required_level_id, criticality_if_defined |
| RolePrerequisite | id, role_id, type, condition_text |
| CareerEdge | id, from_role_id, to_role_id, movement_type, conditions, approval_status |
| Employee | id, external_id, current_role_id, department_id, manager_id, restricted_profile |
| CareerInterest | employee_id, target_role_id, priority, visibility |
| Assessment | id, employee_id, competency_id, level_id, assessor, assessment_type, date, status |
| Evidence | id, owner_id, attachment_ref, description, visibility |
| DevelopmentPlan | id, employee_id, target_role_id, status, version |
| DevelopmentActivity | id, plan_id, gap_ref, outcome, activity_type, dates, review_status |
| UserAccess | subject_id, permission, organizational_scope, validity |
| ImportBatch | id, source_filename, hash, status, imported_by, published_at |
| SourceReference | id, import_id, entity_type, entity_id, field_name, sheet, cell_range, raw_value |
| AuditEvent | actor, action, entity_ref, timestamp, minimal_change_metadata |

Foreign keys, uniqueness, no orphan edges, date validation และ version conflict handling ต้องมี SourceReference รองรับหลาย cell ต่อข้อมูลหนึ่งรายการได้; IDP ที่มี concurrent edits ต้องแจ้ง conflict ไม่เขียนทับเงียบ ๆ

## 12. Permissions / Privacy / Security

| Action | Employee | Manager | HR | Executive | System Admin |
|---|---|---|---|---|---|
| Approved role catalog | Allowed | Allowed | Allowed | Allowed | As assigned |
| Own profile / IDP | Own | Own | Scoped support | Own | No automatic content access |
| Team review | No | Assigned team | As assigned | No by default | No by default |
| Import/edit role data | No | No | Authorized editor | No | No unless assigned |
| Publish canonical data | No | No | Authorized reviewer | No | No unless assigned |
| Aggregate reports | Own | Assigned team | Scoped | Scoped | Operational only |
| Change access | No | No | Request/limited policy | No | Authorized admin |

Enforce object-level authorization บน API รวมถึง files, search, export และ direct URLs. ไม่โหลดข้อมูลทั้งหมดไป Browser แล้วซ่อนบางส่วน; ใช้ HttpOnly Secure session cookies เมื่อเหมาะกับ stack, CSRF protection, input validation, output escaping และ rate limiting. ป้องกัน formula injection ใน CSV exports และ unsafe file uploads. ไม่ log token, source workbook เต็มชุด หรือ sensitive notes. secrets อยู่ server environment เท่านั้น มี .env.example ไม่มีค่าจริง

Privacy notice และ retention policy ให้ผู้รับผิดชอบองค์กรตรวจข้อความจริง ไม่แต่งอ้างการรับรองกฎหมายหรือ compliance ที่ยังไม่ได้ตรวจ

## 13. UX States / Accessibility / Responsive

ทุกหน้าต้องมี Loading / Empty / Partial data / Error / Permission denied / Success ที่เหมาะสม Skeleton ควรสะท้อน layout จริง Toast ไม่ใช่ที่เดียวที่แสดง error สำคัญ มี inline explanation และ retry

ตั้งเป้า WCAG 2.2 AA ในส่วนที่เกี่ยวข้อง: semantic headings, visible focus, keyboard navigation, meaningful labels, contrast 4.5:1 สำหรับ body text, 3:1 สำหรับ large text/UI ที่เกี่ยวข้อง และไม่พึ่งสีอย่างเดียว ไม่อ้างว่าผ่านจนกว่าจะตรวจ

ทดสอบ 360, 390, 768, 1024, 1440, 1920px และ browser zoom 200%; touch controls อย่างน้อย 44px; responsive tables มี label ครบ; graph มี list alternative; dialog focus trap/Escape/restore; reduced-motion ปิด parallax/route drawing; charts มี data table หรือ textual equivalent

TH/EN switch เปิดเฉพาะเมื่อ content สำคัญแปลครบ ห้ามแสดง switch ที่เปลี่ยนแค่หัวเมนูแต่เนื้อหาหลักไม่เปลี่ยน

## 14. Motion / Performance

- Motion เป็นตัวช่วยลำดับการอ่าน ไม่ใช้ autoplay carousel, scroll hijacking, custom cursor หรือเสียงอัตโนมัติ
- Reveal section 350–550ms ครั้งเดียว; hover 150–220ms; route transition สั้นและไม่ล้าง context
- Hero asset responsive compressed AVIF/WebP หากเป็น raster, SVG optimized หากเป็น vector
- Lazy load graph, admin parser และส่วนต่ำกว่า fold; Hero ไม่รอโหลดข้อมูล Excel หรือ chart library
- วัด performance พร้อมระบุอุปกรณ์/network/tool; เป้าหมาย indicative LCP ≤2.5s, CLS ≤0.1, INP ≤200ms ตามบริบทการทดสอบ ไม่อ้างผลจริงโดยไม่วัด
- หาก WebGL ทำเป้าหมายไม่ได้ เปลี่ยน Hero เป็น SVG โดยรักษา art direction

## 15. Search / Notifications / Exports

Search จำกัดตามสิทธิ์: roles, approved skills และ own/team content ที่อนุญาต มี no-results, debounce และ clear filters. Notifications เกิดจากเหตุการณ์จริง เช่น IDP review requested หรือ import failed; unread/read ต้องทำงาน ไม่ใช้รายการปลอมใน Production

Exports เคารพ filter และ permission มี source version/date ไม่ export employee sensitive data โดยปริยาย. Download buttons ต้องคืนไฟล์จริงที่เปิดได้

## 16. AI และ Integrations — Extension Contract

ไม่บังคับใช้ AI ใน V1 เมื่อทำภายหลังต้องตอบจาก approved sources ภายใต้สิทธิ์เดียวกับผู้ใช้ แสดง source และความไม่แน่นอน ไม่ใช้ AI ตัดสินเลื่อนตำแหน่งหรือเดาข้อมูล Excel ที่ขาด

เตรียม adapter boundaries สำหรับ Identity Provider, HRIS, LMS, calendar และ notification provider โดยไม่เรียกบริการจริงถ้าไม่มี configuration ไม่สร้าง API key ขอให้ผู้ใช้ส่งในแชต หรือ hardcode credentials. Integration แต่ละตัวมี health status, last sync และ error handling

## 17. Technical Direction

ใช้ stack ที่ repo มีอยู่ก่อน ถ้า greenfield เสนอ Next.js + TypeScript, Tailwind + CSS variables, accessible UI primitives, PostgreSQL/ORM สำหรับ Production และ graph library ที่รองรับ custom layout เลือกเวอร์ชัน compatible จากเอกสารปัจจุบัน ไม่คัดลอก package versions จากเอกสารนี้

ตัวเลือก Excel preprocessing: Python openpyxl สำหรับ .xlsx หรือ parser ฝั่ง Node ที่ตรวจ provenance ได้ ให้ Antigravity ตรวจเอกสาร library ปัจจุบันก่อนใช้ ห้ามส่ง source workbook ไป public CDN หรือ third-party conversion website

แยก data adapters:

```text
source workbook -> parser -> raw records -> mapping -> validation
-> draft normalized dataset -> review -> published dataset -> app API -> UI

demo fixtures -> demo adapter -> same domain interfaces -> UI with Demo banner
```

ใช้ domain types เดียวกันแต่แยก Demo กับ Production datasource คนละ config/store. Public data bundle ต้อง whitelist fields ไม่ใส่ workbook เดิมใน public/ หรือ commit ข้อมูลส่วนบุคคลลง repo

Suggested project organization:

```text
src/app/              routes and layouts
src/components/       shared UI and hero scene
src/features/career/  explorer, role detail, compare
src/features/growth/  profile, skills, IDP
src/features/admin/   import and review
src/domain/           models, permissions, validated calculations
src/server/           auth, repositories, restricted API
src/data/demo/        synthetic fixtures only
scripts/import/       workbook inventory and normalization
docs/                 mapping, QA, setup and known gaps
tests/                focused unit and end-to-end tests
```

## 18. Build Sequence

1. Inspect repo, images และ Excel; ทำ source inventory โดยไม่เผยแพร่ข้อมูลจริง
2. ตั้ง Design tokens, typography และ app/domain structure
3. สร้าง Hero ที่ระดับ 1440px และ 390px ให้ได้คุณภาพก่อนขยาย Landing
4. ทำ Landing ทั้งหน้าและ Login ทุกสถานะ
5. ทำ Excel inventory/mapping/validation พร้อม canonical model
6. ทำ Explorer, Role Detail และ Compare จาก approved dataset
7. ทำ Overview/Profile/Gap/IDP; ข้อมูลที่ไม่มีใช้ empty หรือ Demo อย่างชัดเจน
8. ทำ Manager, HR และ Executive views ตามข้อมูลที่มีจริง
9. ทำ authorization, errors, responsive, accessibility และ performance
10. ส่งมอบ running preview, source, setup, source map และข้อจำกัดที่ยังมี

ไม่ต้องรอข้อมูลที่ไม่บล็อกงานออกแบบ หาก Excel ยังไม่มา ทำข้อ 2–4 ต่อได้ แต่ห้ามบอกว่า Career Map จริงพร้อมแล้ว

## 19. Acceptance Criteria และการทดสอบ

### Visual / Interaction

- Hero สื่อเส้นทางน้ำเงินสู่ประตูอนาคตตาม Reference ไม่ใช่ Dashboard cards แทนภาพหลัก
- ข้อความไทยไม่ตัด วรรณยุกต์ครบ และ CTA เห็นชัดทั้ง Desktop/Mobile
- Landing nav, accordions, menus, CTAs และ Login states ใช้งานได้จริง
- ไม่มีโลโก้/ข้อความโฆษณาของ Reference ปะปน ไม่มี lorem ipsum หรือ fake endorsements
- reduced motion และ keyboard path ทำงาน

### Data fidelity

- จำนวน imported roles/requirements/approved edges ตรงกับ reconciliation report ไม่ใช่จำนวนแถว Excel โดยตรง
- แต่ละ record มี source reference และสถานะการยืนยัน
- ไม่มี edge จากลำดับแถว/ระดับงานที่ไม่ได้ยืนยัน
- Blank, not assessed และ zero แยกกัน
- Duplicate/missing codes และ merged headers มี test cases
- Reimport ไฟล์เดิมไม่เพิ่มข้อมูลซ้ำ; failed publish ไม่ทำให้ published dataset เสีย
- Source Excel ไม่ถูกแก้ไขและไม่ถูกเผยแพร่สาธารณะ

### Authorization / Auth

- ผู้ไม่ Login เข้า protected route ไม่ได้
- การเปลี่ยน roleId/employeeId ใน URL/API ไม่เปิดข้อมูลนอกสิทธิ์
- Manager ดูข้อมูลทีมอื่นไม่ได้ตาม scope
- Executive aggregate ไม่เปิด raw employee records โดยปริยาย
- Demo role switch ใช้ไม่ได้เมื่อ Production mode
- Session expired, callback errors และ invalid returnTo ถูกจัดการ

### Functional

- Search/filter/map/list สอดคล้องกัน
- Save target, compare และ IDP draft/review ทำงานตามโหมดที่ประกาศ
- Missing assessment ไม่ถูกนับเป็น fail หรือพร้อม 0%
- Role-only workbook ทำให้ Executive แสดงโครงสร้างข้อมูล ไม่แสดง readiness ปลอม
- Empty data และ network failure ไม่ทำให้หน้าแอปพัง
- Export เปิดได้และมีข้อมูลเท่าที่สิทธิ์อนุญาต

ทดสอบ unit ใน normalization, provenance, gap semantics, authorization และ state transitions; ทำ end-to-end สำหรับ landing→login, explore→role→compare, IDP review และ import→publish รวม negative cases ที่สำคัญ Build/typecheck/lint ผ่านตามเครื่องมือ repo พร้อมระบุ test ที่ยังรันไม่ได้ ไม่อ้างผ่านทั้งหมดหากมีเพียง screenshot

## 20. Executive Demo Story

Demo 5–7 นาที โดยเปิดเผยตลอดว่าข้อมูลใดจริง/จำลอง:

1. Landing: ความรู้สึกเปิดประตูสู่อนาคต
2. Login: ประสบการณ์องค์กรที่เรียบง่าย
3. Explorer: โครงสร้างฝ่ายจริงจาก Excel เมื่อได้รับแล้ว
4. Role comparison: ความต่างของข้อกำหนดที่ตรวจที่มาได้
5. Gap → IDP: ใช้ synthetic persona หากไม่มีข้อมูลบุคคลจริง
6. Manager: วิธีสนับสนุนการพัฒนาในขอบเขตทีม
7. Executive: ภาพรวมที่คำนวณจากข้อมูลที่มี และ panel แสดงสิ่งที่ยังขาด

สิ่งที่ทำให้ผู้บริหารประทับใจคือเส้นเรื่อง “จากโครงสร้างอาชีพ → การลงมือพัฒนา → ความพร้อมองค์กร” โดยไม่ใช้ตัวเลขแต่งขึ้นสร้างความน่าเชื่อถือ

## 21. Deliverables ที่ Antigravity ต้องส่ง

1. Source code พร้อม lockfile และ run/build instructions
2. Working local preview หรือ staging ตามสิทธิ์ที่ได้รับ ไม่เผยแพร่ข้อมูลภายในสู่ Public โดยปริยาย
3. README ระบุ Demo/Production configuration และข้อจำกัด
4. `.env.example` ไม่มี secret
5. `WORKBOOK_INVENTORY.md` รายการไฟล์ ชีต ตารางและประเด็นสำคัญ
6. `EXCEL_MAPPING.md` column/cell mapping พร้อมสิ่งที่ยังต้องยืนยัน
7. `DATA_QUALITY_REPORT.md` จำนวน records, errors/warnings และ reconciliation
8. `DESIGN_SYSTEM.md` tokens, fonts, components และ asset provenance
9. `QA_REPORT.md` tests, results, viewports, auth checks และ known gaps
10. `INTEGRATION_SETUP.md` SSO/DB/storage ที่ต้องต่อจริงและวิธีตรวจการเชื่อมต่อ
11. Screenshots สำหรับตรวจภาพจากข้อมูลสาธิตหรือข้อมูลที่อนุญาต ไม่มีข้อมูลอ่อนไหวหลุด
12. `OPEN_DECISIONS.md` ประเด็นที่ยังไม่มีข้อมูล เช่น Brand approval, SSO provider, criteria, retention

## 22. ข้อความสำหรับเจ้าของโครงการแนบพร้อมเอกสาร

```text
ให้อ่าน CAREER_PATH_ANTIGRAVITY_BUILD_BRIEF.md ทั้งไฟล์ แล้วสร้างเว็บไซต์ตามข้อกำหนด
แนบภาพอ้างอิง 3 ภาพ และ Excel จริงของฝ่าย Marketing / PR / Communication ไปพร้อมกัน
ให้ใช้ Excel เป็นแหล่งข้อมูลธุรกิจหลัก ตรวจทุกชีตและทำ Mapping/Validation ก่อน Publish
เริ่มจาก Landing Page + Signature Hero + Login ให้คุณภาพตรง Reference แล้วต่อ Career Explorer และหน้าภายใน
อย่าเดาชื่อตำแหน่ง ความสัมพันธ์ หรือเกณฑ์จากลำดับแถว
ถ้าไม่มี SSO หรือข้อมูลบุคคล ให้แยก Demo ชัดเจน และรายงานสิ่งที่ยังต้องต่อจริง
ลงมือสร้าง ทดสอบ และส่ง Preview พร้อม Source และเอกสารส่งมอบตาม Brief
```

End of brief.
