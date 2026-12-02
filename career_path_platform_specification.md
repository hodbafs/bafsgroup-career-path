# SYSTEM SPECIFICATION & IMPLEMENTATION PROMPT FOR ANTIGRAVITY AGENT
## Project: Next-Gen Enterprise Career Path & Internal Mobility Platform
### Target Domain Focus: "Marketing / PR / Communication" Department

---

## 1. PROJECT OVERVIEW & EXECUTIVE VISION

### 1.1 Core Concept: "The Architecture of Ascent"
A strategic enterprise-grade web application that demystifies career progression for employees and empowers leadership with talent visibility. Inspired by architectural minimalism and dynamic momentum, the system visually maps career trajectories from entry-level specialist to Chief Marketing Officer (CMO).

### 1.2 Target Experience Standards
* **Executive Wow-Factor:** Clean, futuristic, architectural aesthetic with tangible business metrics (Retention ROI, Skill Gap Analytics).
* **Employee Empowerment:** Inspiring, gamified, clear step-by-step roadmap showing exactly what skills, projects, and experiences are needed for promotion or lateral mobility.
* **Domain Specificity:** Pre-configured and deeply tailored to the **Marketing, Public Relations, and Corporate Communications** job family.

---

## 2. DESIGN SYSTEM & VISUAL IDENTITY SPECIFICATIONS

The visual design is directly extracted from the three reference images:
* **Image 1 (Structured Infographic Journey):** White clean canvas with subtle grid overlay, winding dark road with neon cyan milestones and clear progression checkpoints (*Discover -> Build -> Grow*).
* **Image 2 (Dynamic Momentum & Footwear Step):** Dramatic upward perspective, bold energetic typography (*"ONE BIG STEP"*), intense cobalt blue gradients.
* **Image 3 (Architectural Ascent & Light Portal):** Monolithic white walls, clean spatial depth, a single continuous royal blue ribbon pathway climbing into an illuminated doorway/portal of opportunity.

### 2.1 Color Palette Tokens (Tailwind Configuration)
```javascript
// tailwind.config.js extension
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0B25B7',       // Primary Royal Blue (Image 2 & 3)
          deep: '#061668',       // Deep Navy Background Accent
          cyan: '#00E5FF',       // High-voltage Neon Cyan (Image 1 & 2)
          mint: '#10B981',       // Readiness / Success Milestone
          slate: '#0F172A',      // Architectural Text / Slate Dark
          surface: '#F8FAFC',    // Minimalist Off-White Background (Image 3)
          card: '#FFFFFF',       // Pure White Surface
          border: '#E2E8F0',     // Grid Line Subdued Gray (Image 1)
        }
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'Prompt', 'sans-serif'],
        display: ['Cabinet Grotesk', 'Space Grotesk', 'Prompt', 'sans-serif'],
      },
      boxShadow: {
        'portal': '0 20px 50px -10px rgba(11, 37, 183, 0.25)',
        'cyan-glow': '0 0 25px rgba(0, 229, 255, 0.45)',
        'card-elevated': '0 10px 30px -5px rgba(15, 23, 42, 0.05), 0 0 1px 1px rgba(226, 232, 240, 0.8)',
      }
    }
  }
}
```

### 2.2 Global Visual Guidelines
1. **Background Style:** Light mode default with subtle architectural grid lines (opacity 0.06) replicating architectural draft paper.
2. **Path Motifs:** Smooth Bezier-curved SVG ribbons transitioning from royal blue (`#0B25B7`) to electric cyan (`#00E5FF`).
3. **Typography Rule:** Extreme scale contrast — Huge, bold display titles for headlines (*ONE BIG STEP*, *HIGHER IDEAS*), paired with precise, high-legibility monospace/sans-serif metadata for competencies and levels.

---

## 3. EXCEL DATA INTEGRATION (MARKETING / PR / COMMUNICATION)

The system must parse and render data from an Excel workbook (`marketing_pr_comms_career_matrix.xlsx`). If the physical file is not yet uploaded, the application **must seamlessly fallback** to the embedded JSON schema defined below.

### 3.1 Excel Workbook Structure

#### Sheet 1: `Job_Roles_Catalog`
| Column Name | Data Type | Description & Example |
| :--- | :--- | :--- |
| `role_id` | String | Unique ID (`MKT-01`, `PR-02`, `COM-03`) |
| `track` | String | `Brand Marketing`, `Performance & Digital`, `Public Relations & Corporate Affairs`, `Content & Creative` |
| `level` | String | `L1: Associate`, `L2: Senior Specialist`, `L3: Manager / Lead`, `L4: Director / Head`, `L5: VP / CMO` |
| `role_title` | String | e.g., "Corporate PR & Crisis Communication Lead" |
| `experience_yrs`| String | e.g., "4 - 7 Years" |
| `role_summary` | Text | Brief strategic role charter |
| `avg_salary_benchmark` | String | e.g., "85,000 - 140,000 THB" (Executive internal benchmark) |

#### Sheet 2: `Competencies_BARS`
| Column Name | Data Type | Description & Example |
| :--- | :--- | :--- |
| `role_id` | String | Foreign Key matching `Job_Roles_Catalog.role_id` |
| `comp_type` | Enum | `Core`, `Functional`, `Managerial` |
| `comp_name` | String | e.g., "Crisis Communication & Reputation Management" |
| `required_level`| Integer | 1 to 5 (BARS standard) |
| `bars_behavior` | Text | Observable behavior for target level |

#### Sheet 3: `70_20_10_Roadmap_Action`
| Column Name | Data Type | Description & Example |
| :--- | :--- | :--- |
| `target_role_id`| String | Role being aimed for |
| `pillar` | Enum | `70_EXPERIENCE`, `20_EXPOSURE`, `10_EDUCATION` |
| `action_title` | String | e.g., "Lead Press Response for High-Stakes Product Launch" |
| `description` | Text | Detailed stretch assignment or coaching task |
| `duration` | String | e.g., "3 Months Project" |

#### Sheet 4: `Lateral_Mobility_Crossings`
| Column Name | Data Type | Description & Example |
| :--- | :--- | :--- |
| `from_role_id` | String | Current Role (`PR-02`) |
| `to_role_id` | String | Adjacent Role (`MKT-02`) |
| `skill_overlap_pct`| Number | e.g., 78 (%) |
| `bridge_requirements` | Text | Key gap to bridge (e.g., "Master ROI attribution & Paid Media") |

### 3.2 Built-in Fallback Data (Marketing / PR / Comms)
Antigravity must embed this data directly into the application state:

```json
{
  "department": "Marketing / PR / Communication",
  "tracks": [
    {
      "id": "track_pr_comms",
      "name": "Public Relations & Corporate Affairs",
      "color": "#0B25B7",
      "roles": [
        {
          "role_id": "PR-01",
          "level": "L1: Associate",
          "title": "PR & Media Relations Specialist",
          "exp": "1-3 Years",
          "readiness_criteria": ["Press Release Drafting", "Media List Management", "Basic Social Listening"],
          "salary_range": "35,000 - 55,000 THB"
        },
        {
          "role_id": "PR-02",
          "level": "L2: Senior",
          "title": "Corporate Communications Strategist",
          "exp": "3-5 Years",
          "readiness_criteria": ["Crisis Simulation Management", "Key Opinion Leader (KOL) Strategy", "Executive Ghostwriting"],
          "salary_range": "60,000 - 90,000 THB"
        },
        {
          "role_id": "PR-03",
          "level": "L3: Lead / Manager",
          "title": "Head of External Affairs & PR",
          "exp": "6-10 Years",
          "readiness_criteria": ["Crisis Playbook Ownership", "Government & Regulatory Stakeholder Relations", "ESG & Reputation Governance"],
          "salary_range": "100,000 - 160,000 THB"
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
          "level": "L1: Associate",
          "title": "Digital Campaign Specialist",
          "exp": "1-3 Years",
          "readiness_criteria": ["Ad Spend Optimization", "Performance Analytics (GA4/Meta)", "A/B Testing"],
          "salary_range": "35,000 - 50,000 THB"
        },
        {
          "role_id": "MKT-02",
          "level": "L2: Senior",
          "title": "Integrated Brand Lead",
          "exp": "4-6 Years",
          "readiness_criteria": ["360 Campaign Orchestration", "Brand Equity Tracking", "Agency Management"],
          "salary_range": "70,000 - 110,000 THB"
        },
        {
          "role_id": "MKT-03",
          "level": "L3: Lead / Director",
          "title": "Director of Growth & Brand Strategy",
          "exp": "8-12 Years",
          "readiness_criteria": ["Multi-Market Expansion", "Omnichannel P&L Accountability", "MarTech Architecture"],
          "salary_range": "140,000 - 220,000 THB"
        }
      ]
    },
    {
      "id": "track_executive",
      "name": "Executive Leadership",
      "color": "#0F172A",
      "roles": [
        {
          "role_id": "EXEC-01",
          "level": "L5: C-Suite",
          "title": "Chief Marketing & Corporate Affairs Officer (CMO)",
          "exp": "12+ Years",
          "readiness_criteria": ["Enterprise Growth Strategy", "Board-Level Reputation Management", "Capital Allocation & Brand Valuation"],
          "salary_range": "250,000 - 450,000+ THB"
        }
      ]
    }
  ],
  "competency_framework": [
    { "name": "Strategic Brand Storytelling", "category": "Functional", "PR_target": 4, "MKT_target": 5 },
    { "name": "Crisis & Reputation Governance", "category": "Functional", "PR_target": 5, "MKT_target": 3 },
    { "name": "Data Analytics & Attribution (ROAS/CPA)", "category": "Functional", "PR_target": 3, "MKT_target": 5 },
    { "name": "Cross-Functional Influence & Leadership", "category": "Managerial", "PR_target": 4, "MKT_target": 4 },
    { "name": "Financial Acumen & P&L Management", "category": "Managerial", "PR_target": 3, "MKT_target": 5 },
    { "name": "Agile Campaign Execution", "category": "Core", "PR_target": 4, "MKT_target": 5 }
  ],
  "framework_70_20_10_samples": {
    "PR-02_to_PR-03": {
      "exp_70": "Serve as incident lead during mock corporate crisis drill with Executive Board",
      "exp_20": "Bi-weekly executive shadow session with VP of Corporate Communications",
      "edu_10": "Accredited CIPR Advanced Corporate Relations or Wharton Strategic Communications Certificate"
    }
  }
}
```

---

## 4. LANDING PAGE ARCHITECTURE & IMPLEMENTATION DETAILS

The landing page must deliver instant visual authority, clearly communicating both employee opportunity and executive-grade workforce analytics.

### 4.1 Global Header Navigation
* **Left:** Company Logo + Badge: `"ENTERPRISE CAREER INTELLIGENCE"`.
* **Center Links:**
  * `Career Pathways` (Smooth scrolls to Interactive Roadmaps)
  * `Competency Matrix (BARS)` (Modal/Drawer preview)
  * `70:20:10 Framework`
  * `Executive Talent Analytics` (Demo of C-Suite view)
* **Right Controls:**
  * Role Selector Dropdown: `[ Department: Marketing / PR / Communication ▾ ]`
  * Excel Importer Button: `[ 📄 Sync Excel Matrix ]` (Uploads & live-updates client-side state via SheetJS)
  * Primary CTA: `[ Portal Login ↗ ]` (Navigates to Split-Screen Login)

---

### 4.2 Hero Section: "The Gateway of Ascent" (Detailed Visual Specs)

```
+---------------------------------------------------------------------------------------------------+
|  [SUB-BADGE: NEXT-GEN TALENT MOBILITY • MARKETING / PR / COMMUNICATIONS]                           |
|                                                                                                   |
|  HIGHER IDEAS.                                             [ 3D PERSPECTIVE VISUAL COMPOSITION ]  |
|  STRONGER TOMORROW.                                                 /| [THE GLOWING PORTAL]       |
|                                                                    / | (Architectural Doorway)    |
|  ก้าวสำคัญสู่อนาคตที่คุณกำหนดได้เอง                                   /  |                            |
|  เปลี่ยนศักยภาพให้เป็นความก้าวหน้าที่จับต้องได้                        /   |  --- Person stepping up  |
|  ด้วยเส้นทางอาชีพและแผนพัฒนาแบบเฉพาะตัว                          /     | /    on royal blue path   |
|                                                               /      |/                           |
|  [ ⚡ สำรวจเส้นทาง Marketing & PR ]  [ 📊 จำลอง Competency Gap ]   /_____________________________ |
|                                                                   \  Winding Road with Neon Pins  |
|                                                                    \  (Discover -> Build -> Grow) |
+---------------------------------------------------------------------------------------------------+
```

#### Visual Composition Rules (Hero):
1. **Left Column (50% Width on Desktop):**
   * **Sub-Badge:** Frosted glass pill badge with blinking emerald dot (`● Live Sync: Marketing / PR Matrix Active`).
   * **Headline:** Display font, uppercase, high impact:
     ```html
     <h1 class="text-5xl lg:text-7xl font-extrabold tracking-tight text-brand-slate leading-none">
       HIGHER IDEAS.<br/>
       <span class="text-brand-blue bg-clip-text text-transparent bg-gradient-to-r from-brand-blue to-brand-cyan">
         STRONGER TOMORROW.
       </span>
     </h1>
     ```
   * **Sub-Copy:** Highlighting the transition from guesswork to precision career planning.
   * **CTAs:**
     * Primary: `[ สำรวจเส้นทาง Marketing & PR ]` (Solid Royal Blue with hover cyan-glow).
     * Secondary: `[ ทดสอบความพร้อมด้วย AI Co-Pilot ]` (Ghost button with Slate-200 border).

2. **Right Column (50% Width on Desktop) - The 3D Metaphor Canvas:**
   * Implement an interactive SVG / 3D Canvas visual directly synthesizing **Image 1, Image 2, and Image 3**:
     * **The Monolithic White Wall:** Clean isometric perspective of an open architectural portal door bathed in intense white/cyan light.
     * **The Royal Blue Ribbon Road:** An animated winding ribbon path (`#0B25B7`) that originates from the bottom-center and curves upward into the illuminated doorway.
     * **Milestone Pinpoints (From Image 1):** Interactive glowing pins along the road:
       * *Pin 1:* "DISCOVER: BARS Assessment"
       * *Pin 2:* "BUILD: 70:20:10 Stretch Projects"
       * *Pin 3:* "GROW: CMO & Executive Seat"
     * **Perspective Stepping Effect (From Image 2):** Subtle micro-animation of footsteps moving along the path towards the open door.

---

### 4.3 Section 2: Executive Impact & Metrics Banner
To demonstrate high value to the Board of Directors, include a live counter bar:
* **Metric 1:** `+42%` Internal Talent Retention (Zero recruitment agency leakage)
* **Metric 2:** `85%` Competency Gap Visibility across Marketing & PR Teams
* **Metric 3:** `3.2x` Faster Succession Velocity to Leadership Positions
* **Metric 4:** `100%` Objective BARS Evaluation (Eliminates subjective bias)

---

### 4.4 Section 3: Interactive Career Path Simulator (Live Explorer)
An interactive widget where the employee/executive selects their starting position and destination:

1. **Selector Controls:**
   * `Current Role:` Dropdown (e.g., `PR & Media Relations Specialist [L1]`)
   * `Target Role:` Dropdown (e.g., `Integrated Brand Lead [L2]` or `Head of External Affairs [L3]`)
2. **Dynamic Generation:**
   * **Skill Radar Chart (Recharts):** Overlays current skills vs. target role requirements across the 6 competencies from Section 3.2.
   * **Skill Gap Delta:** Automatically lists the top 2 urgent competencies (e.g., *"Crisis & Reputation Governance needs +2 levels"*).
   * **Personalized 70:20:10 Roadmap:** Auto-generates the experiential action, mentoring pairing, and certification required to close the gap.
   * **Readiness Score Gauge:** Circular progress ring (e.g., `68% Ready - Est. 9 Months to Mobility`).

---

### 4.5 Section 4: The 70:20:10 Development Ecosystem (Bento Grid)
Styled in sleek Bento Grid cards with border-slate-100 and hover lift:
* **Card 1 (Large - 70% Experiential Mastery):** "Real Projects, Real Ownership" - Showcase of internal stretch assignments (e.g., Crisis Drills, Global Brand Repositioning, ESG Reports).
* **Card 2 (Medium - 20% Exposure & Mentorship):** "Executive Shadowing" - Matching with Senior Directors and cross-functional leaders.
* **Card 3 (Medium - 10% Structured Learning):** "High-Impact Academies" - Curated micro-credentials, executive MBA modules, and MarTech certifications.
* **Card 4 (Wide - Talent Marketplace):** Internal Gig Board where Marketing & PR staff apply 15% of their weekly time to help other departments.

---

## 5. LOGIN PORTAL SPECIFICATION: "THE GATEWAY ROOM"

The login screen must avoid ordinary, boring enterprise form styling. It is split into a **55% Visual Inspiration Wall** and a **45% Clean Authentication Terminal**.

```
+--------------------------------------------------------+-------------------------------------------------------+
|  LEFT PANEL: VISUAL INSPIRATION WALL (55%)             |  RIGHT PANEL: ENTERPRISE ACCESS TERMINAL (45%)        |
|                                                        |                                                       |
|   [Company Mark]                                       |   [Back to Roadmap]                                   |
|                                                        |                                                       |
|   ONE                                                  |   ยินดีต้อนรับสู่ระบบบริหารความก้าวหน้า                   |
|   BIG                                                  |   Sign in to your career command center               |
|   STEP.                                                |                                                       |
|                                                        |   [ 🏢 Single Sign-On: Microsoft 365 (Corporate)  ]   |
|   "Every milestone in leadership began with            |   [ 🇬 Single Sign-On: Google Workspace            ]   |
|    a single decision to take the next step."           |                                                       |
|                                                        |   ──────────── หรือใช้อีเมลพนักงาน ────────────       |
|   [ 3D Render of sneaker on blue runway                |                                                       |
|     stepping forward toward illuminated doorway        |   Employee Corporate ID / Email                       |
|     with Cyan Neon lighting reflections ]              |   [ john.doe@enterprise.com                        ]  |
|                                                        |                                                       |
|   ● Active Department: Marketing / PR / Comms          |   Password                                            |
|   ● Secure TLS 1.3 / ISO 27001 & PDPA Compliant        |   [ ••••••••••••••••••••••••••••••••              ]   |
|                                                        |                                                       |
|                                                        |   [ ☑ Remember my active session on this device ]     |
|                                                        |                                                       |
|                                                        |   [ 🚀 ENTER YOUR CAREER GATEWAY                  ]   |
|                                                        |                                                       |
|                                                        |   🔒 End-to-End Encrypted Internal Talent Platform     |
+--------------------------------------------------------+-------------------------------------------------------+
```

### 5.1 Left Panel: Visual Inspiration Wall Specs
* **Atmosphere:** Deep royal blue (`#0B25B7`) fading to midnight slate (`#061668`), with dramatic upward directional lighting.
* **Hero Visual:** High-resolution 3D artistic composition of a clean white sneaker stepping forward with confidence on a perspective runway (Image 2), leading directly to a monumental doorway radiating bright white light (Image 3).
* **Typography:** Giant white letters: **ONE BIG STEP** in ultra-heavy sans-serif with a soft drop shadow.
* **Rotating Daily Motivation Engine:** A randomized executive quote bank focusing on growth, marketing excellence, and strategic bravery.
  * *"Strategy is about making choices, trade-offs; it's about deliberately choosing to be different." — Michael Porter*
  * *"Great companies start with great people who know where they are going."*

### 5.2 Right Panel: Enterprise Access Terminal Specs
* **Layout:** Centered, spacious white backdrop with generous padding (`p-8 md:p-16`).
* **Authentication Options:**
  1. **SSO Tier 1:** Primary button for Microsoft 365 (`bg-[#0078D4]` or white with Microsoft quad-color icon).
  2. **SSO Tier 2:** Google Workspace for enterprise.
  3. **Standard Credential Fallback:** Employee Email + Password with clean floating labels.
* **Pre-Filled Demo Quick-Logins:**
  * Pill 1: `[ 👤 Demo: PR Specialist (L1) ]`
  * Pill 2: `[ 👤 Demo: Brand Director (L3) ]`
  * Pill 3: `[ 👔 Demo: CMO / Executive View ]`
  *(Clicking any pill immediately populates the inputs and logs the user into that persona).*
* **Authentication Micro-Interaction:**
  * When `ENTER YOUR CAREER GATEWAY` is clicked, the button transforms into a pulse-wave progress state, and the entire screen conducts a smooth portal-zoom transition into the user's customized Career Roadmap.

---

## 6. TECHNICAL STACK & ARCHITECTURE DIRECTIVES FOR ANTIGRAVITY

Antigravity must adhere to the following architectural blueprint:

```
[Tech Stack Requirements]
• Framework: Next.js (App Router) or Vite + React 18+ (SPA)
• Styling: Tailwind CSS (with custom tokens from Section 2)
• Motion / Animation: Framer Motion (for path drawing & transition effects)
• Data Visualization: Recharts (for Competency Gap Radar & Readiness Ring)
• Excel Parsing Engine: SheetJS (`xlsx`) for dynamic spreadsheet upload & parsing
• Icons: Lucide React (Compass, ArrowUpRight, ShieldCheck, Target, Award, Sparkles)
```

### 6.1 State Management & Excel Ingestion Flow
```typescript
// Antigravity implementation guideline for Excel parsing:
import * as XLSX from 'xlsx';

export interface CareerPathState {
  department: string;
  tracks: Track[];
  competencies: Competency[];
  selectedRole: Role | null;
  targetRole: Role | null;
  userProgress: UserProgress;
}

// Handler for Excel Sheet Ingestion
export const handleExcelUpload = (file: File, callback: (data: CareerPathState) => void) => {
  const reader = new FileReader();
  reader.onload = (e) => {
    const data = new Uint8Array(e.target?.result as ArrayBuffer);
    const workbook = XLSX.read(data, { type: 'array' });
    
    // Parse sheets: 'Job_Roles_Catalog', 'Competencies_BARS', '70_20_10_Roadmap_Action'
    // Transform into clean JSON hierarchy matching Section 3.2 schema
    // Fallback to internal JSON if schema mismatch occurs
  };
  reader.readAsArrayBuffer(file);
};
```

### 6.2 Key UI Components to Implement
1. `Navbar.tsx`: Sticky navigation with Excel sync status indicator and login toggle.
2. `HeroAscent.tsx`: The primary visual canvas with winding SVG path, pins, and bold typography.
3. `SimulatorSection.tsx`: Interactive role-pair selector with radar chart and readiness calculation.
4. `BentoEcosystem.tsx`: 70:20:10 cards highlighting Marketing / PR specific stretch assignments.
5. `LoginModalOrPage.tsx`: Split-screen layout with demo auto-fill credentials and SSO buttons.
6. `ExecutiveCockpitPreview.tsx`: Collapsible C-Suite dashboard preview showing department-wide mobility health.

---

## 7. EXECUTION CHECKLIST FOR ANTIGRAVITY AGENT

Before marking the implementation as complete, verify that:
* [ ] **Visual Identity Matches References:** The `#0B25B7` Royal Blue, `#00E5FF` Cyan, and stark minimalist white background feel premium, coherent, and executive-ready.
* [ ] **Marketing / PR / Comms Focus:** Role titles, skills, and 70:20:10 examples accurately reflect real-world communications & brand management disciplines.
* [ ] **Interactive Simulation Works:** Changing current and target roles dynamically updates the Radar Chart and recalculates the Readiness Percentage.
* [ ] **Excel Import Active:** Users can upload `.xlsx` files to overwrite or expand the career tracks on the fly.
* [ ] **Login Screen Wow Factor:** The split screen with *"ONE BIG STEP"* typography and 3D step metaphor is fully responsive on mobile and desktop.
* [ ] **Fast Transitions:** Smooth Framer Motion transitions simulate stepping through a portal when moving between Landing Page and Logged-in state.