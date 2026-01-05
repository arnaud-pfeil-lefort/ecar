import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '../../components/ui/ScreenContainer';
import { Typography } from '../../components/ui/Typography';
import { CarCard } from '../../components/ui/CarCard';
import { EmptyState } from '../../components/ui/EmptyState';
import { theme } from '../../styles/theme';
import { getUserFavorites } from '@/ecar-backend/services';
import { useAuth } from '@/contexts/AuthContext';

export default function FavoritesScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadFavorites();
    }
  }, [user]);

  const loadFavorites = async () => {
    try {
      const data = await getUserFavorites(user?.id);
      setFavorites(data);
    } catch (error) {
      console.error('Error loading favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = (id: string) => {
    // TODO: Implémenter la suppression via l'API
    setFavorites(prev => prev.filter(item => item.post?.id !== id));
  };

  const handlePress = (id: string) => {
    router.push({ pathname: '/(tabs)/search/car', params: { id } });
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
        keyExtractor={item => `${item.id_user}-${item.id_article}`}
        renderItem={({ item }) => item.post ? (
          <CarCard
            id={item.post.id.toString()}
            name={item.post.name}
            price={item.post.price}
            image={item.post.imageUri}
            onRemove={handleRemove}
            onPress={handlePress}
          />
        ) : null}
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