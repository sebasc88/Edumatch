import {
    Alert,
    Image,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";

import {
    useEffect,
    useState,
} from "react";

import { router } from "expo-router";

import { colors } from "@/constants/colors";

import { Ionicons } from "@expo/vector-icons";

import {
    getCurrentUser,
    LocalUser,
    logout,
    updateUser,
} from "@/services/authService";

export default function Profile() {

  const [userData, setUserData] =
    useState<LocalUser | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [isEditing, setIsEditing] =
    useState(false);

  const [editData, setEditData] =
    useState<Partial<LocalUser>>({});

  const [saving, setSaving] =
    useState(false);

  useEffect(() => {

    fetchUser();

  }, []);

  const fetchUser = async () => {

    try {

      const currentUser =
        await getCurrentUser();

      if (currentUser) {
        setUserData(currentUser);
        setEditData(currentUser);
      }

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  const handleLogout = async () => {

    try {

      await logout();

      router.replace("/login");

    } catch (error) {

      Alert.alert(
        "Error",
        "No se pudo cerrar sesión"
      );
    }
  };

  const handleSaveProfile = async () => {
    if (!userData?.id) return;

    if (!editData.name || editData.name.trim().length < 3) {
      Alert.alert("Error", "El nombre debe tener al menos 3 caracteres");
      return;
    }

    if (!editData.career || editData.career.trim().length < 3) {
      Alert.alert("Error", "La carrera debe tener al menos 3 caracteres");
      return;
    }

    setSaving(true);
    try {
      const updated = await updateUser(userData.id, {
        name: editData.name,
        career: editData.career,
        age: editData.age,
        image: editData.image,
      });

      if (updated) {
        setUserData(updated);
        setIsEditing(false);
        Alert.alert(
          "Éxito",
          "Perfil actualizado correctamente"
        );
      }
    } catch (error: any) {
      console.log(error);
      Alert.alert(
        "Error",
        error.message || "No se pudo actualizar el perfil"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setEditData(userData || {});
    setIsEditing(false);
  };

  if (loading) {

    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: colors.white,
        }}
      >
        <Text
          style={{
            fontSize: 18,
            color: colors.primaryBlue,
          }}
        >
          Cargando perfil...
        </Text>
      </View>
    );
  }

  if (isEditing) {
    return (
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          backgroundColor: colors.white,
          padding: 20,
        }}
      >
        <View
          style={{
            paddingHorizontal: 20,
            paddingVertical: 15,
            backgroundColor: colors.primaryBlue,
            marginHorizontal: -20,
            marginTop: -20,
            marginBottom: 20,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Pressable
            onPress={handleCancel}
          >
            <Ionicons
              name="chevron-back"
              size={28}
              color={colors.white}
            />
          </Pressable>
          <Text
            style={{
              fontSize: 20,
              fontWeight: "bold",
              color: colors.white,
              marginLeft: 15,
              flex: 1,
            }}
          >
            Editar Perfil
          </Text>
        </View>

        <Image
          source={{
            uri:
              editData?.image ||
              "https://cdn-icons-png.flaticon.com/512/149/149071.png",
          }}
          style={{
            width: 120,
            height: 120,
            borderRadius: 60,
            alignSelf: "center",
            marginBottom: 25,
          }}
        />

        <Text
          style={{
            fontSize: 14,
            fontWeight: "bold",
            color: colors.primaryBlue,
            marginBottom: 8,
          }}
        >
          Nombre
        </Text>
        <TextInput
          value={editData.name || ""}
          onChangeText={(text) =>
            setEditData({ ...editData, name: text })
          }
          style={{
            backgroundColor: colors.lightGray,
            borderRadius: 10,
            paddingHorizontal: 15,
            paddingVertical: 12,
            fontSize: 16,
            marginBottom: 15,
          }}
          placeholder="Tu nombre"
        />

        <Text
          style={{
            fontSize: 14,
            fontWeight: "bold",
            color: colors.primaryBlue,
            marginBottom: 8,
          }}
        >
          Carrera
        </Text>
        <TextInput
          value={editData.career || ""}
          onChangeText={(text) =>
            setEditData({ ...editData, career: text })
          }
          style={{
            backgroundColor: colors.lightGray,
            borderRadius: 10,
            paddingHorizontal: 15,
            paddingVertical: 12,
            fontSize: 16,
            marginBottom: 15,
          }}
          placeholder="Tu carrera"
        />

        <Text
          style={{
            fontSize: 14,
            fontWeight: "bold",
            color: colors.primaryBlue,
            marginBottom: 8,
          }}
        >
          Edad
        </Text>
        <TextInput
          value={editData.age?.toString() || ""}
          onChangeText={(text) =>
            setEditData({
              ...editData,
              age: text ? parseInt(text) : undefined,
            })
          }
          style={{
            backgroundColor: colors.lightGray,
            borderRadius: 10,
            paddingHorizontal: 15,
            paddingVertical: 12,
            fontSize: 16,
            marginBottom: 15,
          }}
          placeholder="Tu edad"
          keyboardType="numeric"
        />

        <Text
          style={{
            fontSize: 14,
            fontWeight: "bold",
            color: colors.primaryBlue,
            marginBottom: 8,
          }}
        >
          URL de imagen
        </Text>
        <TextInput
          value={editData.image || ""}
          onChangeText={(text) =>
            setEditData({ ...editData, image: text })
          }
          style={{
            backgroundColor: colors.lightGray,
            borderRadius: 10,
            paddingHorizontal: 15,
            paddingVertical: 12,
            fontSize: 14,
            marginBottom: 25,
          }}
          placeholder="Pega el URL de tu imagen"
        />

        <Pressable
          onPress={handleSaveProfile}
          disabled={saving}
          style={{
            backgroundColor:
              colors.primaryBlue,
            padding: 15,
            borderRadius: 15,
            alignItems: "center",
            marginBottom: 10,
          }}
        >
          <Text
            style={{
              color: colors.white,
              fontWeight: "bold",
              fontSize: 16,
            }}
          >
            {saving ? "Guardando..." : "Guardar cambios"}
          </Text>
        </Pressable>

        <Pressable
          onPress={handleCancel}
          disabled={saving}
          style={{
            backgroundColor: colors.lightGray,
            padding: 15,
            borderRadius: 15,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              color: colors.primaryBlue,
              fontWeight: "bold",
              fontSize: 16,
            }}
          >
            Cancelar
          </Text>
        </Pressable>
      </ScrollView>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        backgroundColor: colors.white,
        alignItems: "center",
        justifyContent: "center",
        padding: 25,
      }}
    >

      <Image
        source={{
          uri:
            userData?.image ||
            "https://cdn-icons-png.flaticon.com/512/149/149071.png",
        }}
        style={{
          width: 160,
          height: 160,
          borderRadius: 80,
          marginBottom: 25,
        }}
      />

      <Text
        style={{
          fontSize: 32,
          fontWeight: "bold",
          color: colors.primaryBlue,
        }}
      >
        {userData?.name || "Usuario"}
      </Text>

      <Text
        style={{
          fontSize: 18,
          color: colors.gray,
          marginTop: 10,
        }}
      >
        {userData?.career || "Sin carrera"}
      </Text>

      <Text
        style={{
          fontSize: 16,
          color: colors.gray,
          marginTop: 5,
          marginBottom: 40,
        }}
      >
        {userData?.age && `${userData.age} años`}
      </Text>

      <Pressable
        onPress={() => setIsEditing(true)}
        style={{
          backgroundColor:
            colors.primaryBlue,
          padding: 15,
          borderRadius: 15,
          width: "85%",
          alignItems: "center",
          marginBottom: 15,
          flexDirection: "row",
          justifyContent: "center",
        }}
      >
        <Ionicons
          name="pencil"
          size={20}
          color={colors.white}
          style={{ marginRight: 10 }}
        />
        <Text
          style={{
            color: colors.white,
            fontWeight: "bold",
            fontSize: 16,
          }}
        >
          Editar perfil
        </Text>
      </Pressable>

      <Pressable
        onPress={handleLogout}
        style={{
          backgroundColor: "#ff4444",
          padding: 15,
          borderRadius: 15,
          width: "85%",
          alignItems: "center",
          flexDirection: "row",
          justifyContent: "center",
        }}
      >
        <Ionicons
          name="log-out"
          size={20}
          color={colors.white}
          style={{ marginRight: 10 }}
        />
        <Text
          style={{
            color: colors.white,
            fontWeight: "bold",
            fontSize: 16,
          }}
        >
          Cerrar sesión
        </Text>
      </Pressable>

    </ScrollView>
  );
}