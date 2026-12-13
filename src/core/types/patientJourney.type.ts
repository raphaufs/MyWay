export type JourneyStage =
  | "evaluation"
  | "surgery"
  | "return"
  | "abandoned";

export type JourneyBadgeStage = JourneyStage | "completed";

export type JourneyStepStatus = "completed" | "current" | "pending" | "abandoned";

export type JourneyStep = {
  id: string;
  definitionId?: string;
  executionId?: string;
  stage: JourneyStage;
  title: string;
  description: string;
  status: JourneyStepStatus;
  date?: string;
  notes?: string;
  attachments?: ImageSourcePropType[];
};

export type PatientJourney = {
  patientId: string;
  currentStage: JourneyStage;
  steps: JourneyStep[];
  completedAt?: string;
};
import type { ImageSourcePropType } from "react-native";
