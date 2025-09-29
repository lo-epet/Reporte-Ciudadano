import React from 'react';
import { View, Text, FlatList, StyleSheet, Image } from 'react-native';

const ListaReportes = ({ reportes }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Reportes</Text>
      <FlatList
        data={reportes}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.fecha}>{item.fecha}</Text>
            <Text style={styles.descripcion}>{item.descripcion}</Text>
            {item.imagen && (
              <Image source={{ uri: item.imagen }} style={styles.imagen} />
            )}
            <Text style={styles.ubicacion}>
              Ubicación: {item.ubicacion.latitude.toFixed(4)}, {item.ubicacion.longitude.toFixed(4)}
            </Text>
          </View>
        )}
      />
    </View>
  );
};

export default ListaReportes;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#6A1B9A', marginBottom: 16, textAlign: 'center' },
  card: { marginBottom: 16, padding: 12, borderWidth: 1, borderColor: '#ccc', borderRadius: 6 },
  fecha: { fontWeight: 'bold', marginBottom: 4 },
  descripcion: { marginBottom: 8 },
  imagen: { width: '100%', height: 150, borderRadius: 6, marginBottom: 8 },
  ubicacion: { fontSize: 12, color: '#555' },
});
