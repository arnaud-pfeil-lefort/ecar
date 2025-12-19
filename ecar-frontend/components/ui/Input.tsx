import React from 'react';
import { TextInput, StyleSheet, View, TextInputProps } from 'react-native';
import { theme } from '../../styles/theme';
import { Typography } from './Typography';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ 
  label, 
  error, 
  style, 
  ...props 
}) => {
  return (
    <View style={styles.container}>
      {label && <Typography variant="label">{label}</Typography>}
      <TextInput
        style={[
          styles.input,
          error ? styles.inputError : null,
          style
        ]}
        placeholderTextColor={theme.colors.secondary_text}
        {...props}
      />
      {error && (
        <Typography variant="caption" color={theme.colors.primary_red} style={styles.errorText}>
          {error}
        </Typography>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
    width: '100%',
  },
  input: {
    height: 50,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: theme.radii.md,
    paddingHorizontal: theme.spacing.md,
    fontFamily: theme.fonts.montserrat_regular,
    fontSize: 16,
    color: theme.colors.primary_text,
  },
  inputError: {
    borderColor: theme.colors.primary_red,
  },
  errorText: {
    marginTop: theme.spacing.xs,
  },
});
