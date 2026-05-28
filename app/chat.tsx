import { colors } from "@/constants/colors";
import {
  ChatMessage,
  getConversation,
  getCurrentUser,
  getUserById,
  LocalUser,
  sendMessage,
} from "@/services/authService";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";

export default function Chat() {
  const {
    matchId,
    matchName,
  } = useLocalSearchParams();

  const [messages, setMessages] =
    useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] =
    useState("");
  const [currentUser, setCurrentUser] =
    useState<LocalUser | null>(null);
  const [matchUser, setMatchUser] =
    useState<LocalUser | null>(null);
  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const user =
        await getCurrentUser();
      setCurrentUser(user);

      if (matchId && user) {
        const otherUser =
          await getUserById(
            matchId as string
          );
        setMatchUser(otherUser);

        const conversation =
          await getConversation(
            user.id,
            matchId as string
          );
        setMessages(conversation);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    if (
      newMessage.trim() === "" ||
      !currentUser
    ) {
      return;
    }

    try {
      const message =
        await sendMessage(
          currentUser.id,
          matchId as string,
          newMessage
        );

      setMessages([...messages, message]);
      setNewMessage("");
    } catch (error) {
      console.log(error);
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
          Cargando...
        </Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={
        Platform.OS === "ios"
          ? "padding"
          : undefined
      }
      style={{
        flex: 1,
        backgroundColor: colors.white,
      }}
    >
      {/* HEADER */}
      <View
        style={{
          paddingHorizontal: 20,
          paddingVertical: 15,
          backgroundColor: colors.primaryBlue,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <Pressable
          onPress={() => router.back()}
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
          {matchName ||
            matchUser?.name ||
            "Chat"}
        </Text>
      </View>

      {/* MESSAGES */}
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              paddingHorizontal: 15,
              paddingVertical: 10,
              flexDirection:
                item.senderId ===
                currentUser?.id
                  ? "row-reverse"
                  : "row",
            }}
          >
            <View
              style={{
                maxWidth: "70%",
                backgroundColor:
                  item.senderId ===
                  currentUser?.id
                    ? colors.primaryBlue
                    : colors.lightGray,
                borderRadius: 15,
                paddingHorizontal: 12,
                paddingVertical: 10,
              }}
            >
              <Text
                style={{
                  color:
                    item.senderId ===
                    currentUser?.id
                      ? colors.white
                      : colors.primaryBlue,
                  fontSize: 16,
                }}
              >
                {item.text}
              </Text>

              <Text
                style={{
                  fontSize: 12,
                  color:
                    item.senderId ===
                    currentUser?.id
                      ? "rgba(255,255,255,0.7)"
                      : colors.gray,
                  marginTop: 5,
                }}
              >
                {new Date(
                  item.timestamp
                ).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Text>
            </View>
          </View>
        )}
        scrollEnabled={true}
        inverted={false}
      />

      {/* INPUT */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          padding: 15,
          borderTopWidth: 1,
          borderTopColor: colors.lightGray,
        }}
      >
        <TextInput
          placeholder="Escribe un mensaje..."
          value={newMessage}
          onChangeText={setNewMessage}
          style={{
            flex: 1,
            backgroundColor: colors.lightGray,
            borderRadius: 20,
            paddingHorizontal: 15,
            paddingVertical: 10,
            marginRight: 10,
          }}
        />

        <Pressable
          onPress={handleSend}
          style={{
            backgroundColor:
              colors.primaryBlue,
            width: 40,
            height: 40,
            borderRadius: 20,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Ionicons
            name="send"
            size={20}
            color={colors.white}
          />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}
