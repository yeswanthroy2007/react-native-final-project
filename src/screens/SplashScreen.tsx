import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Colors, Typography } from '../utils/theme';
import { Dumbbell } from 'lucide-react-native';

export const SplashScreen = () => {
  return (
    <View style={styles.container}>
      <Dumbbell size={80} color={Colors.primary} />
      <Text style={[Typography.h1, styles.title]}>GYM TRACKER</Text>
      <ActivityIndicator size="large" color={Colors.primary} style={styles.loader} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    marginTop: 20,
    letterSpacing: 2,
    color: Colors.primary,
  },
  loader: {
    marginTop: 40,
  }
});
