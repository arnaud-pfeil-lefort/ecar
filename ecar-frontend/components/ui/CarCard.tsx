import React from 'react';
import { View, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../styles/theme';
import { Typography } from './Typography';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface CarCardProps {
  id: string;
  name: string;
  price: number | string;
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
  const displayPrice = typeof price === 'number' ? `${price.toLocaleString()} €` : price;

  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={() => onPress(id)}
      activeOpacity={0.7}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: image }} style={styles.image} resizeMode="cover" />
        {/* Remove button overlay */}
        <TouchableOpacity 
          style={styles.removeButton}
          onPress={(e) => {
            e.stopPropagation();
            onRemove(id);
          }}
          activeOpacity={0.8}
        >
          <Ionicons name="heart" size={18} color={theme.colors.primary_red} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.content}>
        <Typography variant="body" numberOfLines={1} style={styles.name}>{name}</Typography>
        <Typography variant="label" color={theme.colors.primary_text} style={styles.price}>
          {displayPrice}
        </Typography>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 12,
    padding: 12,
    alignItems: 'center',
  },
  imageContainer: {
    width: 100,
    height: 80,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: theme.colors.secondary_bg,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  removeButton: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
    gap: 4,
  },
  name: {
    fontSize: 15,
    fontFamily: theme.fonts.montserrat_regular,
    color: theme.colors.primary_text,
  },
  price: {
    fontSize: 16,
    fontFamily: theme.fonts.montserrat_bold,
  },
});
