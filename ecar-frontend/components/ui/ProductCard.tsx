import React from 'react';
import { View, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import { theme } from '../../styles/theme';
import { Typography } from './Typography';

interface ProductCardProps {
  id: string;
  name: string;
  price: string | number;
  image: string;
  onPress: (id: string) => void;
  width?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ 
  id, 
  name, 
  price, 
  image, 
  onPress,
  width 
}) => {
  const displayPrice = typeof price === 'number' ? `$${price.toLocaleString()}` : price;

  return (
    <TouchableOpacity 
      style={[styles.container, width ? { width } : null]} 
      onPress={() => onPress(id)}
      activeOpacity={0.9}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: image }} style={styles.image} resizeMode="cover" />
      </View>
      
      <View style={styles.content}>
        <Typography variant="label" numberOfLines={1}>{name}</Typography>
        <Typography variant="body" color={theme.colors.primary_red}>
          {displayPrice}
        </Typography>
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
    flex: 1,
  },
  imageContainer: {
    height: 140,
    backgroundColor: theme.colors.secondary_bg,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  content: {
    padding: theme.spacing.md,
  },
});
