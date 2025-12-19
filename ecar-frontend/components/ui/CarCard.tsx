import React from 'react';
import { View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { theme } from '../../styles/theme';
import { Typography } from './Typography';
import { IconButton } from './IconButton';

interface CarCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  onRemove: (id: string) => void;
  onPress: (id: string) => void;
}

export const CarCard: React.FC<CarCardProps> = ({ 
  id, 
  name, 
  price, 
  image, 
  onRemove,
  onPress 
}) => {
  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={() => onPress(id)}
      activeOpacity={0.9}
    >
      <View style={styles.imageContainer}>
        {/* In a real app, use a proper image component with fallback */}
        <Image source={{ uri: image }} style={styles.image} resizeMode="cover" />
      </View>
      
      <View style={styles.content}>
        <View style={styles.info}>
          <Typography variant="label" numberOfLines={1}>{name}</Typography>
          <Typography variant="body" color={theme.colors.primary_red}>
            ${price.toLocaleString()}
          </Typography>
        </View>
        
        <IconButton 
          icon="heart" 
          color={theme.colors.primary_red} 
          onPress={() => onRemove(id)} 
        />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: theme.radii.md,
    marginBottom: theme.spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    overflow: 'hidden',
  },
  imageContainer: {
    height: 150,
    backgroundColor: theme.colors.secondary_bg,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  content: {
    padding: theme.spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  info: {
    flex: 1,
    marginRight: theme.spacing.sm,
  },
});
