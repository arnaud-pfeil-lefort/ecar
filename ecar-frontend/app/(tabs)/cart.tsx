import React, { useState, useMemo } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '../../components/ui/ScreenContainer';
import { Typography } from '../../components/ui/Typography';
import { Button } from '../../components/ui/Button';
import { CartItem } from '../../components/ui/CartItem';
import { EmptyState } from '../../components/ui/EmptyState';
import { theme } from '../../styles/theme';

// Mock data
const MOCK_CART = [
  { id: '1', name: 'Tesla Wall Connector', price: 400, image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=1000&auto=format&fit=crop', quantity: 1 },
  { id: '2', name: 'All-Weather Interior Liners', price: 225, image: 'https://images.unsplash.com/photo-1600661653561-629509216228?q=80&w=1000&auto=format&fit=crop', quantity: 2 },
];

export default function CartScreen() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState(MOCK_CART);

  const total = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }, [cartItems]);

  const handleIncrement = (id: string) => {
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const handleDecrement = (id: string) => {
    setCartItems(prev => prev.map(item => 
      item.id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item
    ));
  };

  const handleRemove = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    // Proceed to checkout
    console.log('Checkout');
  };

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Typography variant="h1">My Cart</Typography>
        <Typography variant="body" color={theme.colors.secondary_text}>
          {cartItems.reduce((acc, item) => acc + item.quantity, 0)} items
        </Typography>
      </View>

      {cartItems.length > 0 ? (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <CartItem
                id={item.id}
                name={item.name}
                price={item.price}
                image={item.image}
                quantity={item.quantity}
                onIncrement={handleIncrement}
                onDecrement={handleDecrement}
                onRemove={handleRemove}
              />
            )}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          />

          <View style={styles.footer}>
            <View style={styles.summaryRow}>
              <Typography variant="body" color={theme.colors.secondary_text}>Subtotal</Typography>
              <Typography variant="h2">${total.toLocaleString()}</Typography>
            </View>
            <Button 
              title="Checkout" 
              onPress={handleCheckout}
            />
          </View>
        </>
      ) : (
        <EmptyState
          icon="cart-outline"
          title="Your Cart is Empty"
          message="Looks like you haven't added anything yet."
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: theme.spacing.lg,
  },
  list: {
    paddingBottom: 100, // Space for footer
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: theme.colors.primary_bg,
    padding: theme.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: theme.colors.primary_grey,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
});