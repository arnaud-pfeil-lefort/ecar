import React, { useEffect } from 'react';
import { View, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '../../components/ui/ScreenContainer';
import { Typography } from '../../components/ui/Typography';
import { Button } from '../../components/ui/Button';
import { CartItem } from '../../components/ui/CartItem';
import { EmptyState } from '../../components/ui/EmptyState';
import { theme } from '../../styles/theme';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';

export default function CartScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { 
    cartItems, 
    updateQuantity, 
    removeFromCart, 
    getTotal, 
    isLoading, 
    refreshCart 
  } = useCart();

  useEffect(() => {
    refreshCart();
  }, []);

  const total = getTotal();
  const itemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleIncrement = async (id: string) => {
    const item = cartItems.find(i => i.id === id);
    if (item) {
      await updateQuantity(item.id_article, item.quantity + 1);
    }
  };

  const handleDecrement = async (id: string) => {
    const item = cartItems.find(i => i.id === id);
    if (item && item.quantity > 1) {
      await updateQuantity(item.id_article, item.quantity - 1);
    }
  };

  const handleRemove = async (id: string) => {
    const item = cartItems.find(i => i.id === id);
    if (item) {
      await removeFromCart(item.id_article);
    }
  };

  const handleCheckout = () => {
    // Proceed to checkout
    console.log('Checkout with total:', total);
  };

  if (!user) {
    return (
      <ScreenContainer>
        <View style={styles.header}>
          <Typography variant="h1">Mon Panier</Typography>
        </View>
        <EmptyState
          icon="person-outline"
          title="Connexion requise"
          message="Veuillez vous connecter pour voir votre panier."
        />
      </ScreenContainer>
    );
  }

  if (isLoading) {
    return (
      <ScreenContainer>
        <View style={styles.header}>
          <Typography variant="h1">Mon Panier</Typography>
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary_text} />
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Typography variant="h1">Mon Panier</Typography>
        <Typography variant="body" color={theme.colors.secondary_text}>
          {itemCount} {itemCount > 1 ? 'articles' : 'article'}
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
              <Typography variant="body" color={theme.colors.secondary_text}>Sous-total</Typography>
              <Typography variant="h2">{total.toLocaleString('fr-FR')} €</Typography>
            </View>
            <Button 
              title="Passer commande" 
              onPress={handleCheckout}
            />
          </View>
        </>
      ) : (
        <EmptyState
          icon="cart-outline"
          title="Votre panier est vide"
          message="Vous n'avez pas encore ajouté d'articles."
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
    paddingBottom: 100,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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