export interface Program {
  id: number;
  platform: string;
  handle: string;
  title: string;
  kind: string;
  visibility: string;
  lifecycle: string;
  sourceStatus?: string;
  firstSeenAt: string;
  lastSeenAt: string;
  lastChangedAt?: string;
  rewardMin?: number;
  rewardMax?: number;
  currency?: string;
  canonicalUrl?: string;
  targetCount?: number;
}

export interface Target {
  id: number;
  programId: number;
  identity: string;
  targetType: string;
  inScope: boolean;
  eligibility?: string;
  normalizedIdentity?: string;
  firstSeenAt: string;
  lastSeenAt: string;
  isActive: boolean;
}

export interface ProgramEvent {
  id: number;
  programId: number;
  eventType: string;
  payload: Record<string, unknown>;
  createdAt: string;
}

export interface Platform {
  code: string;
  name: string;
  programCount: number;
}

export interface Update {
  id: number;
  type: "program" | "target";
  eventType: string;
  programTitle?: string;
  programPlatform?: string;
  programHandle?: string;
  targetIdentity?: string;
  payload: Record<string, unknown>;
  createdAt: string;
}

export interface ApiResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    perPage: number;
    totalPages: number;
  };
}

export interface Filters {
  platform?: string;
  kind?: string;
  visibility?: string;
  lifecycle?: string;
  rewardMin?: number;
  targetType?: string;
  updatedSince?: string;
  q?: string;
  sort?: string;
  page?: number;
  perPage?: number;
}
