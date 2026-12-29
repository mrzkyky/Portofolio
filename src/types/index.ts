export interface NavItem {
  title: string;
  href: string;
  badge?: string;
  isExternal?: boolean;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
  handle: string;
  isAvailable: boolean;
}

export interface ProfileData {
  fullName: string;
  brand: string;
  brandSub: string;
  nickname: string;
  role: string;
  greeting: string;
  tagline: string;
  shortBio: string;
  status: {
    state: "available" | "exploring" | "working";
    text: string;
    location: string;
  };
  metrics: {
    label: string;
    value: string;
    description: string;
  }[];
}

export interface ProjectSummary {
  id: string;
  slug: string;
  name: string;
  category: string;
  status: "In Development" | "Ongoing Development" | "Prototype / Learning" | "Planning / Development";
  tagline: string;
  description: string;
  technologies: string[];
  featured?: boolean;
  coverImage?: string;
  highlights?: string[];
  plannedScope?: string[];
  stats?: {
    label: string;
    value: string;
  }[];
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  status: "In Development" | "Ongoing Development" | "Prototype / Learning" | "Planning / Development";
  deploymentStatus: "Private Internal Lab" | "Local Testbed" | "Under Active Development" | "Architectural Design";
  timeline: string;
  role: string;
  overview: string;
  problem: {
    statement: string;
    background: string;
    impact: string[];
  };
  requirements: {
    functional: string[];
    technical: string[];
    constraints: string[];
  };
  architecture: {
    description: string;
    diagramType: "ftth-gis" | "mikrotik-hotspot" | "homelab-telemetry" | "mobile-scanner" | "warehouse-rbac" | "storage-nas" | "enterprise-asset-hierarchy";
    layers: {
      name: string;
      description: string;
      technologies: string[];
    }[];
  };
  technicalDecisions: {
    topic: string;
    decision: string;
    rationale: string;
    alternativesConsidered: string;
  }[];
  implementation: {
    summary: string;
    keyComponents: {
      name: string;
      description: string;
    }[];
  };
  codeSnippets: {
    title: string;
    language: string;
    code: string;
    explanation: string;
  }[];
  troubleshooting: {
    challenge: string;
    investigation: string;
    rootCause: string;
    solution: string;
    validation: string;
  }[];
  results: {
    verifiedOutcomes: string[];
    currentLimitations: string[];
  };
  lessonsLearned: string[];
  futureRoadmap: string[];
  technologies: string[];
  relatedSlugs: string[];
  screenshots?: {
    caption: string;
    imagePath: string;
    description?: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  position: string;
  company: string;
  companyPlaceholder?: boolean;
  industry: string;
  location: string;
  period: string;
  employmentType: string;
  status: "completed" | "current";
  responsibilities: string[];
  technologies: string[];
  verified: boolean;
}

export interface SkillItem {
  name: string;
  description: string;
  tags?: string[];
}

export interface SkillCategory {
  id: string;
  name: string;
  tagline: string;
  icon: string;
  skills: SkillItem[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate?: string;
  expirationDate?: string;
  credentialId?: string;
  verificationUrl?: string;
  certificateImage?: string;
  description: string;
  status: "verified" | "in_preparation" | "planned";
}
