import { Pressable, Text } from 'react-native';
import * as Haptics from 'expo-haptics';
import { globalStyles } from '../styles/global-styles';
import { Colors } from '../constants/color';

interface Props {
  label: string;
  color?: string;
  blackText?: boolean;
  doubleSize?: boolean;
  onPress: () => void;
}

export const CalculatorButton = ({
  label,
  color = Colors.darkGray,
  blackText = false,
  doubleSize = false,
  onPress,
}: Props) => {
  return (
    <Pressable
      style={({ pressed }) => ({
        ...globalStyles.button,
        backgroundColor: color,
        opacity: pressed ? 0.8 : 1,
        width: doubleSize ? 180 : 80, // Soporte para el botón '0' que es más ancho
      })}
      onPress={() => {
        Haptics.selectionAsync(); // Genera la vibración
        onPress();
      }}
    >
      <Text 
        style={{ 
          color: blackText ? 'black' : 'white', 
          fontSize: 30, 
          fontWeight: '400' 
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
};