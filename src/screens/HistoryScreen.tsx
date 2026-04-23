import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useWorkout, Workout } from '../context/WorkoutContext';
import { Colors, Spacing, Typography } from '../utils/theme';
import { Card } from '../components/Common';
import { Trash2 } from 'lucide-react-native';

const WorkoutItem = React.memo(({ item, onDelete }: { item: Workout, onDelete: (id: string, name: string) => void }) => (
  <Card style={styles.card}>
    <View style={styles.cardHeader}>
      <View>
        <Text style={[Typography.body, { fontWeight: 'bold' }]}>{item.name}</Text>
        <Text style={Typography.caption}>{new Date(item.date).toLocaleDateString()}</Text>
      </View>
      <TouchableOpacity onPress={() => onDelete(item.id, item.name)}>
        <Trash2 size={20} color={Colors.error} />
      </TouchableOpacity>
    </View>
    <View style={styles.statsRow}>
      <View style={styles.stat}>
        <Text style={Typography.caption}>Sets</Text>
        <Text style={Typography.body}>{item.sets}</Text>
      </View>
      <View style={styles.stat}>
        <Text style={Typography.caption}>Reps</Text>
        <Text style={Typography.body}>{item.reps}</Text>
      </View>
      <View style={styles.stat}>
        <Text style={Typography.caption}>Weight</Text>
        <Text style={Typography.body}>{item.weight}kg</Text>
      </View>
    </View>
  </Card>
));

export const HistoryScreen = () => {
  const { workouts, loading, deleteWorkout } = useWorkout();

  const handleDelete = React.useCallback((id: string, name: string) => {
    Alert.alert(
      "Delete Workout",
      `Are you sure you want to delete "${name}"?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => deleteWorkout(id) }
      ]
    );
  }, [deleteWorkout]);

  const renderItem = React.useCallback(({ item }: { item: Workout }) => (
    <WorkoutItem item={item} onDelete={handleDelete} />
  ), [handleDelete]);

  return (
    <View style={styles.container}>
      <FlatList 
        data={workouts}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
        ListEmptyComponent={
          !loading ? (
            <View style={styles.emptyContainer}>
              <Text style={Typography.body}>No history available yet.</Text>
            </View>
          ) : null
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  listContent: {
    padding: Spacing.m,
  },
  card: {
    marginBottom: Spacing.m,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.m,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: Colors.outline,
    paddingTop: Spacing.s,
  },
  stat: {
    alignItems: 'center',
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    marginTop: 100,
  }
});
