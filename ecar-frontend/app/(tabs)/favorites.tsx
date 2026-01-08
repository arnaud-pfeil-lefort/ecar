import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '../../components/ui/ScreenContainer';
import { Typography } from '../../components/ui/Typography';
import { CarCard } from '../../components/ui/CarCard';
import { EmptyState } from '../../components/ui/EmptyState';
import { theme } from '../../styles/theme';
import { useAuth } from '@/contexts/AuthContext';
import { useFavorites } from '@/contexts/FavoritesContext';

export default function FavoritesScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { favoriteItems, removeFavorite, isLoading } = useFavorites();

  const handleRemove = (articleId: number) => {
    removeFavorite(articleId);
  };

  const handlePress = (id: string) => {
    router.push({ pathname: '/(tabs)/search/car', params: { id } });
  };

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Typography variant="h1">Favoris</Typography>
        <Typography variant="body" color={theme.colors.secondary_text}>
          {favoriteItems.length} voiture{favoriteItems.length > 1 ? 's' : ''} sauvegardée{favoriteItems.length > 1 ? 's' : ''}
        </Typography>
      </View>

      <FlatList
        data={favoriteItems}
        keyExtractor={item => `${item.id_user}-${item.id_article}`}
        renderItem={({ item }) => item.post ? (
          <CarCard
            id={item.post.id.toString()}
            name={item.post.name}
            price={item.post.price}
            image={item.post.imageUri}
            onRemove={() => handleRemove(item.id_article)}
            onPress={handlePress}
          />
        ) : null}
        contentContainerStyle={favoriteItems.length === 0 ? styles.emptyList : styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="heart-dislike-outline"
            title="Aucun favori"
            message="Explorez et sauvegardez vos voitures préférées ici !"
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