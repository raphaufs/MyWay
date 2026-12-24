/** ISO-8601 date/time returned by the Firebase API. */
export type IsoDateTime = string;

export type PacienteDocument = {
  cep?: string | null;
  cidade?: string | null;
  cpf?: string | null;
  dataAlteracao?: IsoDateTime | null;
  dataNascimento?: IsoDateTime | null;
  dataRegistro?: IsoDateTime | null;
  email?: string | null;
  emailNotificationsOptIn?: boolean | null;
  endereco?: string | null;
  estado?: string | null;
  fotoUrl?: string | null;
  id: string;
  jornadaID?: string | null;
  medicoID?: string | null;
  nome?: string | null;
  numero?: string | null;
  status?: string | null;
  telefone?: string | null;
};

export type UsuarioDocument = {
  ativo: boolean;
  dataAlteracao?: IsoDateTime | null;
  dataNascimento: IsoDateTime;
  dataRegistro: IsoDateTime;
  email: string;
  fotoUrl?: string | null;
  funcao: string;
  id: string;
  nome: string;
  telefone: string;
};

export type JornadaDocument = {
  ativo: boolean;
  dataAlteracao?: IsoDateTime | null;
  dataRegistro: IsoDateTime;
  descricao: string;
  especialidade: string;
  id: string;
  nome: string;
};

export type AgendamentoDocument = {
  dataAlteracao?: IsoDateTime | null;
  dataHora?: IsoDateTime | null;
  dataRegistro?: IsoDateTime | null;
  id: string;
  observacoes?: string | null;
  pacienteID?: string | null;
  profissionalID?: string | null;
  status?: string | null;
  tipo?: string | null;
};

export type EtapaPacienteDocument = {
  anexos?: Array<{
    nome: string;
    tipo: string;
    url: string;
  }>;
  dataAlteracao?: IsoDateTime;
  dataFim: IsoDateTime | null;
  dataInicio: IsoDateTime | null;
  dataRegistro?: IsoDateTime;
  etapaJornadaID: string;
  fotoUrl?: string | null;
  id: string;
  observacoes: string;
  pacienteID: string;
  status: string;
};

export type EtapaJornadaDocument = {
  ativo: boolean;
  dataAlteracao?: IsoDateTime;
  dataRegistro: IsoDateTime;
  descricao: string;
  id: string;
  jornadaID: string;
  ordem: number;
  titulo: string;
};

export type EtapaPacienteConsolidadaDocument = {
  anexos?: Array<{ nome?: string | null; tipo?: string | null; url: string }>;
  ativo: boolean;
  dataFim: IsoDateTime | null;
  dataInicio: IsoDateTime | null;
  descricao?: string | null;
  etapaJornadaID: string;
  etapaPacienteID: string | null;
  fotoUrl: string | null;
  observacoes: string | null;
  ordem: number;
  status?: string | null;
  titulo?: string | null;
};

export type JornadaPacienteDocument = {
  etapas: EtapaPacienteConsolidadaDocument[];
  jornadaID: string;
  pacienteID: string;
  total: number;
};
