export interface ToolCategory {
  categoryName: string;
  description: string;
}

export interface AdoptionFramework {
  departmentSummary: string;
  opportunities: string[];
  toolCategories: ToolCategory[];
  quickWins: string[];
}

export interface GenerationState {
  status: 'idle' | 'loading' | 'success' | 'error';
  data: AdoptionFramework | null;
  errorMessage: string | null;
}
