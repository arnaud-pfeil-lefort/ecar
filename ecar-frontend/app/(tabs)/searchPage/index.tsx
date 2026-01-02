import React, { useMemo, useState } from 'react';
import { View, StyleSheet, FlatList, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { Typography } from '@/components/ui/Typography';
import { Input } from '@/components/ui/Input';
import { ProductCard } from '@/components/ui/ProductCard';
import CarCardCarroussel from '@/components/car/CarCardCarroussel';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '@/styles/theme';

const ALL_CARS = [
    { id: '1', name: 'Peugeot 208', price: '19 990 €', imageUri: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1000', fuel: 'Essence', km: '45 000' },
    { id: '2', name: 'Renault Clio', price: '17 500 €', imageUri: 'https://images.unsplash.com/photo-1621007947382-bb3c3968e3bb?auto=format&fit=crop&q=80&w=1000', fuel: 'Diesel', km: '60 000' },
    { id: '3', name: 'Tesla Model 3', price: '42 990 €', imageUri: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=1000', fuel: 'Electric', km: '15 000' },
    { id: '4', name: 'BMW i3', price: '29 000 €', imageUri: 'https://images.unsplash.com/photo-1556189250-72ba954522bb?auto=format&fit=crop&q=80&w=1000', fuel: 'Electric', km: '30 000' },
    { id: '5', name: 'Volkswagen ID.3', price: '34 200 €', imageUri: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=1000', fuel: 'Electric', km: '20 000' },
];

const FILTERS = ['All', 'Electric', 'Essence', 'Diesel'];

const BRANDS = [
    { id: '1', name: 'Porsche' },
    { id: '2', name: 'Tesla' },
    { id: '3', name: 'BMW' },
    { id: '4', name: 'Mercedes' },
    { id: '5', name: 'Audi' },
];

export default function SearchScreen() {
    const router = useRouter();
    const [query, setQuery] = useState('');
    const [filterFuel, setFilterFuel] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<'models' | 'annonces'>('models');

    const filteredCars = useMemo(() => {
        return ALL_CARS.filter(c => {
            if (filterFuel && filterFuel !== 'All' && c.fuel !== filterFuel) return false;
            if (!query) return true;
            const q = query.toLowerCase();
            return c.name.toLowerCase().includes(q) || c.price.toLowerCase().includes(q);
        });
    }, [query, filterFuel]);

    const handlePress = (id: string, type: 'models' | 'annonces' = 'models') => {
        if (type === 'models') {
            router.push({ pathname: '/(tabs)/searchPage/carModel', params: { id } });
        } else {
            router.push({ pathname: '/(tabs)/searchPage/car', params: { id } });
        }
    };

    return (
        <ScreenContainer>
            <View style={styles.header}>
                <Typography variant="h1">Rechercher</Typography>
                <Input
                    placeholder="Search for a car, brand..."
                    value={query}
                    onChangeText={setQuery}
                    style={styles.searchInput}
                />

                <View style={styles.tabsContainer}>
                    <TouchableOpacity
                        style={[styles.tabButton, activeTab === 'models' && styles.tabActive]}
                        onPress={() => setActiveTab('models')}
                    >
                        <Typography variant="label" color={activeTab === 'models' ? '#FFFFFF' : theme.colors.primary_text} style={styles.tabText}>
                            Modèles
                        </Typography>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.tabButton, activeTab === 'annonces' && styles.tabActive]}
                        onPress={() => setActiveTab('annonces')}
                    >
                        <Typography variant="label" color={activeTab === 'annonces' ? '#FFFFFF' : theme.colors.primary_text} style={styles.tabText}>
                            Annonces
                        </Typography>
                    </TouchableOpacity>
                </View>
            </View>

            {activeTab === 'models' ? (
                <>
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
                        data={filteredCars}
                        keyExtractor={i => i.id}
                        renderItem={({ item }) => (
                            <ProductCard
                                id={item.id}
                                name={item.name}
                                price={item.price}
                                image={item.imageUri}
                                onPress={() => handlePress(item.id, 'models')}
                            />
                        )}
                        contentContainerStyle={styles.listContent}
                        showsVerticalScrollIndicator={false}
                        numColumns={2}
                        columnWrapperStyle={styles.columnWrapper}
                    />
                </>
            ) : (
                <>
                    <View style={styles.annonceHeader}>
                        <View style={styles.searchContainer}>
                            <Input
                                placeholder="Rechercher une annonce ou un modèle..."
                                value={query}
                                onChangeText={setQuery}
                                style={styles.searchInputAnn}
                            />
                            <View style={styles.searchIcon}>
                                <Ionicons name="search" size={20} color={theme.colors.secondary_text} />
                            </View>
                        </View>

                        <View style={styles.section}>
                            <View style={styles.sectionHeader}>
                                <Typography variant="h2">Par Marque</Typography>
                                <TouchableOpacity><Typography variant="label" color={theme.colors.secondary_text}>Voir tout</Typography></TouchableOpacity>
                            </View>

                            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.brandsScroll}>
                                {BRANDS.map(brand => (
                                    <TouchableOpacity key={brand.id} style={styles.brandItem}>
                                        <View style={styles.brandLogoContainer}>
                                            <Typography variant="h2">{brand.name[0]}</Typography>
                                        </View>
                                        <Typography variant="label">{brand.name}</Typography>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>
                    </View>

                    <FlatList
                        data={filteredCars}
                        keyExtractor={i => i.id}
                        renderItem={({ item }) => (
                            <TouchableOpacity onPress={() => handlePress(item.id, 'annonces')}>
                                <CarCardCarroussel name={item.name} price={item.price} imageUri={item.imageUri} />
                            </TouchableOpacity>
                        )}
                        horizontal={false}
                        showsVerticalScrollIndicator={false}
                        numColumns={2}
                        columnWrapperStyle={styles.columnWrapper}
                        contentContainerStyle={styles.listContent}
                    />
                </>
            )} 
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
    tabsContainer: {
        flexDirection: 'row',
        gap: theme.spacing.sm,
        marginTop: theme.spacing.sm,
        marginBottom: theme.spacing.md,
    },
    tabButton: {
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.xs,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: theme.colors.primary_grey,
        backgroundColor: 'transparent',
    },
    tabActive: {
        backgroundColor: theme.colors.primary_red,
        borderColor: theme.colors.primary_red,
    },
    tabText: {
        marginBottom: 0,
    },
    annonceHeader: {
        paddingHorizontal: 0,
        marginBottom: theme.spacing.md,
    },
    searchContainer: {
        position: 'relative',
        marginBottom: 20,
        paddingHorizontal: 0,
    },
    searchInputAnn: {
        paddingLeft: 45,
        backgroundColor: theme.colors.primary_grey,
        borderWidth: 0,
        borderRadius: 12,
        height: 50,
        fontFamily: theme.fonts.montserrat_regular,
    },
    searchIcon: {
        position: 'absolute',
        left: 15,
        top: 15,
        zIndex: 1,
    },
    section: {
        marginBottom: 20,
        paddingHorizontal: 0,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
        paddingHorizontal: 0,
    },
    brandsScroll: {
        gap: 20,
        paddingHorizontal: 10,
    },
    brandItem: {
        alignItems: 'center',
        gap: 8,
        marginRight: 12,
    },
    brandLogoContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: theme.colors.primary_grey,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listContent: {
        paddingBottom: theme.spacing.xl,
    },
    columnWrapper: {
        gap: theme.spacing.md,
    },
});