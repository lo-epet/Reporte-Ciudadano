import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import MapView, { Marker } from 'react-native-maps';

const AgregarReporte = ({ navigation, setReportes }) => {
  const [descripcion, setDescripcion] = useState('');
  const [imagen, setImagen] = useState(null);
  const [ubicacion, setUbicacion] = useState({
    latitude: -40.1579,
    longitude: -71.3534,
  });

  const seleccionarImagen = async () => {
    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!resultado.canceled) {
      setImagen(resultado.assets[0].uri);
    }
  };

  const seleccionarUbicacion = (event) => {
    const { latitude, longitude } = event.nativeEvent.coordinate;
    setUbicacion({ latitude, longitude });
  };

  const enviarReporte = () => {
    const nuevoReporte = {
      descripcion,
      imagen,
      ubicacion,
      fecha: new Date().toLocaleString(),
    };
  
    setReportes((prev) => [...prev, nuevoReporte]);
  
    Alert.alert('Reporte enviado', 'Tu reporte fue registrado exitosamente.', [
      {
        text: 'OK',
        onPress: () => navigation.navigate('Mapa'),
      },
    ]);
  };
  
  

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nuevo Reporte</Text>

      <TouchableOpacity style={styles.imageButton} onPress={seleccionarImagen}>
        <Text style={styles.imageButtonText}>Seleccionar Foto</Text>
      </TouchableOpacity>

      {imagen && <Image source={{ uri: imagen }} style={styles.imagePreview} />}

      <TextInput
        style={styles.input}
        placeholder="Descripción del problema"
        value={descripcion}
        onChangeText={setDescripcion}
        multiline
      />

      <MapView
        style={styles.map}
        region={{ ...ubicacion, latitudeDelta: 0.01, longitudeDelta: 0.01 }}
        onPress={seleccionarUbicacion}
      >
        <Marker coordinate={ubicacion} title="Ubicación seleccionada" />
      </MapView>

      <TouchableOpacity style={styles.submitButton} onPress={enviarReporte}>
        <Text style={styles.submitButtonText}>Enviar Reporte</Text>
      </TouchableOpacity>
    </View>
  );
};

export default AgregarReporte;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#6A1B9A',
    marginBottom: 16,
    textAlign: 'center',
  },
  imageButton: {
    backgroundColor: '#6A1B9A',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 12,
  },
  imageButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  imagePreview: {
    width: '100%',
    height: 200,
    marginBottom: 12,
    borderRadius: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 12,
    marginBottom: 12,
    textAlignVertical: 'top',
    height: 100,
  },
  map: {
    height: 200,
    marginBottom: 16,
    borderRadius: 6,
  },
  submitButton: {
    backgroundColor: '#6A1B9A',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
