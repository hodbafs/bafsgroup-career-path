/**
 * BAFS CAREER & GROWTH PLATFORM
 * Core Domain Type Definitions
 * Pilot Department: Marketing / PR / Communication
 */

export type ProficiencyLevelCode = 1 | 2 | 3 | 4;

export interface ProficiencyLevelDefinition {
  level: ProficiencyLevelCode;
  titleEn: 'Awareness' | 'Practitioner' | 'Advanced' | 'Expert';
  titleTh: string;
  descriptionGeneral: string;
  descriptionAction: string;
}

export type OrgFunctionCode = 
  | 'MANAGEMENT'
  | 'CORP_RELATIONS'
  | 'MEDIA_RELATIONS'
  | 'CORP_COMMS'
  | 'CORP_AFFAIRS'
  | 'CONTENT_MGMT';

export type JobTier = 'OPERATOR' | 'FOREMAN' | 'MANAGER' | 'DEPUTY_DIRECTOR';

export interface DataProvenance {
  sourceFile: string;
  sheetName: string;
  cellRange: string;
  importedAt: string;
  verifiedBy: string;
  confidence: 'VERIFIED' | 'SELF_DECLARED' | 'DEMO_FIXTURE';
}

export interface Role {
  roleId: string;
  functionCode: OrgFunctionCode;
  functionNameEn: string;
  functionNameTh: string;
  tier: JobTier;
  tierTitleEn: string;
  tierTitleTh: string;
  fullTitleTh: string;
  fullTitleEn: string;
  roleSummary: string;
  experienceYrs: string;
  salaryBenchmarkThb?: string;
  provenance: DataProvenance;
}

export interface AtomicSkill {
  id: string;
  code: string;
  categoryEn: string;
  categoryTh: string;
  domainEn: string;
  domainTh: string;
  atomicSkillEn: string;
  atomicSkillTh: string;
  rowInSource: number;
}

export interface RoleSkillRequirement {
  roleId: string;
  skillId: string;
  requiredLevel: ProficiencyLevelCode;
  provenance: DataProvenance;
}

export interface LateralBridge {
  fromRoleId: string;
  toRoleId: string;
  movementType: 'VERTICAL' | 'LATERAL' | 'DIAGONAL';
  skillOverlapPct: number;
  gapCount: number;
  bridgeRequirements: string[];
}

export interface UserPersona {
  id: string;
  employeeId: string;
  nameTh: string;
  nameEn: string;
  roleId: string;
  departmentTh: string;
  userType: 'EMPLOYEE' | 'MANAGER' | 'HR_ADMIN' | 'EXECUTIVE' | 'SYSTEM_ADMIN';
  avatarUrl?: string;
}

export interface SkillAssessment {
  skillId: string;
  currentLevel: ProficiencyLevelCode | 0; // 0 = Not assessed
  status: 'MEETS' | 'GAP' | 'NOT_ASSESSED' | 'PENDING_REVIEW';
  targetLevel: ProficiencyLevelCode;
  assessedBy?: 'SELF' | 'MANAGER' | 'HR';
  assessedDate?: string;
}

export interface IdpTask {
  id: string;
  skillId: string;
  pillar: '70_EXPERIENCE' | '20_EXPOSURE' | '10_EDUCATION';
  pillarLabelTh: string;
  title: string;
  description: string;
  expectedOutcome: string;
  durationMonths: number;
  status: 'DRAFT' | 'IN_PROGRESS' | 'SUBMITTED_FOR_REVIEW' | 'COMPLETED';
  dueDate: string;
  mentorOrCoach?: string;
}

export interface CareerPathSimulationResult {
  currentRole: Role;
  targetRole: Role;
  totalSkillsEvaluated: number;
  meetingSkillsCount: number;
  gapSkillsCount: number;
  unassessedCount: number;
  readinessPercentage: number;
  radarScores: {
    category: string;
    currentAverage: number;
    targetAverage: number;
  }[];
  criticalGaps: {
    skill: AtomicSkill;
    currentLevel: number;
    targetLevel: number;
    delta: number;
  }[];
  recommendedIdpTasks: IdpTask[];
}
