import React, { useState, useMemo, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, ScrollView, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { theme } from '@/styles/theme';
import { Input } from '@/components/ui/Input';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { Typography } from '@/components/ui/Typography';
import { ProductCard } from '@/components/ui/ProductCard';
import CarCardCarroussel from '@/components/car/CarCardCarroussel';
import { Ionicons } from '@expo/vector-icons';
import { getBrands, getModels, getPosts } from '@/ecar-backend/services';

const { width } = Dimensions.get('window');

export default function ModelsScreen() {
    const router = useRouter();
    const [query, setQuery] = useState('');
    const [filterBrand, setFilterBrand] = useState<string | null>(null);
    const [brands, setBrands] = useState<any[]>([]);
    const [models, setModels] = useState<any[]>([]);
    const [posts, setPosts] = useState<any[]>([]);

    useEffect(() => {
        getBrands().then(setBrands);
        getModels().then(setModels);
        getPosts().then(setPosts);
    }, []);

    const filteredCars = useMemo(() => {
        const filtered = posts.filter(c => {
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
    }, [query, filterBrand, posts]);

    const handlePress = (id: string) => {
        router.push({ pathname: '/(tabs)/models/model', params: { id } });
    };

    return (
        <ScreenContainer>
            <View style={styles.header}>
                <Typography variant="h1">Modèles</Typography>
                <Input
                    placeholder="Rechercher une voiture, un modèle..."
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
                data={filteredCars}
                keyExtractor={(item: any) => item.id.toString()}
                renderItem={({ item }) => (
                    <ProductCard
                        id={item.id}
                        name={item.name}
                        price={item.price}
                        image={item.imageUri}
                        onPress={handlePress}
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