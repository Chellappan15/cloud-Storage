import { View, Text } from "react-native";

export const toastConfig = {
  success: (props: any) => (
    <View
      style={{
        backgroundColor: "#22C55E",
        paddingVertical: 14,
        paddingHorizontal: 18,
        borderRadius: 12,
        minWidth: "85%",
        borderLeftWidth: 5,
        borderLeftColor: "#15803D",
        elevation: 5,
      }}
    >
      <Text
        style={{
          color: "#FFF",
          fontSize: 16,
          fontWeight: "700",
        }}
      >
        ✅ {props.text1}
      </Text>

      {props.text2 ? (
        <Text
          style={{
            color: "#F1F5F9",
            fontSize: 14,
            marginTop: 4,
          }}
        >
          {props.text2}
        </Text>
      ) : null}
    </View>
  ),

  error: (props: any) => (
    <View
      style={{
        backgroundColor: "#EF4444",
        paddingVertical: 14,
        paddingHorizontal: 18,
        borderRadius: 12,
        minWidth: "85%",
        borderLeftWidth: 5,
        borderLeftColor: "#B91C1C",
        elevation: 5,
      }}
    >
      <Text
        style={{
          color: "#FFF",
          fontSize: 16,
          fontWeight: "700",
        }}
      >
        ❌ {props.text1}
      </Text>

      {props.text2 ? (
        <Text
          style={{
            color: "#FEE2E2",
            fontSize: 14,
            marginTop: 4,
          }}
        >
          {props.text2}
        </Text>
      ) : null}
    </View>
  ),
};