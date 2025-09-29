import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import MapView, { Marker, Callout } from 'react-native-maps';

const Mapa = ({ navigation, reportes }) => {
  const region = {
    latitude: -40.1579,
    longitude: -71.3534,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reportes</Text>

      <MapView style={styles.map} initialRegion={region}>
        {reportes.map((reporte, index) => (
          <Marker
            key={index}
            coordinate={reporte.ubicacion}
            pinColor="red"
          >
            <Callout>
              <View style={{ maxWidth: 200 }}>
                <Text style={{ fontWeight: 'bold' }}>{reporte.fecha}</Text>
                <Text>{reporte.descripcion}</Text>
                {reporte.imagen && (
                  <Image
                    source={{ uri: reporte.imagen }}
                    style={{ width: 180, height: 100, marginTop: 8, borderRadius: 6 }}
                  />
                )}
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('AgregarReporte')}
      >
        <Text style={styles.buttonText}>Agregar Reporte</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: '#ccc', marginTop: 8 }]}
        onPress={() => navigation.navigate('ListaReportes')}
      >
        <Text style={[styles.buttonText, { color: '#333' }]}>Ver Lista de Reportes</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Mapa;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  title: { fontSize: 24, color: '#6A1B9A', textAlign: 'center', marginVertical: 16, fontWeight: 'bold' },
  map: { flex: 1 },
  button: { backgroundColor: '#6A1B9A', padding: 16, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
