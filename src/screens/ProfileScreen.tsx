import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { Colors, Spacing, Typography } from '../utils/theme';
import { Button, Card } from '../components/Common';
import { User, Mail, Shield } from 'lucide-react-native';

import { Image } from 'react-native';

export const ProfileScreen = () => {
  const { user, logout } = useAuth();
  
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image 
          source={{ uri: 'https://ui-avatars.com/api/?name=' + (user?.email?.split('@')[0] || 'User') + '&background=random&size=150' }}
          style={{ width: 100, height: 100, borderRadius: 50, marginBottom: Spacing.m }}
        />
        <Text style={[Typography.h2]}>{user?.email?.split('@')[0] || 'User'}</Text>
      </View>

      <Card style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Mail size={20} color={Colors.textSecondary} />
          <View style={styles.infoText}>
            <Text style={Typography.caption}>Email</Text>
            <Text style={Typography.body}>{user?.email}</Text>
          </View>
        </View>
        <View style={styles.infoRow}>
          <Shield size={20} color={Colors.textSecondary} />
          <View style={styles.infoText}>
            <Text style={Typography.caption}>User ID</Text>
            <Text style={Typography.body}>{user?.uid}</Text>
          </View>
        </View>
      </Card>

      <Button title="Logout" type="error" onPress={logout} style={styles.logoutButton} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: Spacing.m,
  },
  header: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  infoCard: {
    padding: Spacing.m,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.m,
  },
  infoText: {
    marginLeft: Spacing.l,
  },
  logoutButton: {
    marginTop: 'auto',
    marginBottom: Spacing.xl,
  }
});
