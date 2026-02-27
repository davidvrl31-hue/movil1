import { useFonts } from 'expo-font';
import * as NavigationBar from 'expo-navigation-bar';
import { Slot } from 'expo-router';
import { useEffect } from 'react';
import { Platform } from 'react-native';

export default function RootLayout() {
    const [loaded, error] = useFonts({
        SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    });

    // Log para ver en la terminal si hubo un error cargando la fuente
    useEffect(() => {
        if (error) console.error("Error cargando fuentes:", error);
    }, [error]);

    // CONFIGURACIÓN PARA CELULAR: Pone la barra de navegación de Android en negro
    useEffect(() => {
        if (Platform.OS === 'android') {
            NavigationBar.setBackgroundColorAsync('black');
        }
    }, []);

    // En lugar de retornar null, retornamos el Slot. 
    // Si la fuente no carga, usará la fuente por defecto del sistema pero la app CARGARÁ.
    return <Slot />;
}