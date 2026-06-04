import { useState } from "react";
import { parseBirthDate } from "../utils/parseBirthDate";
import { RegisterPayload } from "../types/auth.types";
import { useRegister } from "../hooks/useRegister";
import { Alert, Text, View } from "react-native";
import { FormSection } from "./formSection";
import { TextInput } from "@/components/ui/text-input";
import { Feather } from "@expo/vector-icons";
import { Button } from "@/components/ui/button";

const initialForm: RegisterPayload = {
  email: "",
  password: "",
  profile: {
    name: "",
    phone_number: "",
    birth_date: "",
    weight: 0,
    height: 0,
  },
  address: {
    street: "",
    number: "",
    complement: "",
    neighborhood: "",
    city: "",
    state: "",
    zip_code: "",
  },
};

function validateForm(form: RegisterPayload, birthDateRaw: string): string | null {
  if (!form.profile.name.trim()) return 'Informe o nome completo';
  if (!form.email.trim()) return 'Informe o e-mail';
  if (!form.password.trim()) return 'Informe a senha';
  if (form.password.length < 6) return 'A senha deve ter no mínimo 6 caracteres';
  if (!form.profile.phone_number.trim()) return 'Informe o telefone';

  const birthDate = parseBirthDate(birthDateRaw);
  if (!birthDate) return 'Informe uma data de nascimento válida (dd/mm/aaaa).';

  const weight = Number(form.profile.weight);
  const height = Number(form.profile.height);

  if (!weight || weight <= 0) return 'Infome um peso válido';
  if (!height || height <= 0) return 'Informe uma altura válida';

  if (!form.address.street.trim()) return 'Informe a rua';
  if (!form.address.number.trim()) return 'Informe o número';
  if (!form.address.neighborhood.trim()) return 'Informe o bairro';
  if (!form.address.city.trim()) return 'Informe a cidade';
  if (!form.address.state.trim()) return 'Informe o estado';
  if (!form.address.zip_code.trim()) return 'Informe o CEP';

  return null;
}

export function RegisterForm() {
  const [form, setForm] = useState<RegisterPayload>(initialForm);
  const [birthDateRaw, setBirthDateRaw] = useState<string>('');
  const [weightRaw, setWeightRaw] = useState<string>('');
  const [heightRaw, setHeightRaw] = useState<string>('');

  const { mutate: register, isPending } = useRegister();

  const updateProfile = <K extends keyof RegisterPayload['profile']>(
    key: K,
    value: RegisterPayload['profile'][K]
  ) => {
    setForm((current) => ({
      ...current,
      profile: { ...current.profile, [key]: value }
    }));
  };

  const updateAddress = <K extends keyof RegisterPayload['address']>(
    key: K,
    value: RegisterPayload['address'][K]
  ) => {
    setForm((current) => ({
        ...current,
        address: { ...current.address, [key]: value }
    }));
  };

  const handleSubmit = () => {
    const error = validateForm(form, birthDateRaw);
    if (error) {
      Alert.alert('Campos inválidos', error);
      return;
    }

    const birth_date = parseBirthDate(birthDateRaw);

    register({
      ...form,
      profile: {
        ...form.profile,
        birth_date: birth_date!,
        weight: Number(weightRaw),
        height: Number(heightRaw)
      }
    });
  };

  return (
    <View className="gap-8">
      <FormSection icon="user" title="informações da conta">
        <TextInput
          label="Nome completo"
          leftIcon='user'
          placeholder="Ex: Alex Forge"
          value={form.profile.name}
          onChangeText={(value) => updateProfile('name', value)}
          autoCapitalize="words"
        />

        <TextInput
          label="E-mail"
          leftIcon='mail'
          placeholder="alex@gymforge.com"
          value={form.email}
          onChangeText={(email) => setForm((current) => ({ ...current, email }))}
          keyboardType="email-address"
          autoComplete="email"
        />

        <TextInput
          label="Senha"
          leftIcon='lock'
          placeholder="******"
          value={form.password}
          onChangeText={(password) => setForm((current) => ({ ...current, password }))}
          secureTextEntry
          autoComplete="password"
        />

        <TextInput
          label="Telefone"
          leftIcon='phone'
          placeholder="+55 (61) 90000-0000"
          value={form.profile.phone_number}
          onChangeText={(phone_number) => updateProfile('phone_number', phone_number)}
          keyboardType="phone-pad"
        />
      </FormSection>

      <FormSection icon="bar-chart-2" title="Perfil e métricas">
        <View className="flex-row gap-3">
          <View className="flex-1">
            <TextInput
              label="Peso (kg)"
              placeholder='75'
              value={weightRaw}
              onChangeText={setWeightRaw}
              keyboardType='numeric'
            />  
          </View>

          <View className="flex-1">
            <TextInput
              label="Altura (cm)"
              placeholder="180"
              value={heightRaw}
              onChangeText={setHeightRaw}
              keyboardType="numeric"
            />
          </View>
        </View>

        <TextInput
          label="Data de nascimento"
          placeholder="dd/mm/aaaa"
          value={birthDateRaw}
          onChangeText={setBirthDateRaw}
          keyboardType="numbers-and-punctuation"
          rightAction={<Feather name="calendar" size={18} color="#6B6B6B" />}
        />
      </FormSection>

      <FormSection icon='map-pin' title='Endereço'>
      <View className="flex-row gap-3">
          <View className="flex-[2]">
            <TextInput
              label="Rua"
              placeholder="Rua Exemplo"
              value={form.address.street}
              onChangeText={(value) => updateAddress("street", value)}
              autoCapitalize="words"
            />
          </View>
          <View className="flex-1">
            <TextInput
              label="Número"
              placeholder="123"
              value={form.address.number}
              onChangeText={(value) => updateAddress("number", value)}
            />
          </View>
        </View>

        <TextInput
          label="Complemento"
          placeholder="Apto, bloco, etc."
          value={form.address.complement}
          onChangeText={(value) => updateAddress("complement", value)}
        />

        <TextInput
          label="Bairro"
          placeholder="Centro"
          value={form.address.neighborhood}
          onChangeText={(value) => updateAddress("neighborhood", value)}
          autoCapitalize="words"
        />

        <TextInput
          label="Cidade"
          placeholder="São Paulo"
          value={form.address.city}
          onChangeText={(value) => updateAddress("city", value)}
          autoCapitalize="words"
        />

        <View className="flex-row gap-3">
          <View className="flex-1">
            <TextInput
                label="Estado"
                placeholder="SP"
                value={form.address.state}
                onChangeText={(value) => updateAddress("state", value)}
                autoCapitalize="characters"
                maxLength={2}
              />
          </View>

          <View className="flex-1">
            <TextInput 
              label='CEP'
              placeholder='00000-000'
              value={form.address.zip_code}
              onChangeText={(value) => updateAddress('zip_code', value)}
              keyboardType='numeric'
            />
          </View>
        </View>
      </FormSection>

      <View className="gap-3">
        <Button 
          label='Concluir cadastro'
          loading={isPending}
          onPress={handleSubmit}
          icon={<Feather name='check' size={18} color='#0A0A0A' />}
        />

        <Text className="text-center text-xs leading-5 text-brand-muted">
          Ao clicar em 'Concluir cadastro', você concorda com nossos Termos de 
          Serviço e Política de Privacidade.
        </Text>
      </View>
    </View>
  );
}