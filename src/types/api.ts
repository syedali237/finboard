// Generic API response for any JSON API
export interface ApiResponse<T = unknown> {
  data: T | null;
  error?: string;
  success: boolean;
  message?: string;
}

// Field information for dynamic mapping (used in components)
export interface FieldInfo {
  path: string;
  type: string;
  value: unknown;
  selected?: boolean;
}

export interface ApiTestResult {
  success: boolean;
  message: string;
  fields: Array<{
    path: string;
    type: string;
    value: unknown;
  }>;
  rawData?: unknown;
}

export interface AddWidgetModalProps {
  isOpen: boolean;
  onClose: () => void;
}