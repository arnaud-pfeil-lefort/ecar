import React, { useMemo, useState } from 'react';
import { View, TextInput, StyleSheet, FlatList, TouchableOpacity, Text } from 'react-native';
import CarWireframe from '@/components/CarWireframe';
import { useRouter } from 'expo-router';
import { theme } from '@/styles/theme';

const ALL_CARS = [
    { id: '1', name: 'Peugeot 208', price: '19 990 €', imageUri: 'https://placehold.co/1000x800/png?text=Peugeot+208', fuel: 'Essence', km: '45 000' },
    { id: '2', name: 'Renault Clio', price: '17 500 €', imageUri: 'https://placehold.co/1000x800/png?text=Renault+Clio', fuel: 'Diesel', km: '60 000' },
    { id: '3', name: 'Tesla Model 3', price: '42 990 €', imageUri: 'https://placehold.co/1000x800/png?text=Tesla+Model+3', fuel: 'Electric', km: '15 000' },
    { id: '4', name: 'BMW i3', price: '29 000 €', imageUri: 'https://placehold.co/1000x800/png?text=BMW+i3', fuel: 'Electric', km: '30 000' },
    { id: '5', name: 'Volkswagen ID.3', price: '34 200 €', imageUri: 'https://placehold.co/1000x800/png?text=VW+ID.3', fuel: 'Electric', km: '20 000' },
];

export default function SearchScreen() {
    const router = useRouter();
    const [query, setQuery] = useState('');
    const [filterFuel, setFilterFuel] = useState<string | null>(null);

    const filtered = useMemo(() => {
        return ALL_CARS.filter(c => {
            if (filterFuel && c.fuel !== filterFuel) return false;
            if (!query) return true;
            const q = query.toLowerCase();
            return c.name.toLowerCase().includes(q) || c.price.toLowerCase().includes(q);
        });
    }, [query, filterFuel]);

    const renderItem = ({ item }: { item: any }) => (
        <TouchableOpacity onPress={() => router.push({ pathname: '/(tabs)/searchSecondHand/car', params: { id: item.id } })}>
            <CarWireframe name={item.name} price={item.price} imageUri={item.imageUri} />
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.searchRow}>
                <TextInput
                    value={query}
                    onChangeText={setQuery}
                    placeholder="Rechercher une voiture, marque..."
                    placeholderTextColor={theme.colors.primary_text}
                    style={styles.searchInput}
                />
            </View>

            <View style={styles.filtersRow}>
                {['All', 'Electric', 'Essence', 'Diesel'].map(f => (
                    <TouchableOpacity key={f} style={[styles.filterButton, filterFuel === (f === 'All' ? null : f) && styles.filterActive]} onPress={() => setFilterFuel(f === 'All' ? null : f)}>
                        <Text style={[styles.filterText, filterFuel === (f === 'All' ? null : f) && styles.filterTextActive]}>{f}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <FlatList
                data={filtered}
                keyExtractor={i => i.id}
                renderItem={renderItem}
                contentContainerStyle={{ paddingBottom: 120 }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.primary_bg },
    searchRow: { padding: 16 },
        searchInput: {
        height: 48,
        borderRadius: 12,
        paddingHorizontal: 16,
        marginTop: 60,
        backgroundColor: theme.colors.secondary_bg,
        color: theme.colors.secondary_text,
        fontFamily: theme.fonts.montserrat_bold,
    },
    filtersRow: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 8 },
    filterButton: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, marginRight: 8, backgroundColor: 'transparent', borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)' },
    filterActive: { backgroundColor: 'rgba(255,255,255,0.06)' },
        filterText: { color: theme.colors.primary_text, fontFamily: theme.fonts.montserrat_bold },
    filterTextActive: { fontWeight: '700' },
});