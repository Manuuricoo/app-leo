import { useState } from "react";
import { View, Text } from "react-native";

 export default function App() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "skyblue",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text style={{ fontSize: 24, fontWeight: "bold" }}>
         Expo con TypeScript
      </Text>
    </View>
  );
 }

