import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from './src/Login';
import Mapa from './src/Mapa';
import AgregarReporte from './src/AgregarReporte';
import ListaReportes from './src/ListaReportes';

const Stack = createNativeStackNavigator();

export default function App() {
  const [reportes, setReportes] = useState([]);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Mapa">
          {(props) => <Mapa {...props} reportes={reportes} />}
        </Stack.Screen>
        <Stack.Screen name="AgregarReporte">
          {(props) => <AgregarReporte {...props} reportes={reportes} setReportes={setReportes} />}
        </Stack.Screen>
        <Stack.Screen name="ListaReportes">
          {(props) => <ListaReportes {...props} reportes={reportes} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
