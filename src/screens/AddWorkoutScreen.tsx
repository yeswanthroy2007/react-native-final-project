import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Platform, KeyboardAvoidingView, Alert } from 'react-native';
import { useWorkout } from '../context/WorkoutContext';
import { Colors, Spacing, Typography } from '../utils/theme';
import { Input, Button } from '../components/Common';
import { useNavigation } from '@react-navigation/native';

export const AddWorkoutScreen = () => {
  const [name, setName] = useState('');
  const [sets, setSets] = useState('');
  const [reps, setReps] = useState('');
  const [weight, setWeight] = useState('');
  const [loading, setLoading] = useState(false);
  const { addWorkout } = useWorkout();
  const navigation = useNavigation<any>();

  const handleSubmit = async () => {
    if (!name || !sets || !reps || !weight) {
      Alert.alert("Missing Information", "Please fill all fields to log your workout.");
      return;
    }
    setLoading(true);
    try {
      await addWorkout({
        name,
        sets: parseInt(sets),
        reps: parseInt(reps),
        weight: parseFloat(weight)
      });
      setName('');
      setSets('');
      setReps('');
      setWeight('');
      Alert.alert("Success", "Workout logged successfully!");
      navigation.navigate('Dashboard');
    } catch (e: any) {
      Alert.alert("Error", e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={100}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={[Typography.h2, { marginBottom: Spacing.xl }]}>Log New Workout</Text>

        <Input 
          label="Exercise Name"
          placeholder="e.g. Bench Press"
          value={name}
          onChangeText={setName}
        />
        <View style={styles.row}>
          <View style={{ flex: 1, marginRight: Spacing.s }}>
            <Input 
              label="Sets"
              placeholder="0"
              value={sets}
              onChangeText={setSets}
              keyboardType="numeric"
            />
          </View>
          <View style={{ flex: 1 }}>
            <Input 
              label="Reps"
              placeholder="0"
              value={reps}
              onChangeText={setReps}
              keyboardType="numeric"
            />
          </View>
        </View>
        <Input 
          label="Weight (kg)"
          placeholder="0.0"
          value={weight}
          onChangeText={setWeight}
          keyboardType="numeric"
        />

        <Button 
          title="Save Workout"
          onPress={handleSubmit}
          loading={loading}
          style={styles.button}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    padding: Spacing.l,
  },
  row: {
    flexDirection: 'row',
  },
  button: {
    marginTop: Spacing.xl,
    backgroundColor: Colors.secondary,
  }
});
