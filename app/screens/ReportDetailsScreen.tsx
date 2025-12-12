import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import Button from '../components/Button';

const ReportDetailsScreen = () => {
  return (
    <View style={styles.container}>
      <Image source={require('../../assets/icon.png')} style={styles.image} />
      <Text style={styles.location}>123 Main St</Text>
      <Text style={styles.description}>Large pothole in the middle of the road.</Text>
      {/* Placeholder for status timeline */}
      <View style={styles.timelinePlaceholder} />
      <Button title="Escalate Issue" onPress={() => {}} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 20,
  },
  location: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    marginBottom: 20,
  },
  timelinePlaceholder: {
    width: '100%',
    height: 100,
    backgroundColor: '#E0E0E0',
    borderRadius: 10,
    marginBottom: 20,
  },
});

export default ReportDetailsScreen;
