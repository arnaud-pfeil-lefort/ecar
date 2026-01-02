import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { theme } from '../../styles/theme';

interface TypographyProps extends TextProps {
  variant?: 'h1' | 'h2' | 'body' | 'caption' | 'label';
  color?: string;
  center?: boolean;
}

export const Typography: React.FC<TypographyProps> = ({ 
  children, 
  variant = 'body', 
  color = theme.colors.primary_text, 
  center,
  style, 
  ...props 
}) => {
  return (
    <Text 
      style={[
        styles[variant], 
        { color, textAlign: center ? 'center' : 'left' }, 
        style
      ]} 
      {...props}
    >
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  h1: {
    fontFamily: theme.fonts.montserrat_bold,
    fontSize: 32,
    marginBottom: theme.spacing.xs,
  },
  h2: {
    fontFamily: theme.fonts.montserrat_bold,
    fontSize: 24,
    marginBottom: theme.spacing.sm,
  },
  body: {
    fontFamily: theme.fonts.montserrat_regular,
    fontSize: 16,
    lineHeight: 24,
  },
  label: {
    fontFamily: theme.fonts.montserrat_bold,
    fontSize: 14,
    marginBottom: theme.spacing.xs,
  },
  caption: {
    fontFamily: theme.fonts.montserrat_regular,
    fontSize: 12,
    color: theme.colors.secondary_text,
  },
});
