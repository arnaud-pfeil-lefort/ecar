import React from 'react';
import { View, StyleSheet, ViewProps, SafeAreaView, StatusBar, Platform } from 'react-native';
import { theme } from '../../styles/theme';

interface ScreenContainerProps extends ViewProps {
  centered?: boolean;
}

export const ScreenContainer: React.FC<ScreenContainerProps> = ({ 
  children, 
  centered, 
  style, 
  ...props 
}) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View 
        style={[
          styles.container, 
          centered && styles.centered,
          style
        ]} 
        {...props}
      >
        {children}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.primary_bg,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
