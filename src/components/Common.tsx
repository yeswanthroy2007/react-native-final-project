import React from 'react';
import { 
  TouchableOpacity, 
  Text, 
  TextInput, 
  StyleSheet, 
  View, 
  ActivityIndicator,
  ViewStyle,
  TextStyle
} from 'react-native';
import { Colors, Spacing, Typography } from '../utils/theme';

interface ButtonProps {
  onPress: () => void;
  title: string;
  loading?: boolean;
  type?: 'primary' | 'secondary' | 'error' | 'outline';
  style?: ViewStyle;
}

export const Button = ({ onPress, title, loading, type = 'primary', style }: ButtonProps) => {
  const getBackgroundColor = () => {
    switch (type) {
      case 'primary': return Colors.primary;
      case 'secondary': return Colors.secondary;
      case 'error': return Colors.error;
      case 'outline': return 'transparent';
      default: return Colors.primary;
    }
  };

  const getTextColor = () => {
    if (type === 'outline') return Colors.primary;
    return (type === 'primary' || type === 'secondary' || type === 'error') ? '#000' : '#fff';
  };

  return (
    <TouchableOpacity 
      onPress={onPress} 
      disabled={loading}
      style={[
        styles.button, 
        { 
          backgroundColor: getBackgroundColor(), 
          borderWidth: type === 'outline' ? 1 : 0,
          borderColor: Colors.primary 
        }, 
        style
      ]}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} />
      ) : (
        <Text style={[styles.buttonText, { color: getTextColor() }]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

interface InputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'numeric' | 'email-address';
  label?: string;
  error?: string;
}

export const Input = ({ value, onChangeText, placeholder, secureTextEntry, keyboardType, label, error }: InputProps) => {
  return (
    <View style={styles.inputContainer}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput 
        style={[styles.input, error ? { borderColor: Colors.error } : null]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.textSecondary}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
      />
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

export const Card = ({ children, style }: { children: React.ReactNode, style?: ViewStyle }) => (
  <View style={[styles.card, style]}>
    {children}
  </View>
);

const styles = StyleSheet.create({
  button: {
    paddingVertical: Spacing.m,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: Spacing.s,
  },
  buttonText: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  inputContainer: {
    marginBottom: Spacing.m,
  },
  label: {
    ...Typography.caption,
    marginBottom: Spacing.xs,
    color: Colors.onBackground,
  },
  input: {
    backgroundColor: Colors.surface,
    color: Colors.onBackground,
    padding: Spacing.m,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.outline,
  },
  errorText: {
    color: Colors.error,
    fontSize: 12,
    marginTop: 4,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: Spacing.m,
    marginVertical: Spacing.s,
    borderWidth: 1,
    borderColor: Colors.outline,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});
