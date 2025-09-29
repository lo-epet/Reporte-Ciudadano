import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Linking,
} from 'react-native';

const Login = ({ navigation }) => {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [recordar, setRecordar] = useState(false);

  const handleLogin = () => {
    console.log('Usuario:', usuario);
    console.log('Contraseña:', password);
    console.log('Recordar usuario:', recordar);

    // Validación simple
    if (usuario.trim() && password.trim()) {
      navigation.navigate('Mapa');
    } else {
      alert('Por favor, completa todos los campos');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Iniciar Sesión</Text>

      <Text style={styles.label}>Usuario</Text>
      <TextInput
        style={styles.input}
        value={usuario}
        onChangeText={setUsuario}
        placeholder="Ingresa tu usuario"
        autoCapitalize="none"
      />

      <Text style={styles.label}>Contraseña</Text>
      <TextInput
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        placeholder="Ingresa tu contraseña"
        secureTextEntry
      />

      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={() => setRecordar(!recordar)}
      >
        <View style={[styles.checkbox, recordar && styles.checkboxChecked]} />
        <Text style={styles.checkboxLabel}>Recordar usuario</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Ingresar</Text>
      </TouchableOpacity>

      <View style={styles.links}>
        <Text style={styles.link} onPress={() => Linking.openURL('#')}>
          ¿Olvidaste tu contraseña?
        </Text>
        <Text style={styles.link} onPress={() => Linking.openURL('#')}>
          Registrarse
        </Text>
      </View>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    color: '#6A1B9A',
    textAlign: 'center',
    marginBottom: 24,
    fontWeight: 'bold',
  },
  label: {
    fontSize: 16,
    marginBottom: 6,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 12,
    marginBottom: 16,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: '#6A1B9A',
    borderRadius: 4,
    marginRight: 8,
  },
  checkboxChecked: {
    backgroundColor: '#6A1B9A',
  },
  checkboxLabel: {
    fontSize: 16,
  },
  button: {
    backgroundColor: '#6A1B9A',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  links: {
    marginTop: 24,
    alignItems: 'center',
  },
  link: {
    color: '#6A1B9A',
    marginVertical: 6,
    fontSize: 15,
  },
});
