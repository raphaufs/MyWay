import type { ImageSourcePropType } from "react-native";

export type Patient = {
  id: string;
  name: string;
  cpf: string;
  phone: string;
  email?: string;
  emailNotificationsOptIn?: boolean;
  birthDate?: string;
  address?: string;
  addressNumber?: string;
  zipCode?: string;
  state?: string;
  city?: string;
  avatar?: ImageSourcePropType;
  journeyId?: string;
  status?: string;
  registeredAt?: string;
  updatedAt?: string;
};
