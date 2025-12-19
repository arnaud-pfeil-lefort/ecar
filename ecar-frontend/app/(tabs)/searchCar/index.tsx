import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, ScrollView, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { theme } from '@/styles/theme';
import { Input } from '@/components/ui/Input';
import CarCardCarroussel from '@/components/car/CarCardCarroussel';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const BRANDS = [
    { id: '1', name: 'Porsche', logo: 'https://upload.wikimedia.org/wikipedia/de/thumb/2/2d/Porsche_Wappen.svg/1200px-Porsche_Wappen.svg.png' },
    { id: '2', name: 'Tesla', logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e8/Tesla_logo.png' },
    { id: '3', name: 'BMW', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/BMW.svg/2048px-BMW.svg.png' },
    { id: '4', name: 'Mercedes', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Mercedes-Logo.svg/1200px-Mercedes-Logo.svg.png' },
    { id: '5', name: 'Audi', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Audi-Logo_2016.svg/2560px-Audi-Logo_2016.svg.png' },
];

const ALL_CARS = [
    { id: '1', name: 'Porsche 911', price: '19 990 €', imageUri: 'https://placehold.co/1200x800/png?text=Porsche+911', fuel: 'Essence', km: '45 000' },
    { id: '2', name: 'Renault Clio', price: '17 500 €', imageUri: 'https://placehold.co/1200x800/png?text=Renault+Clio', fuel: 'Diesel', km: '60 000' },
    { id: '3', name: 'Tesla Model 3', price: '42 990 €', imageUri: 'https://placehold.co/1200x800/png?text=Tesla+Model+3', fuel: 'Electric', km: '15 000' },
    { id: '4', name: 'BMW i3', price: '29 000 €', imageUri: 'https://placehold.co/1200x800/png?text=BMW+i3', fuel: 'Electric', km: '30 000' },
    { id: '5', name: 'Volkswagen ID.3', price: '34 200 €', imageUri: 'https://placehold.co/1200x800/png?text=VW+ID.3', fuel: 'Electric', km: '20 000' },
];

export default function SearchCarScreen() {
    const router = useRouter();
    const [query, setQuery] = useState('');

    const filteredCars = useMemo(() => {
        if (!query) return ALL_CARS;
        const q = query.toLowerCase();
        return ALL_CARS.filter(c => c.name.toLowerCase().includes(q));
    }, [query]);

    const renderHeader = () => (
        <View style={styles.headerContainer}>
            <Text style={styles.pageTitle}>Rechercher</Text>
            
            <View style={styles.searchContainer}>
                <Input
                    placeholder="Rechercher une voiture, un modèle..."
                    value={query}
                    onChangeText={setQuery}
                    style={styles.searchInput}
                />
                <View style={styles.searchIcon}>
                    <Ionicons name="search" size={20} color={theme.colors.secondary_text} />
                </View>
            </View>

            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Par Marque</Text>
                    <TouchableOpacity><Text style={styles.seeAll}>Voir tout</Text></TouchableOpacity>
                </View>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.brandsScroll}>
                    {BRANDS.map(brand => (
                        <TouchableOpacity key={brand.id} style={styles.brandItem}>
                            <View style={styles.brandLogoContainer}>
                                {/* Using a placeholder View for logo if image fails or just text */}
                                <Text style={styles.brandNameInitial}>{brand.name[0]}</Text>
                            </View>
                            <Text style={styles.brandName}>{brand.name}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Voitures Disponibles</Text>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={filteredCars}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity 
                        style={styles.carItem}
                        onPress={() => router.push({ pathname: '/(tabs)/searchCar/car', params: { id: item.id } })}
                    >
                        <CarCardCarroussel 
                            name={item.name} 
                            price={item.price} 
                            imageUri={item.imageUri} 
                        />
                    </TouchableOpacity>
                )}
                numColumns={2}
                columnWrapperStyle={styles.columnWrapper}
                ListHeaderComponent={renderHeader}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.primary_bg,
        paddingTop: 60,
    },
    headerContainer: {
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    pageTitle: {
        fontSize: 32,
        fontFamily: theme.fonts.montserrat_bold,
        color: theme.colors.primary_text,
        marginBottom: 20,
    },
    searchContainer: {
        position: 'relative',
        marginBottom: 30,
    },
    searchInput: {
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
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 20,
        fontFamily: theme.fonts.montserrat_bold,
        color: theme.colors.primary_text,
    },
    seeAll: {
        fontSize: 14,
        fontFamily: theme.fonts.montserrat_regular,
        color: theme.colors.secondary_text,
    },
    brandsScroll: {
        gap: 20,
    },
    brandItem: {
        alignItems: 'center',
        gap: 8,
    },
    brandLogoContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: theme.colors.primary_grey,
        justifyContent: 'center',
        alignItems: 'center',
    },
    brandNameInitial: {
        fontSize: 24,
        fontFamily: theme.fonts.karantina_regular,
        color: theme.colors.primary_text,
    },
    brandName: {
        fontSize: 12,
        fontFamily: theme.fonts.montserrat_regular,
        color: theme.colors.primary_text,
    },
    listContent: {
        paddingBottom: 100,
    },
    columnWrapper: {
        justifyContent: 'space-between',
        paddingHorizontal: 20,
    },
    carItem: {
        marginBottom: 20,
        width: (width - 50) / 2,
    }
});