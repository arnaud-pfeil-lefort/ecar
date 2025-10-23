import React from 'react';
import { Image, StyleSheet, View, Text, Dimensions } from 'react-native';
import { theme } from '@/styles/theme';

const { width, height } = Dimensions.get('window');

export type CarWireframeProps = {
  imageUri: string;
  name: string;
  price: string; // formatted string for now, e.g. "25 990 €"
};

export default function CarWireframe({ imageUri, name, price }: CarWireframeProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.imageHolder}>
        <Image
          source={{ uri: imageUri }}
          resizeMode="contain"
          style={styles.image}
        />
      </View>
      <View style={styles.infoRow}>
        <Text style={styles.name} numberOfLines={1}>{name}</Text>
        <Text style={styles.price} numberOfLines={1}>{price}</Text>
      </View>
    </View>
  );
}

const IMAGE_MAX_WIDTH = Math.min(width * 0.9, 480);
const IMAGE_MAX_HEIGHT = height * 0.45;

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  imageHolder: {
    width: IMAGE_MAX_WIDTH,
    height: IMAGE_MAX_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  infoRow: {
    width: IMAGE_MAX_WIDTH,
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: {
    color: theme.colors.primary_text,
    fontSize: 20,
    fontWeight: '700',
    maxWidth: '60%',
  },
  price: {
    color: theme.colors.secondary_text,
    fontSize: 20,
    fontWeight: '700',
  },
});
