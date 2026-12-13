import type {
  JourneyStage,
  JourneyStep,
  JourneyStepStatus,
  PatientJourney,
} from "@/core/types";

const STANDARD_STAGES: Array<
  Pick<JourneyStep, "stage" | "title" | "description">
> = [
  {
    stage: "evaluation",
    title: "Avaliação",
    description: "Consulta inicial e exames",
  },
  {
    stage: "surgery",
    title: "Cirurgia",
    description: "Procedimento de extração do siso",
  },
  {
    stage: "return",
    title: "Retorno",
    description: "Retirada dos pontos e avaliação",
  },
];

const createSteps = (
  patientId: string,
  currentStage: JourneyStage,
): JourneyStep[] => {
  if (currentStage === "abandoned") {
    return [
      {
        id: `${patientId}-evaluation`,
        ...STANDARD_STAGES[0],
        status: "completed",
      },
      {
        id: `${patientId}-abandoned`,
        stage: "abandoned",
        title: "Abandonou",
        description: "Jornada interrompida pelo paciente",
        status: "abandoned",
      },
    ];
  }

  const currentIndex = STANDARD_STAGES.findIndex(
    ({ stage }) => stage === currentStage,
  );

  return STANDARD_STAGES.map((step, index) => {
    let status: JourneyStepStatus = "pending";

    if (index < currentIndex) {
      status = "completed";
    } else if (index === currentIndex) {
      status = "current";
    }

    return {
      id: `${patientId}-${step.stage}`,
      ...step,
      status,
    };
  });
};

class PatientJourneyService {
  private readonly journeys: PatientJourney[] = [
    {
      patientId: "4",
      currentStage: "evaluation",
      steps: createSteps("4", "evaluation").map((step) =>
        step.stage === "evaluation"
          ? {
              ...step,
              date: "2026-05-20",
              notes:
                "Paciente compareceu para avaliação inicial com queixa de dor leve na região do siso inferior direito.\n\nAo exame clínico, não há sinais de infecção.\n\nSolicitado radiografia panorâmica para avaliação da posição do elemento.\n\nOrientado sobre o procedimento, cuidados e possíveis complicações.",
              attachments: [
                require("../../assets/patients/journey-evaluation-xray.png"),
                require("../../assets/patients/journey-evaluation-xray.png"),
              ],
            }
          : step,
      ),
    },
    {
      patientId: "5",
      currentStage: "surgery",
      steps: createSteps("5", "surgery"),
    },
    {
      patientId: "6",
      currentStage: "return",
      steps: createSteps("6", "return"),
    },
    {
      patientId: "7",
      currentStage: "evaluation",
      steps: createSteps("7", "evaluation"),
    },
    {
      patientId: "8",
      currentStage: "surgery",
      steps: createSteps("8", "surgery"),
    },
    {
      patientId: "9",
      currentStage: "abandoned",
      steps: createSteps("9", "abandoned"),
    },
  ];

  getAll(): PatientJourney[] {
    return [...this.journeys];
  }

  getByPatientId(patientId: string): PatientJourney | undefined {
    return this.journeys.find((journey) => journey.patientId === patientId);
  }

  startJourney(patientId: string): PatientJourney {
    const existingJourney = this.getByPatientId(patientId);

    if (existingJourney) {
      return existingJourney;
    }

    const journey: PatientJourney = {
      patientId,
      currentStage: "evaluation",
      steps: createSteps(patientId, "evaluation"),
    };

    this.journeys.push(journey);
    return journey;
  }

  updateStepNotes(patientId: string, stepId: string, notes: string): boolean {
    const journey = this.getByPatientId(patientId);
    const step = journey?.steps.find((item) => item.id === stepId);

    if (!step) {
      return false;
    }

    step.notes = notes;
    return true;
  }

  advanceToNextStep(patientId: string, stepId: string): boolean {
    const journey = this.getByPatientId(patientId);

    if (!journey) {
      return false;
    }

    const currentIndex = journey.steps.findIndex((step) => step.id === stepId);
    const nextStep = journey.steps[currentIndex + 1];

    if (currentIndex < 0 || !nextStep) {
      return false;
    }

    journey.steps[currentIndex].status = "completed";
    nextStep.status = "current";
    journey.currentStage = nextStep.stage;
    return true;
  }

  completeJourney(patientId: string, stepId: string): boolean {
    const journey = this.getByPatientId(patientId);

    if (!journey) {
      return false;
    }

    const stepIndex = journey.steps.findIndex((step) => step.id === stepId);
    const step = journey.steps[stepIndex];
    const isLastStep = stepIndex === journey.steps.length - 1;

    if (!step || !isLastStep || step.status !== "current") {
      return false;
    }

    step.status = "completed";
    journey.completedAt = new Date().toISOString();
    return true;
  }
}

export default new PatientJourneyService();
