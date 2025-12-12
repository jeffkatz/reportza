import React from 'react';
import FontAwesome5 from '@react-native-vector-icons/fontawesome5';
import MaterialIcons from '@react-native-vector-icons/material-icons';

const Icon = ({ family, name, size, color }) => {
  switch (family) {
    case 'FontAwesome5':
      return <FontAwesome5 name={name} size={size} color={color} />;
    case 'MaterialIcons':
      return <MaterialIcons name={name} size={size} color={color} />;
    default:
      return null;
  }
};

export default Icon;
