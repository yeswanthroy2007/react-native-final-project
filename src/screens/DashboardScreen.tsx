import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ScrollView, RefreshControl } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useWorkout, Workout } from '../context/WorkoutContext';
import { Colors, Spacing, Typography } from '../utils/theme';
import { Card } from '../components/Common';
import { Trophy, TrendingUp, Calendar, Info } from 'lucide-react-native';
import axios from 'axios';

import Animated, { FadeInUp } from 'react-native-reanimated';

export const DashboardScreen = () => {
  const { user } = useAuth();
  const { workouts, loading } = useWorkout();
  const [suggestion, setSuggestion] = useState<string>("Loading tip...");
  const [refreshing, setRefreshing] = useState(false);

  const fetchTip = async () => {
    try {
      // Fetching from a free public fitness-related API
      const response = await axios.get('https://type.fit/api/quotes');
      const quotes = response.data;
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
      setSuggestion(randomQuote.text);
    } catch (e) {
      setSuggestion("Consistency is the key to success. Keep pushing!");
    }
  };

  useEffect(() => {
    fetchTip();
  }, []);

  const totalWeight = workouts.reduce((acc, curr) => acc + (curr.weight * curr.sets * curr.reps), 0);
  const recentWorkouts = workouts.slice(0, 3);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    fetchTip().then(() => setRefreshing(false));
  }, []);

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />}
    >
      <Animated.View entering={FadeInUp.duration(600).delay(100)} style={styles.header}>
        <Text style={Typography.h2}>Hello, {user?.email?.split('@')[0]}</Text>
        <Text style={Typography.caption}>Your fitness journey at a glance</Text>
      </Animated.View>

      <View style={styles.statsContainer}>
        <Animated.View entering={FadeInUp.duration(600).delay(200)} style={{ flex: 0.48 }}>
          <Card style={styles.statCard}>
            <TrendingUp color={Colors.primary} size={24} />
            <Text style={styles.statValue}>{workouts.length}</Text>
            <Text style={styles.statLabel}>Workouts</Text>
          </Card>
        </Animated.View>
        <Animated.View entering={FadeInUp.duration(600).delay(300)} style={{ flex: 0.48 }}>
          <Card style={styles.statCard}>
            <Trophy color={Colors.secondary} size={24} />
            <Text style={styles.statValue}>{totalWeight.toLocaleString()}</Text>
            <Text style={styles.statLabel}>Total kg</Text>
          </Card>
        </Animated.View>
      </View>

      <Card style={styles.tipCard}>
        <View style={styles.tipHeader}>
          <Info color={Colors.primary} size={20} />
          <Text style={[Typography.body, { fontWeight: 'bold', marginLeft: 8 }]}>Daily Motivation</Text>
        </View>
        <Text style={styles.tipText}>"{suggestion}"</Text>
      </Card>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={Typography.h2}>Recent Activity</Text>
          <Calendar color={Colors.textSecondary} size={20} />
        </View>
        {recentWorkouts.length === 0 ? (
          <Text style={[Typography.body, { textAlign: 'center', marginTop: 20 }]}>No workouts yet. Start now!</Text>
        ) : (
          recentWorkouts.map((item) => (
            <Card key={item.id} style={styles.workoutItem}>
              <View>
                <Text style={[Typography.body, { fontWeight: 'bold' }]}>{item.name}</Text>
                <Text style={Typography.caption}>{new Date(item.date).toLocaleDateString()}</Text>
              </View>
              <Text style={[Typography.body, { color: Colors.primary }]}>
                {item.sets} x {item.reps} @ {item.weight}kg
              </Text>
            </Card>
          ))
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: Spacing.m,
  },
  header: {
    marginBottom: Spacing.l,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.m,
  },
  statCard: {
    flex: 0.48,
    alignItems: 'center',
    paddingVertical: Spacing.l,
  },
  statValue: {
    ...Typography.h2,
    marginTop: Spacing.s,
  },
  statLabel: {
    ...Typography.caption,
    marginTop: 4,
  },
  tipCard: {
    backgroundColor: Colors.surface,
    marginBottom: Spacing.l,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.s,
  },
  tipText: {
    ...Typography.body,
    fontStyle: 'italic',
    color: Colors.onSurface,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.m,
  },
  workoutItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  }
});
