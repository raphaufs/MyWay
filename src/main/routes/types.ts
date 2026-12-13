import type { NavigatorScreenParams } from "@react-navigation/native";

export type AppStackParamList = {
  Agenda: undefined;
  Pesquisa: undefined;
  Paciente: {
    patientId: string;
  };
  Dashboard: undefined;
  DadosJornada: undefined;
  DetalhesJornada: {
    patientId: string;
    stepId: string;
  };
  CadastroPaciente:
    | {
        mode?: "create" | "edit";
        patientId?: string;
      }
    | undefined;
};

export type RootStackParamList = {
  Login: undefined;
  App: NavigatorScreenParams<AppStackParamList> | undefined;
};
