import { useAuth } from "@/context/AuthContext";
import { router } from "expo-router";
import { useEffect } from "react";
import { Pressable, Text, View } from "react-native";

import { colors } from "@/constants/colors";

export default function Home() {
  const { user, loading } = useAuth();

useEffect(() => {

  if (!loading && user) {

    router.replace("/(tabs)/swipe");
  }

}, [user, loading]);
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.white,
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 40,
          fontWeight: "bold",
          color: colors.primaryBlue,
        }}
      >
        UMentor
     </Text>

      <Text
        style={{
          fontSize: 18,
          color: colors.gray,
          marginTop: 10,
          textAlign: "center",
        }}
      >
        Conecta estudiantes Uniminuto
      </Text>

      {/* LOGIN */}

      <Pressable
        onPress={() => router.navigate("/login")}
        style={{
          marginTop: 30,
          backgroundColor: colors.primaryYellow,
          width: "85%",
          padding: 18,
          borderRadius: 15,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: colors.primaryBlue,
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          Iniciar sesión
        </Text>
      </Pressable>

      {/* REGISTER */}

      <Pressable
        onPress={() => router.navigate("/register")}
        style={{
          marginTop: 15,
          backgroundColor: colors.primaryBlue,
          width: "85%",
          padding: 18,
          borderRadius: 15,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: colors.white,
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          Registrarse
        </Text>
      </Pressable>
    </View>
  );
}