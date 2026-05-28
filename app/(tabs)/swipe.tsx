import { useEffect, useRef, useState } from "react";

import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

import Swiper from "react-native-deck-swiper";

import { colors } from "@/constants/colors";

import {
  getAllUsers,
  getCurrentUser,
  LocalUser,
  saveLike,
} from "@/services/authService";

import { Ionicons } from "@expo/vector-icons";

export default function SwipeScreen() {
  const swiperRef = useRef<Swiper<LocalUser>>(null);
  const [users, setUsers] = useState<LocalUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] =
    useState<LocalUser | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const fetchUsers = async () => {
    try {
      const user = await getCurrentUser();
      setCurrentUser(user);

      const allUsers = await getAllUsers();

      const usersData = allUsers.filter(
        (u) => u.id !== user?.id
      );

      setUsers(usersData);
      setCurrentIndex(0);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDecision = async (
    cardIndex: number,
    isLike: boolean
  ) => {
    const selectedUser = users[cardIndex];

    if (!currentUser || !selectedUser) {
      return;
    }

    try {
      await saveLike(
        currentUser.id,
        selectedUser.id,
        isLike
      );
    } catch (error) {
      console.log(error);
      Alert.alert(
        "Error",
        "No se pudo registrar tu decision"
      );
    }
  };

  const getMentorRole = (card: LocalUser) =>
    card.isMentor
      ? "Mentor disponible"
      : "Busca mentor";

  const getMentorFocus = (card: LocalUser) =>
    card.mentorshipAreas?.length
      ? card.mentorshipAreas.join(" • ")
      : `Acompanamiento en ${card.career}`;

  const advanceFromButton = (isLike: boolean) => {
    const nextIndex = currentIndex + 1;

    handleDecision(currentIndex, isLike);
    setCurrentIndex(nextIndex);
    swiperRef.current?.jumpToCardIndex(nextIndex);
  };

  const renderButtons = () => (
    <View
      pointerEvents="box-none"
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        paddingVertical: 25,
        paddingHorizontal: 20,
        borderTopWidth: 2,
        borderTopColor: colors.lightGray,
        backgroundColor: "#f9f9f9",
        gap: 20,
        zIndex: 20,
        elevation: 20,
      }}
    >
      <Pressable
        onPress={() => advanceFromButton(false)}
        style={({ pressed }) => ({
          width: 80,
          height: 80,
          borderRadius: 40,
          backgroundColor: "#ff3b3b",
          justifyContent: "center",
          alignItems: "center",
          elevation: 8,
          shadowColor: "#ff3b3b",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          transform: pressed
            ? [{ scale: 0.95 }]
            : [{ scale: 1 }],
        })}
      >
        <Ionicons
          name="close"
          size={42}
          color={colors.white}
        />
      </Pressable>

      <Pressable
        onPress={() => advanceFromButton(true)}
        style={({ pressed }) => ({
          width: 80,
          height: 80,
          borderRadius: 40,
          backgroundColor: "#ff1744",
          justifyContent: "center",
          alignItems: "center",
          elevation: 8,
          shadowColor: "#ff1744",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          transform: pressed
            ? [{ scale: 0.95 }]
            : [{ scale: 1 }],
        })}
      >
        <Ionicons
          name="heart"
          size={42}
          color={colors.white}
        />
      </Pressable>
    </View>
  );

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
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (users.length === 0 || currentIndex >= users.length) {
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
          name="sad-outline"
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
          }}
        >
          No hay mas perfiles
        </Text>
        <Text
          style={{
            fontSize: 16,
            color: colors.gray,
            textAlign: "center",
            marginTop: 10,
          }}
        >
          Vuelve pronto para conocer mas mentores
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
          paddingHorizontal: 20,
          paddingVertical: 15,
        }}
      >
        <Text
          style={{
            fontSize: 24,
            fontWeight: "bold",
            color: colors.primaryBlue,
          }}
        >
          Descubre
        </Text>
        <Text
          style={{
            fontSize: 14,
            color: colors.gray,
            marginTop: 5,
          }}
        >
          {currentIndex + 1} de {users.length}
        </Text>
      </View>

      <View style={{ flex: 1, position: "relative" }}>
        <Swiper
          ref={swiperRef}
          cards={users}
          cardIndex={currentIndex}
          renderCard={(card: LocalUser) => {
            if (!card) return null;

            return (
              <View
                style={{
                  height: 540,
                  borderRadius: 18,
                  backgroundColor: colors.white,
                  overflow: "hidden",
                  elevation: 5,
                  shadowColor: "#000",
                  shadowOffset: {
                    width: 0,
                    height: 8,
                  },
                  shadowOpacity: 0.12,
                  shadowRadius: 14,
                }}
              >
                <ScrollView
                  nestedScrollEnabled
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={{
                    padding: 22,
                    alignItems: "center",
                    paddingBottom: 34,
                  }}
                >
                  <Image
                    source={{
                      uri:
                        card.image ||
                        "https://cdn-icons-png.flaticon.com/512/149/149071.png",
                    }}
                    style={{
                      width: 210,
                      height: 210,
                      borderRadius: 105,
                      marginBottom: 18,
                    }}
                  />

                  <View
                    style={{
                      backgroundColor: card.isMentor
                        ? colors.primaryBlue
                        : colors.lightGray,
                      borderRadius: 999,
                      paddingHorizontal: 14,
                      paddingVertical: 7,
                      marginBottom: 14,
                    }}
                  >
                    <Text
                      style={{
                        color: card.isMentor
                          ? colors.white
                          : colors.primaryBlue,
                        fontSize: 13,
                        fontWeight: "700",
                      }}
                    >
                      {getMentorRole(card)}
                    </Text>
                  </View>

                  <Text
                    style={{
                      fontSize: 28,
                      fontWeight: "bold",
                      color: colors.primaryBlue,
                      textAlign: "center",
                    }}
                  >
                    {card.name}
                    {card.age && `, ${card.age}`}
                  </Text>

                  <Text
                    style={{
                      fontSize: 18,
                      color: colors.gray,
                      marginTop: 5,
                      textAlign: "center",
                    }}
                  >
                    {card.career}
                  </Text>

                  <Text
                    style={{
                      fontSize: 16,
                      color: colors.primaryBlue,
                      marginTop: 18,
                      lineHeight: 23,
                      textAlign: "center",
                    }}
                  >
                    {card.presentation ||
                      card.bio ||
                      "Perfil listo para conectar con estudiantes y compartir experiencia universitaria."}
                  </Text>

                  <View
                    style={{
                      width: "100%",
                      marginTop: 22,
                      padding: 16,
                      borderRadius: 14,
                      backgroundColor: "#f4f7fb",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 14,
                        fontWeight: "700",
                        color: colors.primaryBlue,
                        marginBottom: 8,
                      }}
                    >
                      Puede ayudarte con
                    </Text>
                    <Text
                      style={{
                        fontSize: 15,
                        color: colors.gray,
                        lineHeight: 22,
                      }}
                    >
                      {getMentorFocus(card)}
                    </Text>
                  </View>

                  <View
                    style={{
                      width: "100%",
                      marginTop: 14,
                      padding: 16,
                      borderRadius: 14,
                      backgroundColor: "#fff7ec",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 14,
                        fontWeight: "700",
                        color: colors.primaryBlue,
                        marginBottom: 8,
                      }}
                    >
                      Disponibilidad
                    </Text>
                    <Text
                      style={{
                        fontSize: 15,
                        color: colors.gray,
                        lineHeight: 22,
                      }}
                    >
                      {card.availability ||
                        "Tardes entre semana y respuestas por chat."}
                    </Text>
                  </View>
                </ScrollView>
              </View>
            );
          }}
          stackSize={3}
          backgroundColor="transparent"
          cardHorizontalMargin={20}
          cardVerticalMargin={8}
          marginBottom={120}
          disableTopSwipe
          disableBottomSwipe
          verticalSwipe={false}
          horizontalSwipe
          onSwiped={(cardIndex) =>
            setCurrentIndex(cardIndex + 1)
          }
          onSwipedLeft={(cardIndex) =>
            handleDecision(cardIndex, false)
          }
          onSwipedRight={(cardIndex) =>
            handleDecision(cardIndex, true)
          }
        />
        {renderButtons()}
      </View>
    </View>
  );
}
