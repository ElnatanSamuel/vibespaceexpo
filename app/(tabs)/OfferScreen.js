import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

const OfferScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Offer Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  text: {
    fontSize: 20,
    fontFamily: 'Poppins-Regular',
    color: '#000000',
  },
});

export default OfferScreen;
