import React from 'react';
import { Image, StyleSheet, View, Text, Dimensions } from 'react-native';
import { theme } from '@/styles/theme';

export type CarCardCarrousselProps = {
  imageUri?: string;
  name: string;
  price: string;
};

export default function CarCardCarroussel({ imageUri, name, price }: CarCardCarrousselProps) {
  return (
    <View style={styles.wrapper}>
      <Image
        source={imageUri ? { uri: imageUri } : require('@/assets/images/porsche.png')}
        resizeMode="contain"
        style={styles.image}
      />

      <View style={styles.infoOverlay} pointerEvents="none">
        <Text style={styles.name} numberOfLines={1}>{name}</Text>
        <Text style={styles.price} numberOfLines={1}>{price}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: 140,
    height: 300,
    backgroundColor: theme.colors.primary_bg,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    //position: 'absolute',
    //top: 0,
    //left: 0,
    width: '100%',
    height: '50%',
  },
  infoOverlay: {
    //backgroundColor: 'rgba(100, 100, 100, 0.2)',
    width: '100%',
    height: 40,
    //position: 'absolute',
    // bottom: 100, // raise overlay above bottom UI (tab bar)
    // left: 0,
    // right: 0,
    flexDirection: 'column',
  },
  name: {
    color: theme.colors.primary_text,
    fontFamily: theme.fonts.montserrat_bold,
    fontSize: 12,
    flex: 1,
  },
  price: {
    color: theme.colors.secondary_text,
    fontFamily: theme.fonts.montserrat_bold,
    fontSize: 12,
  },
});
