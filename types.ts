
export interface RestorationStrategy {
  focusMode: 'FACE_PRIORITY' | 'BACKGROUND_PRIORITY' | 'BALANCED';
  applyMasking: boolean;
  actionPlan: string[];
}

export interface ImageAnalysis {
  morphology: {
    faceShape: string;
    eyeCharacteristics: string;
    noseStructure: string;
    mouthShape: string;
    skinTexture: string;
  };
  damageAssessment: {
    cracks: boolean;
    scratches: boolean;
    noise: boolean;
    blur: boolean;
    details: string;
  };
  environmentalAssessment: {
    backgroundCondition: string;
    lightingCoherence: string;
    nonFacialElements: string;
  };
  strategy: RestorationStrategy;
}

export interface RestorationResult {
  originalUrl: string;
  restoredUrl: string;
  analysis: ImageAnalysis;
}

export enum AppState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  RESTORING = 'RESTORING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}
