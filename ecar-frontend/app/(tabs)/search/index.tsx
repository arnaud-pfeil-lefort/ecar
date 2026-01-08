import React, { useMemo, useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, ScrollView, TouchableOpacity, Image, Alert, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { Typography } from '@/components/ui/Typography';
import { Input } from '@/components/ui/Input';
import { ProductCard } from '@/components/ui/ProductCard';
import { theme } from '@/styles/theme';
import { getPosts, getBrands } from '@/ecar-backend/services';
import { useAuth } from '@/contexts/AuthContext';
import { useFavorites } from '@/contexts/FavoritesContext';
import { Ionicons } from '@expo/vector-icons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

type TabType = 'posts' | 'models';

export default function SearchScreen() {
    const router = useRouter();
    const { user } = useAuth();
    const { favorites, addFavorite, removeFavorite, isFavorite: checkIsFavorite } = useFavorites();
    const [activeTab, setActiveTab] = useState<TabType>('posts');
    const [query, setQuery] = useState('');
    const [filterBrand, setFilterBrand] = useState<string | null>(null);
    const [allCars, setAllCars] = useState<any[]>([]);
    const [brands, setBrands] = useState<any[]>([]);

    useEffect(() => {
        getPosts().then(setAllCars);
        getBrands().then(setBrands);
    }, []);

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
        
        if (checkIsFavorite(articleId)) {
            await removeFavorite(articleId);
        } else {
            await addFavorite(articleId);
        }
    };

    return (

        <ScreenContainer>
            <View style={styles.header}>
                <Typography variant="h1">Rechercher</Typography>
                
                {/* Search Input with icon */}
                <View style={styles.searchContainer}>
                    <Ionicons name="search" size={20} color={theme.colors.secondary_text} style={styles.searchIcon} />
                    <Input
                        placeholder={activeTab === 'posts' ? "Rechercher une voiture..." : "Rechercher un modèle..."}
                        value={query}
                        onChangeText={setQuery}
                        style={styles.searchInput}
                    />
                </View>

                {/* Tabs - Pill style */}
                <View style={styles.tabsContainer}>
                    <TouchableOpacity 
                        style={[styles.tab, activeTab === 'posts' && styles.tabActive]}
                        onPress={() => setActiveTab('posts')}
                    >
                        <Typography 
                            variant="body" 
                            color={activeTab === 'posts' ? '#FFFFFF' : theme.colors.secondary_text}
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
                            variant="body" 
                            color={activeTab === 'models' ? '#FFFFFF' : theme.colors.secondary_text}
                            style={styles.tabText}
                        >
                            Modèles
                        </Typography>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Brand Filters - Chips style */}
            <View style={styles.filtersContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtersContent}>
                    <TouchableOpacity 
                        style={[styles.filterChip, !filterBrand && styles.filterChipActive]} 
                        onPress={() => setFilterBrand(null)}
                    >
                        <Typography 
                            variant="body" 
                            color={!filterBrand ? '#FFFFFF' : theme.colors.secondary_text}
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
                                style={[styles.filterChip, isActive && styles.filterChipActive]} 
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
                                    variant="body" 
                                    color={isActive ? '#FFFFFF' : theme.colors.secondary_text}
                                    style={styles.filterText}
                                >
                                    {brand.name}
                                </Typography>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
            </View>

            {/* Results count */}
            <View style={styles.resultsHeader}>
                <Typography variant="body" color={theme.colors.secondary_text}>
                    {filtered.length} résultat{filtered.length > 1 ? 's' : ''}
                </Typography>
            </View>

            <FlatList
                data={filtered}
                keyExtractor={(item: any) => item.id.toString()}
                renderItem={({ item }) => (
                    <ProductCard
                        id={item.id.toString()}
                        type={activeTab === 'posts' ? 'post' : 'model'}
                        name={item.name}
                        price={item.price}
                        image={item.imageUri}
                        onPress={handlePress}
                        onFavoritePress={activeTab === 'posts' ? handleFavoritePress : undefined}
                        isFavorite={activeTab === 'posts' ? checkIsFavorite(item.id_article) : undefined}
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
        marginBottom: theme.spacing.sm,
    },
    searchContainer: {
        position: 'relative',
        marginTop: theme.spacing.md,
    },
    searchIcon: {
        position: 'absolute',
        left: 14,
        top: 14,
        zIndex: 1,
    },
    searchInput: {
        paddingLeft: 44,
        marginBottom: 0,
    },
    tabsContainer: {
        flexDirection: 'row',
        gap: 8,
        marginTop: theme.spacing.md,
        backgroundColor: theme.colors.secondary_bg,
        borderRadius: 25,
        padding: 4,
    },
    tab: {
        flex: 1,
        paddingVertical: 10,
        paddingHorizontal: theme.spacing.md,
        borderRadius: 22,
        backgroundColor: 'transparent',
        alignItems: 'center',
    },
    tabActive: {
        backgroundColor: theme.colors.primary_text,
    },
    tabText: {
        fontSize: 14,
        fontFamily: theme.fonts.montserrat_regular,
    },
    filtersContainer: {
        marginBottom: theme.spacing.md,
    },
    filtersContent: {
        gap: 8,
        paddingVertical: 4,
    },
    filterChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: theme.colors.secondary_bg,
    },
    filterChipActive: {
        backgroundColor: theme.colors.primary_text,
    },
    brandLogo: {
        width: 18,
        height: 18,
    },
    filterText: {
        fontSize: 13,
        fontFamily: theme.fonts.montserrat_regular,
    },
    resultsHeader: {
        marginBottom: theme.spacing.sm,
    },
    listContent: {
        paddingBottom: theme.spacing.xl,
    },
    columnWrapper: {
        gap: 12,
    },
});