import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";

import { colors } from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";

import { useState } from "react";

import { register } from "@/services/authService";

import { router } from "expo-router";

export default function Register() {

  const [name, setName] = useState("");
  const [career, setCareer] = useState("");
  const [image, setImage] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {

    if (!email || !password || !name || !career) {
      Alert.alert("Error", "Completa todos los campos");
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        "Error",
        "La contraseña debe tener al menos 6 caracteres"
      );
      return;
    }

    setLoading(true);

    try {

      const newUser =
        await register(
          name,
          career,
          image,
          email,
          password,
          age ? parseInt(age) : undefined
        );

      if (newUser) {
        router.replace("/(tabs)/swipe");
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
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          padding: 25,
        }}
      >
        <Text
          style={{
            fontSize: 38,
            fontWeight: "bold",
            color: colors.primaryBlue,
            marginBottom: 10,
          }}
        >
          Crear cuenta
        </Text>

        <Text
          style={{
            fontSize: 18,
            color: colors.gray,
            marginBottom: 40,
          }}
        >
          Regístrate con tu correo institucional
        </Text>

        {/* NOMBRE */}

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
            name="person-outline"
            size={22}
            color={colors.gray}
          />

          <TextInput
            placeholder="Nombre completo"
            value={name}
            onChangeText={setName}
            style={{
              flex: 1,
              padding: 15,
              fontSize: 16,
            }}
          />
        </View>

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

        {/* CARRERA */}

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
            name="school-outline"
            size={22}
            color={colors.gray}
          />

          <TextInput
            placeholder="Carrera"
            value={career}
            onChangeText={setCareer}
            style={{
              flex: 1,
              padding: 15,
              fontSize: 16,
            }}
          />
        </View>

        {/* EDAD */}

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
            name="calendar-outline"
            size={22}
            color={colors.gray}
          />

          <TextInput
            placeholder="Edad (opcional)"
            value={age}
            onChangeText={setAge}
            keyboardType="number-pad"
            style={{
              flex: 1,
              padding: 15,
              fontSize: 16,
            }}
          />
        </View>

        {/* IMAGEN */}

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
            name="image-outline"
            size={22}
            color={colors.gray}
          />

          <TextInput
            placeholder="URL de foto"
            value={image}
            onChangeText={setImage}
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

        {/* BOTÓN */}

        <Pressable
          onPress={handleRegister}
          disabled={loading}
          style={{
            backgroundColor: colors.primaryBlue,
            opacity: loading ? 0.7 : 1,
            padding: 18,
            borderRadius: 15,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              color: colors.white,
              fontWeight: "bold",
              fontSize: 18,
            }}
          >
            {loading
              ? "Registrando..."
              : "Registrarse"}
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
