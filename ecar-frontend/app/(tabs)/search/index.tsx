import React, { useMemo, useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { Typography } from '@/components/ui/Typography';
import { Input } from '@/components/ui/Input';
import { ProductCard } from '@/components/ui/ProductCard';
import { theme } from '@/styles/theme';
import { getPosts, getBrands } from '@/ecar-backend/services';

export default function SearchScreen() {
    const router = useRouter();
    const [query, setQuery] = useState('');
    const [filterBrand, setFilterBrand] = useState<string | null>(null);
    const [allCars, setAllCars] = useState<any[]>([]);
    const [brands, setBrands] = useState<any[]>([]);

    useEffect(() => {
        getPosts().then(setAllCars);
        getBrands().then(setBrands);
    }, []);

    const filtered = useMemo(() => {
        return allCars.filter(c => {
            if (filterBrand && c.brand !== filterBrand) return false;
            if (!query) return true;
            const q = query.toLowerCase();
            return c.name.toLowerCase().includes(q) || c.price.toLowerCase().includes(q);
        });
    }, [query, filterBrand, allCars]);

    const handlePress = (id: string) => {
        router.push({ pathname: '/(tabs)/search/car', params: { id } });
    };

    return (
        <ScreenContainer>
            <View style={styles.header}>
                <Typography variant="h1">Search</Typography>
                <Input
                    placeholder="Search for a car, brand..."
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