import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";

import { colors } from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";

import { useState } from "react";

import { login } from "@/services/authService";

import { router } from "expo-router";

export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {

    if (!email || !password) {
      Alert.alert("Error", "Completa todos los campos");
      return;
    }

    setLoading(true);

    try {

      const user = await login(
        email,
        password
      );

      if (user) {
        router.replace("/(tabs)/swipe");
      } else {
        Alert.alert(
          "Error",
          "Email o contraseña incorrectos"
        );
      }

    } catch (error: any) {

      console.log(error);

      Alert.alert(
        "Error",
        error.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{
        flex: 1,
        backgroundColor: colors.white,
      }}
    >
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          padding: 25,
        }}
      >
        <Text
          style={{
            fontSize: 40,
            fontWeight: "bold",
            color: colors.primaryBlue,
            marginBottom: 10,
          }}
        >
          UMentor
        </Text>

        <Text
          style={{
            fontSize: 18,
            color: colors.gray,
            marginBottom: 40,
          }}
        >
          Inicia sesión para continuar
        </Text>

        {/* EMAIL */}

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: colors.lightGray,
            borderRadius: 15,
            paddingHorizontal: 15,
            marginBottom: 20,
          }}
        >
          <Ionicons
            name="mail-outline"
            size={22}
            color={colors.gray}
          />

          <TextInput
            placeholder="Correo institucional"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            style={{
              flex: 1,
              padding: 15,
              fontSize: 16,
            }}
          />
        </View>

        {/* PASSWORD */}

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: colors.lightGray,
            borderRadius: 15,
            paddingHorizontal: 15,
            marginBottom: 30,
          }}
        >
          <Ionicons
            name="lock-closed-outline"
            size={22}
            color={colors.gray}
          />

          <TextInput
            placeholder="Contraseña"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            style={{
              flex: 1,
              padding: 15,
              fontSize: 16,
            }}
          />
        </View>

        {/* BUTTON */}

        <Pressable
          onPress={handleLogin}
          style={{
            backgroundColor: colors.primaryYellow,
            padding: 18,
            borderRadius: 15,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              color: colors.primaryBlue,
              fontWeight: "bold",
              fontSize: 18,
            }}
          >
            Ingresar
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}
