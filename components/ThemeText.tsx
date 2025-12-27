import { globalStyles } from "@/styles/global-styles";
import React from "react";
import { Text, TextProps } from "react-native";

interface ThemeTextProps extends TextProps {
  //   children: string; // ya no es necesario especificar el tipo de children
  variant?: "h1" | "h2";
}

export default function ThemeText({
  children,
  variant,
  ...rest
}: ThemeTextProps) {
  return (
    <Text
      style={[
        variant === "h1" && globalStyles.mainResultText,
        variant === "h2" && globalStyles.subResultText,
      ]}
      numberOfLines={1}
      adjustsFontSizeToFit
      {...rest}
    >
      {children}
    </Text>
  );
}
