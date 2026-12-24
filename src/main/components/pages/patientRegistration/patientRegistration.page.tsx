import { useEffect, useState } from "react";
import {
  Alert,
  Pressable,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import type {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from "@react-navigation/native-stack";

import { Theme } from "@/common";
import { useRemoteData } from "@/core/context/remoteData.context";
import { isValidEmail } from "@/core/utils/email";
import {
  createPatient,
  updatePatient,
} from "@/core/repositories/patient.repository";
import { RegistrationField } from "@/main/components/molecules";
import { RegistrationSelectModal } from "@/main/components/organisms";
import { FormPage } from "@/main/components/templates";
import type { AppStackParamList } from "@/main/routes/types";
import { styles } from "./patientRegistration.styles";

type PatientRegistrationNavigation = NativeStackNavigationProp<
  AppStackParamList,
  "CadastroPaciente"
>;

type PatientRegistrationRoute = NativeStackScreenProps<
  AppStackParamList,
  "CadastroPaciente"
>["route"];

type SelectTarget = "state" | "city" | "treatment";

const STATE_OPTIONS = ["Sergipe", "Bahia", "Alagoas"];
const CITY_OPTIONS: Record<string, string[]> = {
  Sergipe: ["Aracaju", "Itabaiana", "Lagarto"],
  Bahia: ["Salvador", "Feira de Santana", "Vitória da Conquista"],
  Alagoas: ["Maceió", "Arapiraca", "Palmeira dos Índios"],
};
const onlyDigits = (value: string, limit: number) =>
  value.replace(/\D/g, "").slice(0, limit);

const formatCpf = (value: string) =>
  onlyDigits(value, 11)
    .replace(/^(\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1-$2");

const formatPhone = (value: string) =>
  onlyDigits(value, 11)
    .replace(/^(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2");

const formatZipCode = (value: string) =>
  onlyDigits(value, 8).replace(/^(\d{5})(\d)/, "$1-$2");

const formatDate = (value: string) =>
  onlyDigits(value, 8)
    .replace(/^(\d{2})(\d)/, "$1/$2")
    .replace(/^(\d{2})\/(\d{2})(\d)/, "$1/$2/$3");

const formatDateForInput = (value?: string) => {
  if (!value) return "";

  const [year, month, day] = value.split("-");
  if (!year || !month || !day) return "";

  return `${day}/${month}/${year}`;
};

export default function PatientRegistration() {
  const navigation = useNavigation<PatientRegistrationNavigation>();
  const route = useRoute<PatientRegistrationRoute>();
  const { journeyDocuments, patients, reload } = useRemoteData();
  const isEditMode = route.params?.mode === "edit" && !!route.params?.patientId;
  const patientId = route.params?.patientId;
  const [name, setName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [cpf, setCpf] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [emailNotificationsOptIn, setEmailNotificationsOptIn] = useState(false);
  const [address, setAddress] = useState("");
  const [addressNumber, setAddressNumber] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [treatment, setTreatment] = useState("");
  const [activeSelect, setActiveSelect] = useState<SelectTarget | null>(null);
  const [saving, setSaving] = useState(false);
  const treatmentOptions = journeyDocuments
    .filter(({ ativo }) => ativo)
    .map(({ nome }) => nome);

  useEffect(() => {
    if (!isEditMode || !patientId) {
      return;
    }

    const patient = patients.find(({ id }) => id === patientId);
    if (!patient) {
      Alert.alert("Paciente não encontrado", "Não foi possível carregar os dados para edição.", [
        { text: "Voltar", onPress: () => navigation.goBack() },
      ]);
      return;
    }

    const patientJourney = journeyDocuments.find(({ id }) => id === patient.journeyId);

    setName(patient.name ?? "");
    setBirthDate(formatDateForInput(patient.birthDate));
    setCpf(formatCpf(patient.cpf ?? ""));
    setPhone(formatPhone(patient.phone ?? ""));
    setEmail(patient.email ?? "");
    setEmailNotificationsOptIn(patient.emailNotificationsOptIn ?? false);
    setAddress(patient.address ?? "");
    setAddressNumber(patient.addressNumber ?? "");
    setZipCode(formatZipCode(patient.zipCode ?? ""));
    setState(patient.state ?? "");
    setCity(patient.city ?? "");
    setTreatment(patientJourney?.nome ?? "");
  }, [isEditMode, journeyDocuments, navigation, patientId, patients]);

  const selectOptions = activeSelect
    ? activeSelect === "state"
      ? STATE_OPTIONS
      : activeSelect === "city"
        ? state
          ? CITY_OPTIONS[state] ?? []
          : []
        : treatmentOptions
    : [];

  const selectTitle =
    activeSelect === "state"
      ? "Selecione o estado"
      : activeSelect === "city"
        ? "Selecione a cidade"
        : "Selecione o plano de tratamento";

  const selectValue = (value: string) => {
    if (activeSelect === "state") {
      setState(value);
      setCity("");
    } else if (activeSelect === "city") {
      setCity(value);
    } else if (activeSelect === "treatment") {
      setTreatment(value);
    }

    setActiveSelect(null);
  };

  const savePatient = async () => {
    const trimmedEmail = email.trim();
    if (emailNotificationsOptIn && !trimmedEmail) {
      Alert.alert(
        "E-mail obrigatório",
        "Informe um e-mail para receber confirmações e lembretes.",
      );
      return;
    }

    if (trimmedEmail && !isValidEmail(trimmedEmail)) {
      Alert.alert("E-mail inválido", "Informe um endereço de e-mail válido.");
      return;
    }

    if (
      !name.trim() ||
      onlyDigits(birthDate, 8).length !== 8 ||
      onlyDigits(cpf, 11).length !== 11 ||
      onlyDigits(phone, 11).length !== 11 ||
      !address.trim() ||
      !addressNumber.trim() ||
      onlyDigits(zipCode, 8).length !== 8 ||
      !state ||
      !city ||
      !treatment
    ) {
      Alert.alert(
        "Campos incompletos",
        "Preencha corretamente todos os campos obrigatórios.",
      );
      return;
    }

    const journey = journeyDocuments.find(({ nome }) => nome === treatment);
    if (!journey) {
      Alert.alert("Jornada inválida", "Selecione novamente o plano de tratamento.");
      return;
    }

    const [day, month, year] = birthDate.split("/");
    const payload = {
      nome: name.trim(),
      dataNascimento: `${year}-${month}-${day}T12:00:00-03:00`,
      cpf: onlyDigits(cpf, 11),
      telefone: onlyDigits(phone, 11),
      email: trimmedEmail || undefined,
      emailNotificationsOptIn,
      endereco: address.trim(),
      numero: addressNumber.trim(),
      cep: onlyDigits(zipCode, 8),
      estado: state,
      cidade: city,
      jornadaID: journey.id,
    };

    setSaving(true);
    try {
      if (isEditMode && patientId) {
        await updatePatient(patientId, payload);
        await reload();
        Alert.alert("Paciente atualizado", "Edição salva com sucesso.", [
          { text: "OK", onPress: () => navigation.goBack() },
        ]);
        return;
      }

      const patient = await createPatient(payload);
      await reload();
      Alert.alert("Paciente cadastrado", "Cadastro realizado com sucesso.", [
        {
          text: "Ver paciente",
          onPress: () => navigation.replace("Paciente", { patientId: patient.id }),
        },
      ]);
    } catch (caught) {
      Alert.alert(
        isEditMode ? "Não foi possível atualizar" : "Não foi possível cadastrar",
        caught instanceof Error ? caught.message : "Tente novamente.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <FormPage
      contentContainerStyle={styles.content}
      onBack={() => navigation.goBack()}
      onMore={() => undefined}
      title={isEditMode ? "Editar Paciente" : "Cadastro de Paciente"}
    >
        <Text style={styles.description}>
          {isEditMode
            ? "Atualize os dados do paciente e salve as alterações no sistema."
            : "Preencha os dados do paciente para realizar o cadastro no sistema."}
        </Text>

        <Text style={styles.sectionTitle}>Informações Pessoais</Text>
        <View style={styles.row}>
          <RegistrationField
            autoCapitalize="words"
            label="Nome Completo*"
            onChangeText={setName}
            placeholder="Digite o nome completo"
            value={name}
          />
          <RegistrationField
            icon="calendar-outline"
            keyboardType="number-pad"
            label="Data de nascimento*"
            onChangeText={(value) => setBirthDate(formatDate(value))}
            placeholder="dd/mm/aaaa"
            value={birthDate}
          />
        </View>

        <RegistrationField
          keyboardType="number-pad"
          label="CPF*"
          onChangeText={(value) => setCpf(formatCpf(value))}
          placeholder="000.000.000-00"
          value={cpf}
        />

        <View style={styles.row}>
          <RegistrationField
            keyboardType="phone-pad"
            label="Telefone*"
            onChangeText={(value) => setPhone(formatPhone(value))}
            placeholder="(00) 00000-0000"
            value={phone}
          />
          <RegistrationField
            autoCapitalize="none"
            keyboardType="email-address"
            label={emailNotificationsOptIn ? "E-mail*" : "E-mail"}
            onChangeText={setEmail}
            placeholder="exemplo@gmail.com"
            value={email}
          />
        </View>

        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked: emailNotificationsOptIn }}
          onPress={() => setEmailNotificationsOptIn((current) => !current)}
          style={styles.emailConsent}
        >
          <Ionicons
            color={emailNotificationsOptIn ? Theme.primary : Theme.lightText}
            name={emailNotificationsOptIn ? "checkbox" : "square-outline"}
            size={22}
          />
          <Text style={styles.emailConsentText}>
            Receber confirmações e lembretes de consultas por e-mail
          </Text>
        </Pressable>

        <Text style={styles.sectionTitle}>Endereço</Text>
        <RegistrationField
          autoCapitalize="words"
          label="Endereço*"
          onChangeText={setAddress}
          placeholder="Digite o endereço"
          value={address}
        />

        <View style={styles.row}>
          <RegistrationField
            keyboardType="number-pad"
            label="Número*"
            onChangeText={setAddressNumber}
            placeholder="123"
            value={addressNumber}
          />
          <RegistrationField
            keyboardType="number-pad"
            label="CEP*"
            onChangeText={(value) => setZipCode(formatZipCode(value))}
            placeholder="00000-000"
            value={zipCode}
          />
        </View>

        <View style={styles.row}>
          <RegistrationField
            icon="chevron-down"
            label="Estado*"
            onPress={() => setActiveSelect("state")}
            placeholder="Selecione"
            value={state}
          />
          <RegistrationField
            icon="chevron-down"
            label="Cidade*"
            onPress={() => {
              if (!state) {
                Alert.alert(
                  "Selecione o estado",
                  "Escolha primeiro o estado do paciente.",
                );
                return;
              }

              setActiveSelect("city");
            }}
            placeholder={state ? "Selecione" : "Escolha o estado"}
            value={city}
          />
        </View>

        <Text style={styles.sectionTitle}>Informações Adicionais</Text>
        <RegistrationField
          icon="chevron-down"
          label="Plano de Tratamento Inicial*"
          onPress={() => setActiveSelect("treatment")}
          placeholder="Selecione o plano de tratamento"
          value={treatment}
        />

        <Pressable disabled={saving} onPress={() => void savePatient()} style={styles.saveButton}>
          <Ionicons name="save-outline" size={29} color={Theme.textSecondary} />
          <Text style={styles.saveButtonText}>
            {saving
              ? isEditMode
                ? "Salvando edição..."
                : "Salvando..."
              : isEditMode
                ? "Salvar Edição"
                : "Salvar Paciente"}
          </Text>
        </Pressable>
      <RegistrationSelectModal
        onClose={() => setActiveSelect(null)}
        onSelect={selectValue}
        options={selectOptions}
        title={selectTitle}
        visible={activeSelect !== null}
      />
    </FormPage>
  );
}
