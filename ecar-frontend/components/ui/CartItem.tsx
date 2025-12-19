import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { theme } from '../../styles/theme';
import { Typography } from './Typography';
import { IconButton } from './IconButton';

interface CartItemProps {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onRemove: (id: string) => void;
}

export const CartItem: React.FC<CartItemProps> = ({ 
  id, 
  name, 
  price, 
  image, 
  quantity,
  onIncrement,
  onDecrement,
  onRemove
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: image }} style={styles.image} resizeMode="cover" />
      </View>
      
      <View style={styles.content}>
        <View style={styles.header}>
          <Typography variant="label" numberOfLines={1} style={styles.name}>{name}</Typography>
          <IconButton 
            icon="trash-outline" 
            color={theme.colors.secondary_text} 
            size={20}
            onPress={() => onRemove(id)} 
          />
        </View>
        
        <Typography variant="body" color={theme.colors.primary_red} style={styles.price}>
          ${price.toLocaleString()}
        </Typography>
        
        <View style={styles.controls}>
          <IconButton 
            icon="remove-circle-outline" 
            size={28} 
            color={quantity <= 1 ? theme.colors.primary_grey : theme.colors.primary_text}
            onPress={() => quantity > 1 && onDecrement(id)} 
          />
          <Typography variant="body" style={styles.quantity}>{quantity}</Typography>
          <IconButton 
            icon="add-circle-outline" 
            size={28} 
            onPress={() => onIncrement(id)} 
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: theme.radii.md,
    marginBottom: theme.spacing.md,
    padding: theme.spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  imageContainer: {
    width: 80,
    height: 80,
    borderRadius: theme.radii.sm,
    backgroundColor: theme.colors.secondary_bg,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  content: {
    flex: 1,
    marginLeft: theme.spacing.md,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  name: {
    flex: 1,
    marginRight: theme.spacing.xs,
  },
  price: {
    marginBottom: theme.spacing.xs,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
  },
  quantity: {
    marginHorizontal: theme.spacing.sm,
    minWidth: 20,
    textAlign: 'center',
  },
});
