import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import Card from '../components/Card';
import StatusBadge from '../components/StatusBadge';

const MyReportsScreen = () => {
  const reports = [
    { id: '1', location: '123 Main St', status: 'Reported', date: '2023-10-27' },
    { id: '2', location: '456 Oak Ave', status: 'In Progress', date: '2023-10-26' },
    { id: '3', location: '789 Pine Ln', status: 'Resolved', date: '2023-10-25' },
  ];

  const renderItem = ({ item }) => (
    <Card>
      <View style={styles.cardContent}>
        <View style={styles.textContainer}>
          <Text style={styles.location}>{item.location}</Text>
          <Text style={styles.date}>{item.date}</Text>
        </View>
        <StatusBadge status={item.status} />
      </View>
    </Card>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={reports}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#F5F5F5',
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
  },
  location: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  },
  date: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#888888',
  },
});

export default MyReportsScreen;
