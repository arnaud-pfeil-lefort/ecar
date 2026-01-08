import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { theme } from '@/styles/theme';
import { Typography } from '../ui/Typography';
import { LinearGradient } from 'expo-linear-gradient';

export type CarCardCarrousselProps = {
  imageUri?: string;
  name: string;
  price: string | number;
  width?: number;
};

export default function CarCardCarroussel({ imageUri, name, price, width }: CarCardCarrousselProps) {
  const displayPrice = typeof price === 'number' ? `${price.toLocaleString()} €` : price;

  return (
    <View style={[styles.wrapper, width ? { width } : null]}>
      <Image
        source={imageUri ? { uri: imageUri } : require('@/assets/images/porsche.png')}
        resizeMode="cover"
        style={styles.image}
      />
      
      {/* Gradient overlay for text readability */}
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.7)']}
        style={styles.gradient}
      />
      
      {/* Info overlay at bottom */}
      <View style={styles.infoOverlay}>
        <Typography variant="body" numberOfLines={1} style={styles.name}>{name}</Typography>
        <Typography variant="label" style={styles.price}>
          {displayPrice}
        </Typography>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: 240,
    height: 160,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: theme.colors.secondary_bg,
  },
  image: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '60%',
  },
  infoOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 14,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 14,
    fontFamily: theme.fonts.montserrat_regular,
    marginBottom: 2,
  },
  price: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: theme.fonts.montserrat_bold,
  },
});

