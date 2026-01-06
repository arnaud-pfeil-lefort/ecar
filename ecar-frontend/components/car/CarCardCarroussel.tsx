import React from 'react';
import { Image, StyleSheet, View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { theme } from '@/styles/theme';
import { Typography } from '../ui/Typography';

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
        <View style={styles.imageContainer}>
            <Image
                source={imageUri ? { uri: imageUri } : require('@/assets/images/porsche.png')}
                resizeMode="cover"
                style={styles.image}
            />
        </View>

        <View style={styles.infoContainer}>
            <Typography variant="label" numberOfLines={1} style={styles.name}>{name}</Typography>
            <Typography variant="label" color={theme.colors.primary_red} style={styles.price}>
                {displayPrice}
            </Typography>
        </View>

    </View>
  );
}


const styles = StyleSheet.create({
  wrapper: {
    width: 240,
    height: 180,
    backgroundColor: theme.colors.primary_bg,
    borderRadius: theme.radii.md,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
    borderWidth: 1,
    borderColor: theme.colors.primary_grey,
  },
  imageContainer: {
    height: 110,
    width: '100%',
    backgroundColor: theme.colors.secondary_bg,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  infoContainer: {
    padding: theme.spacing.sm,
    justifyContent: 'center',
    gap: 8,
  },
  name: {
  },

  price: {
    fontSize: 14,
  }
});

