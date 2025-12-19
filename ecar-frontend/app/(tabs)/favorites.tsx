import React, { useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '../../components/ui/ScreenContainer';
import { Typography } from '../../components/ui/Typography';
import { CarCard } from '../../components/ui/CarCard';
import { EmptyState } from '../../components/ui/EmptyState';
import { theme } from '../../styles/theme';

// Mock data
const MOCK_FAVORITES = [
  { id: '1', name: 'Tesla Model S Plaid', price: 129990, image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1000&auto=format&fit=crop' },
  { id: '2', name: 'Porsche Taycan Turbo S', price: 185000, image: 'https://images.unsplash.com/photo-1503376763036-066120622c74?q=80&w=1000&auto=format&fit=crop' },
  { id: '3', name: 'Audi e-tron GT', price: 104900, image: 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?q=80&w=1000&auto=format&fit=crop' },
];

export default function FavoritesScreen() {
  const router = useRouter();
  const [favorites, setFavorites] = useState(MOCK_FAVORITES);

  const handleRemove = (id: string) => {
    setFavorites(prev => prev.filter(item => item.id !== id));
  };

  const handlePress = (id: string) => {
    // Navigate to details
    console.log('Navigate to car', id);
  };

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Typography variant="h1">Favorites</Typography>
        <Typography variant="body" color={theme.colors.secondary_text}>
          {favorites.length} {favorites.length === 1 ? 'car' : 'cars'} saved
        </Typography>
      </View>

      <FlatList
        data={favorites}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <CarCard
            id={item.id}
            name={item.name}
            price={item.price}
            image={item.image}
            onRemove={handleRemove}
            onPress={handlePress}
          />
        )}
        contentContainerStyle={favorites.length === 0 ? styles.emptyList : styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="heart-dislike-outline"
            title="No Favorites Yet"
            message="Start exploring and save your dream cars here!"
          />
        }
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: theme.spacing.lg,
  },
  list: {
    paddingBottom: theme.spacing.xl,
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
  },
});