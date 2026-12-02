# BAFS CAREER & GROWTH PLATFORM
## Master System Specification & Implementation Blueprint
### Architecture of Ascent: "ONE PATH. MANY POSSIBILITIES."
**Pilot Department:** Marketing / PR / Communication  
**Document Version:** 2.0 (Unified Master Specification)  
**Target Engine:** Antigravity Autonomous Agent & Full-Stack Engineering Team  
**Date:** 19 October 2026  

---

## 1. PROJECT VISION & CORE PRINCIPLES

### 1.1 Executive Vision: "The Architecture of Ascent"
The **BAFS Career & Growth Platform** is a strategic enterprise-grade web application designed to demystify career mobility, empower employees with transparent growth trajectories, and equip leadership with verifiable workforce intelligence. 

The platform synthesizes two essential dimensions:
1. **The Executive Wow-Factor & Design Distinction:** Inspired by architectural minimalism, spatial depth, and upward momentum—a monolithic architectural canvas with a royal blue ribbon pathway climbing into an illuminated portal of opportunity, paired with bold editorial typography (*"ONE BIG STEP"*, *"HIGHER IDEAS. STRONGER TOMORROW."*).
2. **Enterprise Data Integrity & Governance:** Rigorous data discipline. Zero invented metrics, clear provenance tracking back to original Excel cells (`source: <filename> | <sheet>!<range>`), and a strict architectural boundary separating **Labeled Demo Fixtures** from **Corporate Production Data**.

```
+---------------------------------------------------------------------------------------------------+
|                                  "ONE PATH. MANY POSSIBILITIES."                                  |
|                                                                                                   |
|     DISCOVER (BARS)           BUILD (70:20:10 IDP)          GROW (Executive Leadership)           |
|   [ Objective Skills ]    -->   [ Stretch Projects ]    -->    [ Strategic Mobility & CMO ]       |
|                                                                                                   |
|               Architectural White Canvas • Royal Blue Pathway • Cyan Accents                      |
+---------------------------------------------------------------------------------------------------+
```

### 1.2 Core Product Principles
* **Career Paths Have Prerequisites & Evidence:** Career progression is never drawn from subjective impressions or arbitrary row order in spreadsheets. Every step requires defined competencies, experience, and observable criteria.
* **Growth Does Not Equal Instant Promotion:** The system cleanly delineates between **Individual Development Plans (IDP)**, **Role Readiness**, and **Actual Job Vacancies**.
* **Zero Fabricated Metrics in Production:** If assessment data or workforce counts do not exist, the system displays honest "Not Assessed / Awaiting Data" states. Arbitrary aggregate readiness percentages (e.g., "92% Ready") are prohibited unless certified by an authorized HR rubric.
* **10-Second Orientation:** Upon logging in, any employee must immediately understand three things within 10 seconds:
  1. Where they stand today (Current Role & Verified Skills).
  2. Where they can aim tomorrow (Target Role & Clear Skill Gap).
  3. What concrete action to take next (Active 70:20:10 IDP Task).
* **Dual-Mode Architectural Boundary:** 
  * `Demo Mode`: Utilizes rich, labeled synthetic fixtures for rapid previews, stakeholder demos, and offline testing without compromising corporate security.
  * `Production Mode`: Connected strictly to verified corporate Identity Providers (SSO) and server-side validated Excel data streams.

---

## 2. DESIGN SYSTEM & VISUAL IDENTITY SPECIFICATION

The visual direction directly synthesizes the essence of the reference materials:
* **Structured Infographic Journey (Ref 1):** Clean canvas with subtle geometric grid overlay, winding pathway, and clear milestones (*Discover -> Build -> Grow*).
* **Dynamic Momentum & Confidence (Ref 2):** Extreme typography scale contrast (*"ONE BIG STEP"*), energetic perspective depth, and deep royal blue accents (capturing momentum without copying literal footwear advertisements or stock photos).
* **Architectural Ascent & Light Portal (Ref 3 - Primary Scene):** Monolithic off-white spatial architecture, clean light and shadow, and a single sculptural royal blue ribbon road (`#0B25B7`) rising smoothly into a radiant portal bathed in pure white light.

### 2.1 Color Palette & Design Tokens
```javascript
// tailwind.config.js - Unified Design System Tokens
module.exports = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          blue: {
            DEFAULT: '#0B25B7',  // Primary Royal Blue (Hero ribbon, primary CTAs)
            dark: '#071D59',     // Deep Navy (Headings, dark cards)
            deep: '#061668',     // Midnight Accent (Login visual wall)
            hover: '#123DA6',    // Interactive Hover State
            light: '#175CE5',    // Active / Selected State
          },
          cyan: {
            DEFAULT: '#00E5FF',  // Neon Cyan (Milestone pins, glows)
            muted: '#16B8E6',    // Secondary route emphasis
          },
          teal: {
            DEFAULT: '#22A89A',  // Growth & progression accent
          },
          slate: {
            DEFAULT: '#0F172A',  // Primary architectural dark text
            muted: '#52617B',    // Secondary readable text
            border: '#DFE6F0',   // Subdued grid & card border
          },
          surface: {
            canvas: '#F8FAFD',   // Off-white architectural backdrop
            card: '#FFFFFF',     // Pure white elevated surfaces
            subtle: '#F1F5F9',   // Table headers / subtle chips
          },
          status: {
            success: '#10B981',  // Meets requirement / Verified
            warning: '#D97706',  // Pending review / In progress
            danger: '#DC2626',   // Skill gap / Blocked
            neutral: '#94A3B8',  // Not assessed / No data
          }
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Noto Sans Thai', 'sans-serif'],
        display: ['Cabinet Grotesk', 'Space Grotesk', 'Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'portal': '0 25px 60px -15px rgba(11, 37, 183, 0.35)',
        'cyan-glow': '0 0 25px rgba(0, 229, 255, 0.5)',
        'card-elevated': '0 10px 30px -5px rgba(15, 23, 42, 0.05), 0 0 1px 1px rgba(223, 230, 240, 0.8)',
        'hero-path': '0 20px 40px -10px rgba(7, 29, 89, 0.4)',
      }
    }
  }
}
```

### 2.2 Typography Scale & Thai Language Safeguards
* **English Typography:** `Plus Jakarta Sans` or `Manrope` for body; `Cabinet Grotesk` or `Space Grotesk` for high-impact display headlines.
* **Thai Typography:** `Noto Sans Thai` or `IBM Plex Sans Thai` for clean, professional, and accessible legibility.
* **Line-Height & Diacritic Rule:** Ensure explicit CSS `line-height: 1.6 - 1.8` on Thai text blocks and avoid `leading-none` on mixed Thai/English paragraphs to prevent cutting off Thai upper and lower tone marks (วรรณยุกต์และสระ เช่น สระอิ, สระอี, ไม้เอก, ไม้โท).
* **Extreme Scale Contrast:**
  * Desktop Hero Title: `clamp(48px, 6vw, 96px)`
  * Thai Sub-Headline: `clamp(28px, 3.5vw, 48px)`
  * Eyebrow / Chips: `12px - 14px` (Bold uppercase, tracking-wider)
  * Body Text: `16px - 18px`

---

## 3. PAGE ARCHITECTURE & INTERACTIVE WIREFRAMES

### 3.1 Global Navigation Header
* **Left:** BAFS Wordmark + Pill Badge: `● LIVE MATRIX: MARKETING / PR / COMMS`
* **Center Navigation:**
  * `เส้นทางอาชีพ (Career Pathways)` → Smooth scrolls or routes to `/app/explore`
  * `จำลองการเติบโต (Simulator)` → Jumps to Interactive Simulator Section
  * `ระบบสมรรถนะ (BARS Matrix)` → Modal / Drawer preview of Competencies
  * `กรอบการพัฒนา (70:20:10)` → Bento Grid Section
  * `มุมมองผู้บริหาร (Executive)` → Route `/app/executive` (Scoped preview)
* **Right Controls:**
  * Sync Indicator / Excel Upload Trigger: `[ 📄 Sync Excel Matrix ]`
  * Language Switcher: `[ TH | EN ]` (Enabled only when translations are complete)
  * Primary Auth CTA: `[ เข้าสู่ระบบ (Portal Login) ↗ ]` → Navigates to `/login`

---

### 3.2 Hero Section: "The Gateway of Ascent" (ASCII Wireframe)

```
+---------------------------------------------------------------------------------------------------------------+
| [ NAVBAR: BAFS Wordmark | Live Matrix: Marketing / PR / Comms | Pathways | Simulator | 70:20:10 | [ Login ↗ ] ]|
+---------------------------------------------------------------------------------------------------------------+
|                                                                                                               |
|  [SUB-BADGE: NEXT-GEN ENTERPRISE TALENT MOBILITY • MARKETING / PR / COMMS]                                    |
|                                                                                                               |
|  HIGHER IDEAS.                                                   [ 3D PERSPECTIVE VISUAL COMPOSITION ]        |
|  STRONGER TOMORROW.                                                       /| [ THE RADIANT PORTAL ]           |
|                                                                          / | (Monolithic Open Doorway)        |
|  เห็นเส้นทางของคุณ เติบโตไปได้ไกลกว่าเดิม                                  /  | Bathing canvas in pure light    |
|  เปลี่ยนศักยภาพให้เป็นความก้าวหน้าที่จับต้องได้                             /   |                                    |
|  ด้วยกรอบสมรรถนะ BARS และแผนพัฒนา 70:20:10                              /    |      [ Pin 3: GROW ]               |
|                                                                        /     |     (CMO & Executive Track)        |
|  [ ⚡ ค้นพบเส้นทาง Marketing & PR ]  [ 📊 จำลอง Skill Gap ]             /      |        /                           |
|                                                                      /       |       /                            |
|  ● ข้อมูลเชื่อมโยงโดยตรงกับมาตรฐานสายงานของ BAFS                      /        |      [ Pin 2: BUILD ]              |
|                                                                    /         |     (70:20:10 Stretch Projects)    |
|                                                                   /          |     /                              |
|                                                                  /           |    /                               |
|                                                                 /____________|   [ Pin 1: DISCOVER ]              |
|                                                                 \                (BARS Skill Assessment)          |
|                                                                  \               /                                |
|                                                                   \_____________/ (Sculptural Royal Blue Ribbon)  |
+---------------------------------------------------------------------------------------------------------------+
```

#### Visual Implementation Specs:
1. **Left Column (48% Desktop):** High-impact typographic hierarchy with clear Thai-English balance. Dual action buttons with subtle hover lift and cyan glow shadows.
2. **Right Column (52% Desktop):** Pure SVG/Canvas architectural perspective. A royal blue sculptural pathway (`#0B25B7`) gracefully curving upward into an open portal bathed in bright light.
3. **Interactive Milestone Pins:**
   * **Pin 1 (Discover):** BARS Competency Assessment (`#00E5FF` glow on hover).
   * **Pin 2 (Build):** 70:20:10 Experiential Development Plan.
   * **Pin 3 (Grow):** Executive Leadership & C-Suite Mobility.
4. **Performance & Accessibility Fallbacks:** Responsive vector geometry, lazy-loaded rendering, and `prefers-reduced-motion` compliance (disabling parallax and path animations).

---

### 3.3 Executive Impact & Platform Scale Banner
A live metric counter bar showcasing platform scale and governance impact:
* **Metric 1 (Coverage):** `100%` BARS Objective Evaluation (Replaces subjective assumptions with observable behaviors).
* **Metric 2 (Discipline):** `3 Tracks` Multi-Disciplinary Mobility (Brand, Digital & Performance, PR & Corporate Affairs).
* **Metric 3 (Velocity):** `70:20:10` Actionable Framework (Every competency gap is linked to a concrete stretch project).
* **Metric 4 (Provenance):** `Zero Guesswork` Verified Lineage (Every requirement traces back to approved BAFS matrices).

---

### 3.4 Interactive Career Path Simulator (Live Explorer)
An interactive widget allowing employees and leaders to simulate mobility across roles:

1. **Dual Role Pickers:**
   * `ตำแหน่งปัจจุบัน (Current Role):` e.g., `PR & Media Relations Specialist [L1]`
   * `ตำแหน่งเป้าหมาย (Target Role):` e.g., `Integrated Brand Lead [L2]` or `Head of External Affairs [L3]`
2. **Dynamic Generation:**
   * **Radar Chart (Recharts):** Overlays Current Verified Level vs. Target Role Level across functional competencies.
   * **Gap Delta Diagnostics:** Automatically ranks competencies requiring development (e.g., *"Crisis & Reputation Governance: ต้องพัฒนาอีก +2 ระดับ"*).
   * **Readiness Criteria Breakdown:** Displays total required skills and flags unassessed criteria transparently (e.g., `ผ่านเกณฑ์ 4 จาก 6 ด้าน (2 ด้านอยู่ระหว่างรอการประเมิน)`).
   * **Auto-Generated 70:20:10 Action Bridge:** Recommends immediate experiential tasks and mentoring pairings.

---

### 3.5 The 70:20:10 Development Ecosystem (Bento Grid)
Styled in sleek Bento Grid cards with border-slate-100 and hover lift:
* **Card 1 (Large - 70% Experiential Mastery):** *"Real Projects, Real Ownership"* — Showcases internal stretch assignments (e.g., Crisis Communication Simulation, Multi-Brand Repositioning, Sustainability & ESG Disclosure).
* **Card 2 (Medium - 20% Exposure & Mentorship):** *"Executive Shadowing & Coaching"* — Direct pairing with Senior Directors and cross-functional leaders across BAFS business units.
* **Card 3 (Medium - 10% Structured Learning):** *"High-Impact Academies"* — Curated micro-credentials, executive certificates, and advanced MarTech training.
* **Card 4 (Wide - Internal Talent Mobility & Gigs):** Opportunity marketplace for employees to dedicate 10–15% time to cross-department initiatives.

---

### 3.6 Login Portal Specification: "The Gateway Room" (ASCII Wireframe)

```
+-------------------------------------------------------------+-------------------------------------------------------------+
|  LEFT PANEL: INSPIRATION WALL (55%)                         |  RIGHT PANEL: ENTERPRISE ACCESS TERMINAL (45%)              |
|                                                             |                                                             |
|   [ BAFS Wordmark ]                                         |   [ ← กลับหน้าแรก ]                                         |
|                                                             |                                                             |
|   ONE                                                       |   ยินดีต้อนรับสู่ระบบบริหารความก้าวหน้า                         |
|   BIG                                                       |   Career & Growth Command Center                            |
|   STEP.                                                     |                                                             |
|                                                             |   [ 🏢 เข้าสู่ระบบด้วย Microsoft 365 (Corporate SSO) ]       |
|   YOUR NEXT CHAPTER STARTS HERE.                            |   [ 🇬 เข้าสู่ระบบด้วย Google Workspace (Enterprise)  ]       |
|                                                             |                                                             |
|   "ทุกความก้าวหน้าในระดับผู้นำ                                |   ────────────── หรือใช้อีเมลพนักงาน ──────────────         |
|    เริ่มต้นจากการตัดสินใจก้าวแรกอย่างมั่นใจ"                    |                                                             |
|                                                             |   รหัสพนักงาน หรือ อีเมลองค์กร                                 |
|   [ 3D Architectural Scene:                                 |   [ employee@bafs.co.th                                   ] |
|     Deep Royal Blue to Midnight Navy Canvas                 |                                                             |
|     Sculptural ascending pathway toward radiant portal      |   รหัสผ่าน                                                  |
|     Cyan reflections and crisp spatial depth ]              |   [ •••••••••••••••••••••••••••••••••                     ] |
|                                                             |                                                             |
|   ● ฝ่ายนำร่อง: Marketing / PR / Communication              |   [ ☑ จดจำเซสชันการใช้งานบนอุปกรณ์นี้ ]                       |
|   ● มาตรฐานความปลอดภัยระดับองค์กร: TLS 1.3 / PDPA Compliant  |                                                             |
|                                                             |   [ 🚀 เข้าสู่ระบบ CAREER GATEWAY                         ] |
|                                                             |                                                             |
|                                                             |   ── โหมดตัวอย่างระบบ (DEMO PERSONAS FOR PREVIEW) ──         |
|                                                             |   [ 👤 Demo: PR Specialist (L1) ]                           |
|                                                             |   [ 👤 Demo: Brand Lead (L2)    ]                           |
|                                                             |   [ 👔 Demo: CMO / Exec View    ]                           |
+-------------------------------------------------------------+-------------------------------------------------------------+
```

#### Authentication Architecture Rules:
* **Single Sign-On (SSO):** Supports Microsoft 365 / Google Workspace via OAuth 2.0 + PKCE Authorization Code flow.
* **Demo Persona Switcher:** Visible only in `development` or `staging` environments. Clearly badged as `[ DEMO MODE ]` in the UI to prevent mistaking test personas for authentic corporate credentials.
* **Session Security:** HttpOnly, Secure, SameSite cookies with automated expiration and draft preservation.

---

## 4. MULTI-PERSONA WORKSPACE ARCHITECTURE & ROUTES

The application implements 17 distinct routes mapped to a 5-tier Role-Based Access Control (RBAC) matrix:

```
[ App Route Tree ]
├── /                               Public Approved Landing Page & Simulator
├── /login                          The Gateway Room (SSO & Authenticated Terminal)
├── /auth/callback                  OAuth2 / OIDC PKCE Callback Handler
└── /app                            Protected Application Shell
    ├── /app/overview               Employee My Overview (Current Role, Goals, Next Actions)
    ├── /app/explore                Career Explorer (Interactive Map + Filterable List)
    ├── /app/roles/:roleId          Role Detail View (Requirements, BARS Behaviors, Sources)
    ├── /app/compare?roles=...      Side-by-Side Role Comparison (Max 3 roles)
    ├── /app/profile                My Profile (Verified HR Records vs. Self-Declared)
    ├── /app/skills                 Skill Gap Diagnostics (Required vs. Assessed Levels)
    ├── /app/development            70:20:10 IDP Plan Tracker & Activity Log
    ├── /app/development/:planId    Specific Development Plan & Evidence Submissions
    ├── /app/team                   Manager Workspace (Team IDP Queue & Skill Coverage)
    ├── /app/executive              Executive Cockpit (Workforce Health & Skill Coverage)
    └── /app/admin                  HR Data Administration
        ├── /app/admin/imports      Excel Ingestion Wizard & Source File History
        ├── /app/admin/imports/:id  Sheet & Column Mapping / Validation Review
        ├── /app/admin/roles        Role Catalog & Career Edge Lifecycle Maintenance
        └── /app/admin/access       Role-Based Access Governance & Audit Logs
```

### 4.1 RBAC Permission Matrix

| Feature & Route Scope | Employee | People Manager | HR Data Steward | Executive / C-Suite | System Admin |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Public Landing & Simulator** (`/`) | Allowed | Allowed | Allowed | Allowed | Allowed |
| **Career Explorer & Roles** (`/app/explore`) | Allowed | Allowed | Allowed | Allowed | Allowed |
| **Own Profile & IDP Plan** (`/app/profile`) | Own Record | Own Record | Scoped Support | Own Record | No Content Access |
| **Team Review Queue** (`/app/team`) | No | Assigned Team | Assigned Scope | No | No |
| **Excel Ingestion & Mapping** (`/app/admin/imports`) | No | No | Authorized Editor | No | Configuration Only |
| **Role Catalog & Path Publish** (`/app/admin/roles`) | No | No | Authorized Reviewer| No | No |
| **Executive Skill Heatmaps** (`/app/executive`) | No | Team Aggregates | Full Department | Scoped Org View | System Audit Only |
| **System Security & Logs** (`/app/admin/access`) | No | No | Access Request | No | Full Authority |

---

## 5. DATA ARCHITECTURE & EXCEL INGESTION ENGINE

The platform operates on a **Dual-Mode Data Architecture**:
1. **Built-in Fallback / Demo Fixtures:** Pre-configured JSON data matching the Marketing, PR, and Corporate Communications domain to ensure immediate responsiveness and zero downtime.
2. **Enterprise Excel Import Pipeline:** A robust ingestion engine capable of parsing physical Excel files (`20261005_MKT Career_MC (Revised by MC_Oct 2026).xlsx`), validating business keys, enforcing BARS scale consistency, and recording cell-level provenance.

```
[ Excel Import & Normalization Pipeline ]
┌─────────────────────────┐
│ Source Excel (.xlsx)    │ 20261005_MKT Career_MC (Revised by MC_Oct 2026).xlsx
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│ SheetJS / Node Parser   │ Inspect Hidden Sheets, Merged Ranges, Formula Caches
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│ Column Mapping Wizard   │ Map Raw Columns to Canonical Schema (Role, Level, BARS)
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│ Validation & Provenance │ Enforce Foreign Keys, BARS Scale (1-5), Record Cell Coords
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│ Staging / Review State  │ HR Preview: Diff Detection, Warnings, Candidate Archival
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│ Published Canonical DB  │ Atomic Commit to App State / Database with Audit Event
└─────────────────────────┘
```

### 5.1 Excel Workbook Schema

The import pipeline targets 4 primary relational sheets:

#### Sheet 1: `Job_Roles_Catalog`
* `role_id` (String, PK): Unique code (e.g., `MKT-01`, `PR-02`, `COM-03`).
* `track` (String): Career Track (`Brand Marketing`, `Performance & Digital`, `PR & Corporate Affairs`).
* `level` (String): Seniority Level (`L1: Specialist`, `L2: Senior Lead`, `L3: Manager`, `L4: Director`, `L5: CMO`).
* `role_title` (String): Official Job Title.
* `experience_yrs` (String): Recommended experience range.
* `role_summary` (Text): Core role charter and purpose.
* `avg_salary_benchmark` (String): Benchmark salary range (Executive/HR restricted).

#### Sheet 2: `Competencies_BARS`
* `role_id` (String, FK): Foreign key matching `Job_Roles_Catalog.role_id`.
* `comp_type` (Enum): `Core`, `Functional`, or `Managerial`.
* `comp_name` (String): Name of competency (e.g., *Crisis Communication & Reputation Governance*).
* `required_level` (Integer): Required proficiency on standard 1–5 BARS scale.
* `bars_behavior` (Text): Clear observable behavioral indicator expected at that level.

#### Sheet 3: `70_20_10_Roadmap_Action`
* `target_role_id` (String, FK): Role being developed toward.
* `pillar` (Enum): `70_EXPERIENCE`, `20_EXPOSURE`, `10_EDUCATION`.
* `action_title` (String): Concise title of the developmental project.
* `description` (Text): Specific stretch assignment, executive mentoring pairing, or certification.
* `duration` (String): Estimated timeline (e.g., `3 Months Project`).

#### Sheet 4: `Lateral_Mobility_Crossings`
* `from_role_id` (String, FK): Origin role.
* `to_role_id` (String, FK): Destination role.
* `skill_overlap_pct` (Number): Calculated overlap percentage.
* `bridge_requirements` (Text): Key competencies required to bridge the lateral crossing.

---

### 5.2 Embedded Fallback JSON Schema (Marketing / PR / Communication)
Embedded directly into the application state for immediate offline demo capability:

```json
{
  "department": "Marketing / PR / Communication",
  "is_demo_fixture": true,
  "last_updated": "2026-10-19",
  "tracks": [
    {
      "id": "track_pr_comms",
      "name": "Public Relations & Corporate Affairs",
      "color": "#0B25B7",
      "roles": [
        {
          "role_id": "PR-01",
          "level": "L1: Specialist",
          "title": "PR & Media Relations Specialist",
          "experience": "1 - 3 Years",
          "readiness_criteria": ["Press Release Drafting", "Media List Management", "Social Listening Diagnostics"],
          "salary_benchmark": "35,000 - 55,000 THB",
          "competencies": {
            "Strategic Brand Storytelling": 3,
            "Crisis & Reputation Governance": 2,
            "Data Analytics & Attribution": 2,
            "Cross-Functional Leadership": 2,
            "Financial Acumen & P&L": 1,
            "Agile Campaign Execution": 3
          }
        },
        {
          "role_id": "PR-02",
          "level": "L2: Senior Specialist / Lead",
          "title": "Corporate Communications Strategist",
          "experience": "3 - 6 Years",
          "readiness_criteria": ["Crisis Simulation Management", "KOL & Thought Leadership Strategy", "Executive Speechwriting"],
          "salary_benchmark": "65,000 - 95,000 THB",
          "competencies": {
            "Strategic Brand Storytelling": 4,
            "Crisis & Reputation Governance": 4,
            "Data Analytics & Attribution": 3,
            "Cross-Functional Leadership": 3,
            "Financial Acumen & P&L": 2,
            "Agile Campaign Execution": 4
          }
        },
        {
          "role_id": "PR-03",
          "level": "L3: Manager / Head",
          "title": "Head of External Affairs & PR",
          "experience": "6 - 10 Years",
          "readiness_criteria": ["Enterprise Crisis Playbook Ownership", "Government & Regulatory Stakeholder Relations", "ESG & Reputation Governance"],
          "salary_benchmark": "110,000 - 170,000 THB",
          "competencies": {
            "Strategic Brand Storytelling": 5,
            "Crisis & Reputation Governance": 5,
            "Data Analytics & Attribution": 3,
            "Cross-Functional Leadership": 4,
            "Financial Acumen & P&L": 4,
            "Agile Campaign Execution": 5
          }
        }
      ]
    },
    {
      "id": "track_brand_mkt",
      "name": "Brand & Digital Marketing",
      "color": "#00E5FF",
      "roles": [
        {
          "role_id": "MKT-01",
          "level": "L1: Specialist",
          "title": "Digital Campaign Specialist",
          "experience": "1 - 3 Years",
          "readiness_criteria": ["Ad Spend Optimization", "Performance Analytics (GA4 / Meta)", "A/B Testing Execution"],
          "salary_benchmark": "35,000 - 50,000 THB",
          "competencies": {
            "Strategic Brand Storytelling": 3,
            "Crisis & Reputation Governance": 1,
            "Data Analytics & Attribution": 4,
            "Cross-Functional Leadership": 2,
            "Financial Acumen & P&L": 2,
            "Agile Campaign Execution": 4
          }
        },
        {
          "role_id": "MKT-02",
          "level": "L2: Senior Lead",
          "title": "Integrated Brand Lead",
          "experience": "4 - 7 Years",
          "readiness_criteria": ["360 Integrated Campaign Orchestration", "Brand Equity Tracking", "Agency Management & Attribution"],
          "salary_benchmark": "70,000 - 110,000 THB",
          "competencies": {
            "Strategic Brand Storytelling": 5,
            "Crisis & Reputation Governance": 2,
            "Data Analytics & Attribution": 5,
            "Cross-Functional Leadership": 3,
            "Financial Acumen & P&L": 3,
            "Agile Campaign Execution": 5
          }
        },
        {
          "role_id": "MKT-03",
          "level": "L3: Director",
          "title": "Director of Growth & Brand Strategy",
          "experience": "8 - 12 Years",
          "readiness_criteria": ["Multi-Market Brand Expansion", "Omnichannel P&L Accountability", "Enterprise MarTech Architecture"],
          "salary_benchmark": "150,000 - 240,000 THB",
          "competencies": {
            "Strategic Brand Storytelling": 5,
            "Crisis & Reputation Governance": 3,
            "Data Analytics & Attribution": 5,
            "Cross-Functional Leadership": 5,
            "Financial Acumen & P&L": 5,
            "Agile Campaign Execution": 5
          }
        }
      ]
    },
    {
      "id": "track_executive",
      "name": "Executive Leadership",
      "color": "#071D59",
      "roles": [
        {
          "role_id": "EXEC-01",
          "level": "L5: C-Suite",
          "title": "Chief Marketing & Corporate Affairs Officer (CMO)",
          "experience": "12+ Years",
          "readiness_criteria": ["Enterprise Growth & Capital Allocation", "Board-Level Reputation Governance", "Global Brand Equity & Corporate Valuation"],
          "salary_benchmark": "250,000 - 450,000+ THB",
          "competencies": {
            "Strategic Brand Storytelling": 5,
            "Crisis & Reputation Governance": 5,
            "Data Analytics & Attribution": 5,
            "Cross-Functional Leadership": 5,
            "Financial Acumen & P&L": 5,
            "Agile Campaign Execution": 5
          }
        }
      ]
    }
  ],
  "competency_definitions": [
    { "id": "c1", "name": "Strategic Brand Storytelling", "category": "Functional", "description": "Crafting compelling corporate and brand narratives that resonate with customers, investors, and public stakeholders." },
    { "id": "c2", "name": "Crisis & Reputation Governance", "category": "Functional", "description": "Mitigating corporate risk, leading crisis war rooms, and protecting brand trust across media ecosystems." },
    { "id": "c3", "name": "Data Analytics & Attribution", "category": "Functional", "description": "Interpreting complex funnel metrics, customer acquisition costs (CAC), lifetime value (LTV), and multi-touch attribution models." },
    { "id": "c4", "name": "Cross-Functional Leadership", "category": "Managerial", "description": "Influencing lateral business units, coaching high-performance teams, and securing cross-departmental alignment." },
    { "id": "c5", "name": "Financial Acumen & P&L", "category": "Managerial", "description": "Capital allocation, marketing budget efficiency (ROAS), ROI forecasting, and commercial accountability." },
    { "id": "c6", "name": "Agile Campaign Execution", "category": "Core", "description": "Rapid prototyping, sprint-based campaign delivery, and continuous optimization based on live consumer feedback." }
  ],
  "development_framework_70_20_10": {
    "PR-01_to_PR-02": {
      "exp_70": "ทำหน้าที่เป็นรองหัวหน้าทีมรับมือวิกฤตจำลองในงานแถลงข่าวประจำไตรมาส พร้อมร่างคำแถลงการณ์สำหรับผู้บริหารระดับสูง",
      "exp_20": "เข้าร่วมโปรแกรม Executive Shadowing รายปักษ์กับผู้อำนวยการฝ่ายสื่อสารองค์กร เพื่อสังเกตการณ์การเจรจาระดับพันธมิตร",
      "edu_10": "จบหลักสูตรรับรอง Strategic Media Relations & Crisis Management จากสถาบันที่ได้รับการยอมรับ"
    },
    "MKT-01_to_MKT-02": {
      "exp_70": "เป็นเจ้าของแคมเปญการตลาดแบบ 360 องศา ดูแลงบประมาณจริงตั้งแต่การวางแผน มีเดียมิกซ์ ไปจนถึงการสรุปผลตอบแทนการลงทุน (ROI)",
      "exp_20": "ได้รับการโค้ชชิ่งแบบ 1-on-1 ด้าน P&L Management และการต่อรองสัญญากับเอเจนซี่โฆษณาจาก Senior Director",
      "edu_10": "สำเร็จหลักสูตร Advanced Digital Marketing Analytics & Attribution Modeling"
    }
  }
}
```

---

## 6. TECHNICAL STACK & DIRECTORY ARCHITECTURE

### 6.1 Recommended Production Stack
* **Framework:** Next.js 14+ (App Router with Server Components & API routes)
* **Language:** TypeScript 5.3+ (Strict mode, zero `any` policy)
* **Styling:** Tailwind CSS with custom design tokens & CSS variables
* **Component Primitives:** Radix UI Primitives (Accessible dialogs, accordions, popovers, tooltips)
* **Animation & Motion:** Framer Motion (Perspective ribbons, subtle entrance reveals, tab switches)
* **Data Visualization:** Recharts (Radar charts for skill gaps, responsive bar charts for coverage)
* **Excel Engine:** SheetJS (`xlsx`) for client/server spreadsheet parsing with strict schema validation
* **Icons:** Lucide React (Compass, ArrowUpRight, ShieldCheck, Target, Award, Sparkles, Building2)

### 6.2 Component Hierarchy & Directory Organization
```text
src/
├── app/
│   ├── layout.tsx                     # Root Layout (Fonts, Metadata, Toast Provider)
│   ├── page.tsx                       # High-Impact Landing Page
│   ├── login/page.tsx                 # Split-Screen Login Room ("The Gateway Room")
│   ├── auth/callback/route.ts         # OAuth2 / PKCE Authorization Handler
│   └── app/                           # Authenticated Application Shell
│       ├── layout.tsx                 # App Shell (Sidebar, Header, Profile Switcher)
│       ├── overview/page.tsx          # My Overview (Current Role, Goals, Next Actions)
│       ├── explore/page.tsx           # Career Explorer (Interactive SVG Map + List)
│       ├── roles/[roleId]/page.tsx    # Role Detail View (BARS Criteria & Provenance)
│       ├── compare/page.tsx           # Side-by-Side Role Comparison (Max 3 roles)
│       ├── profile/page.tsx           # My Profile & Verified Credentials
│       ├── skills/page.tsx            # Skill Gap Analysis & BARS Radar Diagnostics
│       ├── development/page.tsx       # 70:20:10 IDP Plan Tracker
│       ├── team/page.tsx              # Manager Workspace (Review Queue & Team Coverage)
│       ├── executive/page.tsx         # Executive Talent Analytics & Coverage Heatmap
│       └── admin/
│           ├── imports/page.tsx       # Excel Import Wizard & Mapping Studio
│           └── roles/page.tsx         # Role Catalog Maintenance & Edge Publisher
├── components/
│   ├── marketing/
│   │   ├── Navbar.tsx                 # Sticky Glass Header with Excel Sync Indicator
│   │   ├── HeroAscent.tsx             # Signature Hero Scene (Ribbon Road, Portal, Pins)
│   │   ├── MetricCounterBar.tsx       # Platform Scale & Governance Impact Metrics
│   │   ├── SimulatorSection.tsx       # Live Career Path & Skill Gap Simulator
│   │   ├── BentoEcosystem.tsx         # 70:20:10 Interactive Bento Grid
│   │   ├── PossibilitiesSection.tsx   # Multi-Directional Mobility Showcase
│   │   ├── HowItWorksSection.tsx      # Step-by-Step Platform Walkthrough
│   │   └── FaqAccordion.tsx           # Accessible FAQ Accordion
│   ├── app/
│   │   ├── AppHeader.tsx              # Internal App Header (Search, Notifications, Profile)
│   │   ├── AppSidebar.tsx             # Role-Restricted Desktop Navigation
│   │   ├── CareerMapCanvas.tsx        # Interactive SVG Graph with Pan, Zoom & Filters
│   │   ├── SkillRadarChart.tsx        # Recharts Radar Chart for BARS Overlays
│   │   ├── GapAnalysisTable.tsx       # Step-by-Step Level Breakdown with discrete labels
│   │   ├── IdpKanbanTracker.tsx       # 70:20:10 Milestone & Evidence Tracker
│   │   └── ProvenanceBadge.tsx        # Cell/Sheet Source Tooltip Inspector
│   └── ui/                            # Shared Radix/Tailwind Base Primitives
├── domain/
│   ├── types.ts                       # Strongly-Typed Domain Interfaces (Role, BARS, IDP)
│   ├── permissions.ts                 # Role-Based Permission Validation Engine
│   └── calculations.ts                # Deterministic Readiness & Skill Gap Formulas
├── lib/
│   ├── excel-parser.ts                # Robust SheetJS Ingestion Pipeline & Cell Mappings
│   └── fallback-data.ts               # Embedded Labeled Demo Fixtures (Section 5.2)
└── styles/
    └── globals.css                    # Tailwind Directives & Custom Architectural Shimmers
```

---

## 7. DATA PROVENANCE, ETHICS & GOVERNANCE

### 7.1 Data Provenance Tracking Rule
To ensure maximum credibility before the Executive Board and eliminate suspicion of "AI hallucinations", every piece of role data, BARS requirement, and mobility connection must record its exact source provenance:
```typescript
export interface DataProvenance {
  sourceFile: string;         // e.g., "20261005_MKT Career_MC (Revised by MC_Oct 2026).xlsx"
  sheetName: string;          // e.g., "Job_Roles_Catalog"
  cellRange: string;          // e.g., "C12:E12"
  importedAt: string;         // ISO 8601 Timestamp
  verifiedBy: string;         // e.g., "HR Data Steward / System Import"
  confidence: 'VERIFIED' | 'SELF_DECLARED' | 'DEMO_FIXTURE';
}
```
In the UI, every role requirement and level indicator includes an inspection icon `[ ⓘ แหล่งข้อมูล ]` displaying the cell reference in an accessible popover.

### 7.2 Governing Metrics & Honest Statistics
* **Zero Fake Success Rates:** The Landing page and Executive Cockpit never display arbitrary "92% Succession Readiness" or "30% Cost Savings" unless connected to an authenticated HR analytics database.
* **Discrete Skill Levels Over Vague Percentages:** Competency evaluations are presented using explicit BARS levels (e.g., `Current: Level 2 | Required: Level 4 | Gap: +2 Levels`) rather than opaque percentages.
* **Missing Assessment Handling:** If an employee has not undergone a formal evaluation for a specific skill, the system reports `"ยังไม่ได้รับการประเมิน (Not Assessed)"` and never defaults to 0 or "Failed".

---

## 8. STEP-BY-STEP BUILD SEQUENCE & ACCEPTANCE CRITERIA

### 8.1 Implementation Stages

```text
[ 10-Stage Build Sequence ]
Stage 1: Repository inspection & setup design tokens, Tailwind config, and fonts.
Stage 2: Build the Signature Hero scene with architectural ribbon road & illuminated portal.
Stage 3: Implement Landing Page architecture (Navbar, Simulator, Bento Grid, FAQs).
Stage 4: Construct "The Gateway Room" split-screen Login page with SSO & Demo switchers.
Stage 5: Implement Excel Ingestion Engine with SheetJS, parsing 20261005_MKT Career_MC.xlsx.
Stage 6: Develop Career Explorer with dual Interactive Map and Filterable List views.
Stage 7: Build Role Detail, Competency BARS Matrix, and Side-by-Side Comparison (max 3 roles).
Stage 8: Implement Personal Growth Workspaces: My Overview, Skill Gap, and 70:20:10 IDP tracker.
Stage 9: Construct Manager and Executive Workspaces with verified data coverage heatmaps.
Stage 10: Rigorous QA across WCAG 2.2 AA accessibility, responsive breakpoints, and security.
```

### 8.2 Deliverables Checklist for Antigravity Agent
* [ ] **`CAREER_PATH_MASTER_SPECIFICATION.md`** (This master specification document).
* [ ] **Working Production Codebase:** Next.js + TypeScript + Tailwind implementation with zero TypeScript or linting errors.
* [ ] **Interactive Visuals:** Responsive Hero section with royal blue pathway and cyan milestone pins.
* [ ] **Working Simulator:** Real-time role switching with Recharts Radar Chart updates and dynamic 70:20:10 recommendations.
* [ ] **Dual-Mode Data Switcher:** Seamless toggle between Labeled Demo Fixtures and Real Excel Ingestion.
* [ ] **Comprehensive Deliverable Documentation:**
  * `WORKBOOK_INVENTORY.md`
  * `EXCEL_MAPPING.md`
  * `DESIGN_SYSTEM.md`
  * `QA_REPORT.md`

---
*End of Master System Specification.*
