export type AgeProfileId =
  | 'exploradores'
  | 'jovenes'
  | 'adultos'
  | 'sabios'
  | 'mayor-asistido';

export type InteractiveType =
  | 'story'
  | 'scam-check'
  | 'prompt-builder'
  | 'sandbox-chat';

export interface AgeUiConfig {
  fontScale: number;
  minTapPx: number;
  highContrastDefault: boolean;
  autoNarrationSuggested: boolean;
  speechRate: number;
  maxChoicesPerStep: number;
}

export interface AgeProfile {
  id: AgeProfileId;
  name: string;
  ageRange: string;
  badge: string;
  tagline: string;
  pedagogyNote: string;
  ui: AgeUiConfig;
}

export interface LessonStepVariant {
  headline: string;
  explanation: string;
  audioScript: string;
  localExample: string;
  companionTip: string;
}

export interface ScamOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface ScamScenario {
  senderLabel: string;
  channel: 'WhatsApp' | 'SMS' | 'Llamada / Audio' | 'Red Social';
  messageText: string;
  question: string;
  options: ScamOption[];
}

export interface PromptChoiceGroup {
  label: string;
  options: { id: string; text: string }[];
}

export interface PromptBuilderConfig {
  needGroup: PromptChoiceGroup;
  topicGroup: PromptChoiceGroup;
  styleGroup: PromptChoiceGroup;
  sampleOutputs: Record<string, string>;
}

export interface SandboxPreset {
  id: string;
  userPrompt: string;
  aiReply: string;
  safetyReminder: string;
}

export interface LessonStep {
  id: string;
  title: string;
  interactiveType: InteractiveType;
  variantsByAge: Record<AgeProfileId, LessonStepVariant>;
  scamScenario?: ScamScenario;
  promptBuilder?: PromptBuilderConfig;
  sandboxPresets?: SandboxPreset[];
}

export interface MultiverseModule {
  id: string;
  universeName: string;
  shortDesc: string;
  colombianContext: string;
  accentLabel: string;
  steps: LessonStep[];
}
