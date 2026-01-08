import React from 'react';
import { View, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../styles/theme';
import { Typography } from './Typography';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = (SCREEN_WIDTH - 48) / 2; // 2 columns with padding

interface ProductCardProps {
  id: string;
  type: 'post' | 'model';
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
  type,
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
      style={[styles.container, width ? { width } : { width: CARD_WIDTH }]} 
      onPress={() => onPress(id)}
      activeOpacity={0.7}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: image }} style={styles.image} resizeMode="cover" />
        {onFavoritePress && (
          <TouchableOpacity 
            style={styles.favoriteButton}
            onPress={(e) => {
              e.stopPropagation();
              onFavoritePress(id);
            }}
            activeOpacity={0.8}
          >
            <Ionicons 
              name={isFavorite ? "heart" : "heart-outline"} 
              size={20} 
              color={isFavorite ? theme.colors.primary_red : "#FFFFFF"} 
            />
          </TouchableOpacity>
        )}
      </View>
      
      <View style={styles.content}>
        <Typography variant="body" numberOfLines={1} style={styles.name}>{name}</Typography>
        {type === 'post' && (
          <Typography variant="label" color={theme.colors.primary_text} style={styles.price}>
            {displayPrice}
          </Typography>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
    flex: 1,
    maxWidth: CARD_WIDTH,
  },
  imageContainer: {
    height: 160,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: theme.colors.secondary_bg,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    paddingTop: 10,
    paddingHorizontal: 2,
    gap: 2,
  },
  name: {
    fontSize: 13,
    fontFamily: theme.fonts.montserrat_regular,
    color: theme.colors.primary_text,
    lineHeight: 18,
  },
  price: {
    fontSize: 14,
    fontFamily: theme.fonts.montserrat_bold,
  },
});
