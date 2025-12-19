import React from 'react';
import { TouchableOpacity, StyleSheet, ActivityIndicator, TouchableOpacityProps } from 'react-native';
import { theme } from '../../styles/theme';
import { Typography } from './Typography';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline';
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  title, 
  variant = 'primary', 
  loading, 
  style, 
  disabled,
  ...props 
}) => {
  const getBackgroundColor = () => {
    if (disabled) return theme.colors.primary_grey;
    switch (variant) {
      case 'primary': return theme.colors.primary_red;
      case 'secondary': return theme.colors.secondary_bg;
      case 'outline': return 'transparent';
      default: return theme.colors.primary_red;
    }
  };

  const getTextColor = () => {
    if (disabled) return theme.colors.secondary_text;
    switch (variant) {
      case 'primary': return '#FFFFFF';
      case 'secondary': return theme.colors.primary_text;
      case 'outline': return theme.colors.primary_red;
      default: return '#FFFFFF';
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { 
          backgroundColor: getBackgroundColor(),
          borderColor: variant === 'outline' ? theme.colors.primary_red : 'transparent',
          borderWidth: variant === 'outline' ? 1 : 0,
        },
        style
      ]}
      disabled={disabled || loading}
      activeOpacity={0.8}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} />
      ) : (
        <Typography 
          variant="label" 
          color={getTextColor()} 
          style={styles.text}
        >
          {title}
        </Typography>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 50,
    borderRadius: theme.radii.md,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    marginVertical: theme.spacing.xs,
  },
  text: {
    marginBottom: 0, // Override label margin
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
