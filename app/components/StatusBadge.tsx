import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const StatusBadge = ({ status }) => {
  const getStatusStyle = () => {
    switch (status) {
      case 'Reported':
        return styles.reported;
      case 'In Progress':
        return styles.inProgress;
      case 'Resolved':
        return styles.resolved;
      default:
        return styles.default;
    }
  };

  return (
    <View style={[styles.badge, getStatusStyle()]}>
      <Text style={styles.badgeText}>{status}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
  },
  reported: {
    backgroundColor: '#FF0000',
  },
  inProgress: {
    backgroundColor: '#FFA500',
  },
  resolved: {
    backgroundColor: '#00FF00',
  },
  default: {
    backgroundColor: '#808080',
  },
});

export default StatusBadge;
