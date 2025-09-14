
export interface ModalState {
  isOpen: boolean;
  word: string | null;
  definition: string | null;
  sentence: string | null;
  isLoading: boolean;
  error: string | null;
}

export interface WordDefinition {
  definition: string;
  sentence: string;
}
