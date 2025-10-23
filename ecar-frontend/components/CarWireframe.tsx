import React from 'react';
import { Image, StyleSheet, View, Text, Dimensions } from 'react-native';
import { theme } from '@/styles/theme';

const { width, height } = Dimensions.get('window');

export type CarWireframeProps = {
  imageUri?: string;
  name: string;
  price: string;
};

export default function CarWireframe({ imageUri, name, price }: CarWireframeProps) {
  return (
    <View style={styles.wrapper}>
      <Image
        source={require('@/assets/images/porsche.png')}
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
    width: '100%',
    height: height,
    backgroundColor: theme.colors.primary_bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  infoOverlay: {
    width: '100%',
    paddingHorizontal: 24,
    paddingBottom: 50, // lifted so it doesn't go under tab bar
    position: 'absolute',
    bottom: 100, // raise overlay above bottom UI (tab bar)
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  name: {
    color: theme.colors.primary_text,
    fontFamily: theme.fonts.montserrat_bold,
    fontSize: 22,
    flex: 1,
  },
  price: {
    color: theme.colors.secondary_text,
    fontFamily: theme.fonts.montserrat_bold,
    fontSize: 22,
    marginLeft: 12,
  },
});
