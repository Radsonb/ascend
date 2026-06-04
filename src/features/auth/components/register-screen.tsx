import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StatusBar, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AuthBackground } from "./auth-background";
import { router } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { AuthHeader } from "./auth-header";
import { RegisterForm } from "./registerForm";

const BG = '#0A0A0A';

export function RegisterScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: BG }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top', 'left', 'right']}>
        <StatusBar barStyle='light-content' />
        <AuthBackground />

        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <ScrollView
            style={{ flex: 1, backgroundColor: 'transparent' }}
            contentContainerStyle={{
              paddingHorizontal: 24,
              paddingTop: 16,
              paddingBottom: 40
            }}
            keyboardShouldPersistTaps='handled'
            showsHorizontalScrollIndicator={false}
          >
            <View className="mb-6 flex-row items-center">
              <Pressable
                onPress={() => router.back()}
                hitSlop={12}
                className="h-10 w-10 items-center justify-center rounded-full border border-brand-border"
              >
                <Feather name='arrow-left' size={20} color='$F5E6DC' />
              </Pressable>

              <Text className="flex-1 text-center text-base font-semibold text-brand-text">
                Cadastro
              </Text>

              <View className="h-10 w-10" />
            </View>

            <View className="mb-8 items-center">
              <AuthHeader />

              <Text className="mb-2 text-center text-2xl font-bold text-brand-text">
                Entre na Forja
              </Text>

              <Text className="text-center text-sm text-brand-muted">
                Complete seu perfil para desbloquear o acompanhamento de 
                performance.
              </Text>
            </View>

            <RegisterForm />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}