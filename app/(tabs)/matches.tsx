import { colors } from "@/constants/colors";
import {
    getCurrentUser,
    getUserMatches,
    LocalUser,
} from "@/services/authService";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
    FlatList,
    Image,
    Pressable,
    Text,
    View
} from "react-native";

export default function Matches() {
  const [matches, setMatches] =
    useState<LocalUser[]>([]);
  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchMatches();
  }, []);

  const fetchMatches = async () => {
    try {
      const currentUser =
        await getCurrentUser();

      if (currentUser) {
        const matchesData =
          await getUserMatches(
            currentUser.id
          );

        setMatches(matchesData);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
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
            fontSize: 16,
            color: colors.gray,
          }}
        >
          Cargando matches...
        </Text>
      </View>
    );
  }

  if (matches.length === 0) {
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
        <Ionicons
          name="heart-outline"
          size={64}
          color={colors.primaryBlue}
          style={{ marginBottom: 20 }}
        />
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            color: colors.primaryBlue,
            textAlign: "center",
            marginBottom: 10,
          }}
        >
          Sin matches aún
        </Text>
        <Text
          style={{
            fontSize: 16,
            color: colors.gray,
            textAlign: "center",
          }}
        >
          ¡Dale like a perfiles que te
          gusten para hacer matches!
        </Text>
      </View>
    );
  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.white,
      }}
    >
      <View
        style={{
          padding: 20,
          paddingTop: 10,
          backgroundColor: colors.primaryBlue,
        }}
      >
        <Text
          style={{
            fontSize: 28,
            fontWeight: "bold",
            color: colors.white,
          }}
        >
          Mis Matches
        </Text>
        <Text
          style={{
            fontSize: 14,
            color: "rgba(255,255,255,0.8)",
            marginTop: 5,
          }}
        >
          {matches.length} personas
        </Text>
      </View>

      <FlatList
        data={matches}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              router.navigate({
                pathname:
                  "/chat",
                params: {
                  matchId: item.id,
                  matchName: item.name,
                },
              })
            }
            style={{
              flexDirection: "row",
              alignItems: "center",
              padding: 15,
              borderBottomWidth: 1,
              borderBottomColor:
                colors.lightGray,
            }}
          >
            <Image
              source={{
                uri:
                  item.image ||
                  "https://cdn-icons-png.flaticon.com/512/149/149071.png",
              }}
              style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                marginRight: 15,
              }}
            />

            <View
              style={{
                flex: 1,
              }}
            >
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "bold",
                  color: colors.primaryBlue,
                }}
              >
                {item.name}
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: colors.gray,
                  marginTop: 3,
                }}
              >
                {item.career}
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={24}
              color={colors.gray}
            />
          </Pressable>
        )}
        scrollEnabled={true}
      />
    </View>
  );
}
