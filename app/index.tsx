import Botton from "@/components/Botton";
import ThemeText from "@/components/ThemeText";
import { Colors } from "@/constants/theme";
import { useCalculator } from "@/hooks/useCalculator";
import { globalStyles } from "@/styles/global-styles";
import { View } from "react-native";

export default function CalculatorApp() {
  const {
    formula,
    previousNumber,
    buildNumber,
    clean,
    toggleSign,
    deleteLatestEntry,
    divideOperation,
    multiplyOperation,
    subtractOperation,
    addOperation,
    calculateSubResult,
    calculateResult,
  } = useCalculator();
  return (
    <View style={globalStyles.calculatorContainer}>
      {/* resultados */}
      <View style={{ paddingHorizontal: 30, marginBottom: 20 }}>
        <ThemeText variant="h1">{formula}</ThemeText>
        {formula === previousNumber ? (
          <ThemeText variant="h2"> </ThemeText>
        ) : (
          <ThemeText variant="h2">{previousNumber}</ThemeText>
        )}
      </View>
      {/* botones */}
      <View style={globalStyles.row}>
        <Botton
          label="C"
          color={Colors.lightGray}
          blackText={true}
          onPress={() => clean()}
        />
        <Botton
          label="+/-"
          color={Colors.lightGray}
          blackText={true}
          onPress={() => toggleSign()}
        />
        <Botton
          label="del"
          color={Colors.lightGray}
          blackText={true}
          onPress={() => deleteLatestEntry()}
        />
        <Botton
          label="÷"
          color={Colors.organge}
          onPress={() => divideOperation()}
        />
      </View>
      <View style={globalStyles.row}>
        <Botton label="7" onPress={() => buildNumber("7")} />
        <Botton label="8" onPress={() => buildNumber("8")} />
        <Botton label="9" onPress={() => buildNumber("9")} />
        <Botton
          label="x"
          color={Colors.organge}
          onPress={() => multiplyOperation()}
        />
      </View>
      <View style={globalStyles.row}>
        <Botton label="4" onPress={() => buildNumber("4")} />
        <Botton label="5" onPress={() => buildNumber("5")} />
        <Botton label="6" onPress={() => buildNumber("6")} />
        <Botton
          label="-"
          color={Colors.organge}
          onPress={() => subtractOperation()}
        />
      </View>
      <View style={globalStyles.row}>
        <Botton label="1" onPress={() => buildNumber("1")} />
        <Botton label="2" onPress={() => buildNumber("2")} />
        <Botton label="3" onPress={() => buildNumber("3")} />
        <Botton
          label="+"
          color={Colors.organge}
          onPress={() => addOperation()}
        />
      </View>
      <View style={globalStyles.row}>
        <Botton label="0" onPress={() => buildNumber("0")} doubleSize />
        <Botton label="." onPress={() => buildNumber(".")} />
        <Botton
          label="="
          color={Colors.organge}
          onPress={() => calculateResult()}
        />
      </View>
    </View>
  );
}
