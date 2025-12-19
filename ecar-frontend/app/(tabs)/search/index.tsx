import React, { useMemo, useState } from 'react';
import { View, StyleSheet, FlatList, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { Typography } from '@/components/ui/Typography';
import { Input } from '@/components/ui/Input';
import { ProductCard } from '@/components/ui/ProductCard';
import { theme } from '@/styles/theme';

const ALL_CARS = [
    { id: '1', name: 'Peugeot 208', price: '19 990 €', imageUri: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1000', fuel: 'Essence', km: '45 000' },
    { id: '2', name: 'Renault Clio', price: '17 500 €', imageUri: 'https://images.unsplash.com/photo-1621007947382-bb3c3968e3bb?auto=format&fit=crop&q=80&w=1000', fuel: 'Diesel', km: '60 000' },
    { id: '3', name: 'Tesla Model 3', price: '42 990 €', imageUri: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=1000', fuel: 'Electric', km: '15 000' },
    { id: '4', name: 'BMW i3', price: '29 000 €', imageUri: 'https://images.unsplash.com/photo-1556189250-72ba954522bb?auto=format&fit=crop&q=80&w=1000', fuel: 'Electric', km: '30 000' },
    { id: '5', name: 'Volkswagen ID.3', price: '34 200 €', imageUri: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=1000', fuel: 'Electric', km: '20 000' },
];

const FILTERS = ['All', 'Electric', 'Essence', 'Diesel'];

export default function SearchScreen() {
    const router = useRouter();
    const [query, setQuery] = useState('');
    const [filterFuel, setFilterFuel] = useState<string | null>(null);

    const filtered = useMemo(() => {
        return ALL_CARS.filter(c => {
            if (filterFuel && filterFuel !== 'All' && c.fuel !== filterFuel) return false;
            if (!query) return true;
            const q = query.toLowerCase();
            return c.name.toLowerCase().includes(q) || c.price.toLowerCase().includes(q);
        });
    }, [query, filterFuel]);

    const handlePress = (id: string) => {
        router.push({ pathname: '/(tabs)/search/carModel', params: { id } });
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
                    {FILTERS.map(f => {
                        const isActive = filterFuel === f || (f === 'All' && filterFuel === null);
                        return (
                            <TouchableOpacity 
                                key={f} 
                                style={[styles.filterButton, isActive && styles.filterActive]} 
                                onPress={() => setFilterFuel(f === 'All' ? null : f)}
                            >
                                <Typography 
                                    variant="label" 
                                    color={isActive ? '#FFFFFF' : theme.colors.primary_text}
                                    style={styles.filterText}
                                >
                                    {f}
                                </Typography>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
            </View>

            <FlatList
                data={filtered}
                keyExtractor={i => i.id}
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