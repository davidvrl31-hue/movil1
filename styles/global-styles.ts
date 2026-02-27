import { StyleSheet } from 'react-native';
import { Colors } from '../constants/color';

export const globalStyles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: Colors.background,
  },
calculatorContainer: {
    flex: 1,
    justifyContent: 'flex-end', 
    paddingHorizontal: 35, // <-- Ajusta el espacio a los lados (izquierdo y derecho)
    paddingBottom: 40,     // <-- Ajusta el espacio en la parte de abajo
    
    // (Si dejaste las reglas de la web, estarán aquí)
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 18,
  },
  button: {
    height: 80,
    width: 80,
    borderRadius: 100, // Círculo perfecto
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  }
});