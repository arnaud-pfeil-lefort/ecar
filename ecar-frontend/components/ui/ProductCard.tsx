import React from 'react';
import { View, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../styles/theme';
import { Typography } from './Typography';

interface ProductCardProps {
  id: string;
  name: string;
  price: string | number;
  image: string;
  onPress: (id: string) => void;
  onFavoritePress?: (id: string) => void;
  isFavorite?: boolean;
  width?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ 
  id, 
  name, 
  price, 
  image, 
  onPress,
  onFavoritePress,
  isFavorite = false,
  width 
}) => {
  const displayPrice = typeof price === 'number' ? `${price.toLocaleString()} €` : price;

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
        <View style={styles.textContainer}>
          <Typography variant="label" numberOfLines={2} style={styles.name}>{name}</Typography>
          <Typography variant="h3" color={theme.colors.primary_red} style={styles.price}>
            {displayPrice}
          </Typography>
        </View>
        {onFavoritePress && (
          <TouchableOpacity 
            style={styles.favoriteButton}
            onPress={(e) => {
              e.stopPropagation();
              onFavoritePress(id);
            }}
            activeOpacity={0.7}
          >
            <Ionicons 
              name={isFavorite ? "heart" : "heart-outline"} 
              size={24} 
              color={isFavorite ? theme.colors.primary_red : "#6B7280"} 
            />
          </TouchableOpacity>
        )}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
    gap: 4,
    paddingRight: theme.spacing.sm,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 18,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  favoriteButton: {
    padding: 4,
  },
});
