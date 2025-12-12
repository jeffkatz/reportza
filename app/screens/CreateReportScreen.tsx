import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Button from '../components/Button';
import InputField from '../components/InputField';

const CreateReportScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Upload Photo</Text>
      {/* Placeholder for photo upload */}
      <View style={styles.photoPlaceholder} />
      <Text style={styles.label}>Location</Text>
      {/* Placeholder for map preview */}
      <View style={styles.mapPreviewPlaceholder} />
      <InputField placeholder="Describe the issue" />
      <Button title="Send to Municipality" onPress={() => {}} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  label: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 10,
  },
  photoPlaceholder: {
    width: '100%',
    height: 200,
    backgroundColor: '#E0E0E0',
    borderRadius: 10,
    marginBottom: 20,
  },
  mapPreviewPlaceholder: {
    width: '100%',
    height: 150,
    backgroundColor: '#E0E0E0',
    borderRadius: 10,
    marginBottom: 20,
  },
});

export default CreateReportScreen;
