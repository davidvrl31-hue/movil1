import { View, Text, ScrollView, Modal, Pressable } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles } from '../styles/global-styles';
import { Colors } from '../constants/color';
import { CalculatorButton } from '../components/CalculatorButton';
import { useCalculator } from '../hooks/useCalculator';

export default function CalculatorScreen() {
  // Estado para controlar el interruptor de la ventana del historial
  const [isHistoryVisible, setIsHistoryVisible] = useState(false);

  // Conexión con todas las funciones matemáticas de tu hook
  const {
    number, formula, history, buildNumber, clean,
    deleteLast, divideOperation, multiplyOperation,
    subtractOperation, addOperation, calculateResult,
    percentageOperation, toggleSign,
  } = useCalculator();

  return (
    <View style={globalStyles.background}>

      {/* BOTÓN DEL RELOJ (Icono superior izquierdo) */}
      <View style={{ paddingTop: 50, paddingHorizontal: 205, alignItems: 'flex-start' }}>
        <Pressable onPress={() => setIsHistoryVisible(true)}>
          <Ionicons name="time-outline" size={32} color={Colors.primary} />
        </Pressable>
      </View>

      {/* MODAL DEL HISTORIAL (Ventana deslizable) */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isHistoryVisible}
        onRequestClose={() => setIsHistoryVisible(false)}
      >
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.95)', paddingTop: 60, paddingHorizontal: 30 }}>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <Text style={{ color: 'white', fontSize: 24, fontFamily: 'SpaceMono' }}>Historial</Text>
            <Pressable onPress={() => setIsHistoryVisible(false)}>
              <Ionicons name="close-circle" size={32} color={Colors.lightGray} />
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {history.length === 0 ? (
              <Text style={{ color: Colors.lightGray, fontSize: 18, textAlign: 'center', marginTop: 50, fontFamily: 'SpaceMono' }}>
                Aún no hay operaciones
              </Text>
            ) : (
              history.map((operation, index) => (
                <Text key={index} style={{ color: Colors.lightGray, fontSize: 24, textAlign: 'right', fontFamily: 'SpaceMono', marginBottom: 15 }}>
                  {operation}
                </Text>
              ))
            )}
          </ScrollView>
        </View>
      </Modal>

      {/* CONTENEDOR PRINCIPAL DE LA CALCULADORA */}
      <View style={globalStyles.calculatorContainer}>

        {/* Pantalla de Resultados */}
        <Text style={{ color: Colors.textPrimary, fontSize: 40, textAlign: 'right', fontFamily: 'SpaceMono', marginBottom: 10 }}>
          {formula}
        </Text>
        <Text
          style={{ color: Colors.textPrimary, fontSize: 70, textAlign: 'right', fontFamily: 'SpaceMono', marginBottom: 20, fontWeight: '300' }}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {number}
        </Text>

        {/* Fila de Botones 1 */}
        <View style={globalStyles.row}>
          <CalculatorButton label="C" color={Colors.lightGray} blackText onPress={clean} />
          <CalculatorButton label="+/-" color={Colors.lightGray} blackText onPress={toggleSign} />
          <CalculatorButton label="%" color={Colors.lightGray} blackText onPress={percentageOperation} />
          <CalculatorButton label="÷" color={Colors.primary} onPress={divideOperation} />
        </View>

        {/* Fila de Botones 2 */}
        <View style={globalStyles.row}>
          <CalculatorButton label="7" onPress={() => buildNumber('7')} />
          <CalculatorButton label="8" onPress={() => buildNumber('8')} />
          <CalculatorButton label="9" onPress={() => buildNumber('9')} />
          <CalculatorButton label="x" color={Colors.primary} onPress={multiplyOperation} />
        </View>

        {/* Fila de Botones 3 */}
        <View style={globalStyles.row}>
          <CalculatorButton label="4" onPress={() => buildNumber('4')} />
          <CalculatorButton label="5" onPress={() => buildNumber('5')} />
          <CalculatorButton label="6" onPress={() => buildNumber('6')} />
          <CalculatorButton label="-" color={Colors.primary} onPress={subtractOperation} />
        </View>

        {/* Fila de Botones 4 */}
        <View style={globalStyles.row}>
          <CalculatorButton label="1" onPress={() => buildNumber('1')} />
          <CalculatorButton label="2" onPress={() => buildNumber('2')} />
          <CalculatorButton label="3" onPress={() => buildNumber('3')} />
          <CalculatorButton label="+" color={Colors.primary} onPress={addOperation} />
        </View>

        {/* Fila de Botones 5 */}
        <View style={globalStyles.row}>
          <CalculatorButton label="0" onPress={() => buildNumber('0')} />
          <CalculatorButton label="." onPress={() => buildNumber('.')} />
          <CalculatorButton label="del"   onPress={deleteLast} />
          <CalculatorButton label="=" color={Colors.primary} onPress={calculateResult} />
        </View>

      </View>
    </View>
  );
}