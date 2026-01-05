import React, { useMemo, useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { Typography } from '@/components/ui/Typography';
import { Input } from '@/components/ui/Input';
import { ProductCard } from '@/components/ui/ProductCard';
import { theme } from '@/styles/theme';
import { getPosts, getBrands, createUserFavorite, getUserFavorites } from '@/ecar-backend/services';
import { useAuth } from '@/contexts/AuthContext';

type TabType = 'posts' | 'models';

export default function SearchScreen() {
    const router = useRouter();
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState<TabType>('posts');
    const [query, setQuery] = useState('');
    const [filterBrand, setFilterBrand] = useState<string | null>(null);
    const [allCars, setAllCars] = useState<any[]>([]);
    const [brands, setBrands] = useState<any[]>([]);
    const [favorites, setFavorites] = useState<number[]>([]);

    useEffect(() => {
        getPosts().then(setAllCars);
        getBrands().then(setBrands);
        if (user) {
            getUserFavorites(user.id).then(favs => {
                setFavorites(favs.map((f: any) => f.id_article));
            });
        }
    }, [user]);

    const filteredPosts = useMemo(() => {
        return allCars.filter(c => {
            if (filterBrand && c.brand !== filterBrand) return false;
            if (!query) return true;
            const q = query.toLowerCase();
            return c.name?.toLowerCase().includes(q) || c.price?.toLowerCase().includes(q);
        });
    }, [query, filterBrand, allCars]);

    const filteredModels = useMemo(() => {
        const filtered = allCars.filter(c => {
            if (filterBrand && c.brand !== filterBrand) return false;
            if (!query) return true;
            const q = query.toLowerCase();
            return c.name?.toLowerCase().includes(q) || c.title?.toLowerCase().includes(q);
        });

        // Ne garder qu'un seul post par modèle
        const uniqueModels = new Map();
        filtered.forEach(car => {
            if (!uniqueModels.has(car.model)) {
                uniqueModels.set(car.model, car);
            }
        });
        
        return Array.from(uniqueModels.values());
    }, [query, filterBrand, allCars]);

    const filtered = activeTab === 'posts' ? filteredPosts : filteredModels;

    const handlePress = (id: string) => {
        if (activeTab === 'posts') {
            router.push({ pathname: '/(tabs)/search/car', params: { id } });
        } else {
            router.push({ pathname: '/(tabs)/search/model', params: { id } });
        }
    };

    const handleFavoritePress = async (postId: string) => {
        if (!user) {
            Alert.alert('Erreur', 'Vous devez être connecté pour ajouter aux favoris');
            return;
        }

        const post = allCars.find(c => c.id.toString() === postId);
        if (!post || !post.id_article) {
            Alert.alert('Erreur', 'Article introuvable');
            return;
        }

        const articleId = post.id_article;
        const isFavorite = favorites.includes(articleId);

        if (isFavorite) {
            // TODO: Implémenter la suppression
            Alert.alert('Info', 'La suppression des favoris sera bientôt disponible');
        } else {
            try {
                await createUserFavorite(user.id, articleId);
                setFavorites([...favorites, articleId]);
                Alert.alert('Succès', 'Ajouté aux favoris');
            } catch (error) {
                Alert.alert('Erreur', 'Impossible d\'ajouter aux favoris');
            }
        }
    };

    return (
        <ScreenContainer>
            <View style={styles.header}>
                <Typography variant="h1">Search</Typography>
                
                {/* Tabs */}
                <View style={styles.tabsContainer}>
                    <TouchableOpacity 
                        style={[styles.tab, activeTab === 'posts' && styles.tabActive]}
                        onPress={() => setActiveTab('posts')}
                    >
                        <Typography 
                            variant="label" 
                            color={activeTab === 'posts' ? theme.colors.primary_bg : theme.colors.primary_text}
                            style={styles.tabText}
                        >
                            Voitures
                        </Typography>
                    </TouchableOpacity>
                    <TouchableOpacity 
                        style={[styles.tab, activeTab === 'models' && styles.tabActive]}
                        onPress={() => setActiveTab('models')}
                    >
                        <Typography 
                            variant="label" 
                            color={activeTab === 'models' ? theme.colors.primary_bg : theme.colors.primary_text}
                            style={styles.tabText}
                        >
                            Modèles
                        </Typography>
                    </TouchableOpacity>
                </View>

                <Input
                    placeholder={activeTab === 'posts' ? "Rechercher une voiture..." : "Rechercher un modèle..."}
                    value={query}
                    onChangeText={setQuery}
                    style={styles.searchInput}
                />
            </View>

            <View style={styles.filtersContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtersContent}>
                    <TouchableOpacity 
                        style={[styles.filterButton, !filterBrand && styles.filterActive]} 
                        onPress={() => setFilterBrand(null)}
                    >
                        <Typography 
                            variant="label" 
                            color={!filterBrand ? '#FFFFFF' : theme.colors.primary_text}
                            style={styles.filterText}
                        >
                            Tous
                        </Typography>
                    </TouchableOpacity>
                    {brands.map(brand => {
                        const isActive = filterBrand === brand.name;
                        return (
                            <TouchableOpacity 
                                key={brand.id} 
                                style={[styles.filterButtonWithLogo, isActive && styles.filterActive]} 
                                onPress={() => setFilterBrand(brand.name)}
                            >
                                {brand.logo && (
                                    <Image 
                                        source={{ uri: brand.logo }} 
                                        style={styles.brandLogo} 
                                        resizeMode="contain" 
                                    />
                                )}
                                <Typography 
                                    variant="label" 
                                    color={isActive ? '#FFFFFF' : theme.colors.primary_text}
                                    style={styles.filterText}
                                >
                                    {brand.name}
                                </Typography>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
            </View>

            <FlatList
                data={filtered}
                keyExtractor={(item: any) => item.id.toString()}
                renderItem={({ item }) => (
                    <ProductCard
                        id={item.id.toString()}
                        name={item.name}
                        price={item.price}
                        image={item.imageUri}
                        onPress={handlePress}
                        onFavoritePress={activeTab === 'posts' ? handleFavoritePress : undefined}
                        isFavorite={activeTab === 'posts' ? favorites.includes(item.id_article) : undefined}
                    />
                )}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                numColumns={2}
                columnWrapperStyle={styles.columnWrapper}
            />
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    header: {
        marginBottom: theme.spacing.md,
    },
    tabsContainer: {
        flexDirection: 'row',
        gap: theme.spacing.sm,
        marginTop: theme.spacing.md,
        marginBottom: theme.spacing.md,
    },
    tab: {
        flex: 1,
        paddingVertical: theme.spacing.sm,
        paddingHorizontal: theme.spacing.md,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: theme.colors.primary_grey,
        backgroundColor: 'transparent',
        alignItems: 'center',
    },
    tabActive: {
        backgroundColor: theme.colors.primary_text,
        borderColor: theme.colors.primary_text,
    },
    tabText: {
        marginBottom: 0,
    },
    searchInput: {
        marginBottom: 0,
    },
    filtersContainer: {
        marginBottom: theme.spacing.lg,
    },
    filtersContent: {
        gap: theme.spacing.sm,
    },
    filterButton: {
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.xs,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: theme.colors.primary_grey,
        backgroundColor: 'transparent',
    },
    filterButtonWithLogo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.xs,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: theme.colors.primary_grey,
        backgroundColor: 'transparent',
    },
    brandLogo: {
        width: 20,
        height: 20,
    },
    filterActive: {
        backgroundColor: theme.colors.primary_red,
        borderColor: theme.colors.primary_red,
    },
    filterText: {
        marginBottom: 0,
    },
    listContent: {
        paddingBottom: theme.spacing.xl,
    },
    columnWrapper: {
        gap: theme.spacing.md,
    },
});