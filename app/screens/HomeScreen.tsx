import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from '../components/Icon';

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      {/* Placeholder for Map View */}
      <View style={styles.mapPlaceholder} />
      <TouchableOpacity style={styles.fab}>
        <Icon family="MaterialIcons" name="add" size={30} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: '#E0E0E0',
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#36173B',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
  },
});

export default HomeScreen;
