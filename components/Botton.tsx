import { Colors } from "@/constants/theme";
import { globalStyles } from "@/styles/global-styles";
import * as Haptics from "expo-haptics";
import React from "react";
import { Pressable, Text } from "react-native";

interface BottonProps {
  label: string;
  color?: string;
  blackText?: boolean;
  doubleSize?: boolean;
  onPress?: () => void;
}

export default function Botton({
  label,
  color = Colors.darkGray,
  blackText = false,
  doubleSize = false,
  onPress,
}: BottonProps) {
  return (
    <Pressable
      style={({ pressed }) => ({
        ...globalStyles.button,
        backgroundColor: color,
        opacity: pressed ? 0.7 : 1,
        width: doubleSize ? 150 : 70,
      })}
      onPress={() => {
        Haptics.selectionAsync();
        onPress && onPress();
      }}
    >
      <Text
        style={{
          ...globalStyles.buttonText,
          color: blackText ? "black" : Colors.textPrimary,
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
