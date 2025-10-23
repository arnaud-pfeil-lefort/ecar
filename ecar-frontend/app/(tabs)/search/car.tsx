import React from 'react';
import { View, Text, StyleSheet, Image, Dimensions, TouchableOpacity, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { theme } from '@/styles/theme';

const { width, height } = Dimensions.get('window');

const ALL_CARS: Array<any> = [
    { id: '1', name: 'Peugeot 208', price: '19 990 €', imageUri: 'https://placehold.co/1200x800/png?text=Peugeot+208', fuel: 'Essence', km: '45 000', year: '2019', description: 'Compacte fiable, faible consommation.' },
    { id: '2', name: 'Renault Clio', price: '17 500 €', imageUri: 'https://placehold.co/1200x800/png?text=Renault+Clio', fuel: 'Diesel', km: '60 000', year: '2018', description: 'Conduite confortable, bon état.' },
    { id: '3', name: 'Tesla Model 3', price: '42 990 €', imageUri: 'https://placehold.co/1200x800/png?text=Tesla+Model+3', fuel: 'Electric', km: '15 000', year: '2021', description: 'Autonomie élevée, intérieur moderne.' },
    { id: '4', name: 'BMW i3', price: '29 000 €', imageUri: 'https://placehold.co/1200x800/png?text=BMW+i3', fuel: 'Electric', km: '30 000', year: '2020', description: 'Design original, maniable.' },
    { id: '5', name: 'Volkswagen ID.3', price: '34 200 €', imageUri: 'https://placehold.co/1200x800/png?text=VW+ID.3', fuel: 'Electric', km: '20 000', year: '2022', description: 'Très bon rapport qualité/prix.' },
];

export default function CarScreen() {
    const params = useLocalSearchParams();
    const router = useRouter();
    const id = String(params.id || '1');
    const car = ALL_CARS.find(c => c.id === id) || ALL_CARS[0];

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={{ paddingBottom: 60 }}>
                <Image source={{ uri: car.imageUri }} style={styles.image} resizeMode="cover" />

                <View style={styles.content}>
                    <View style={styles.headerRow}>
                        <View>
                            <Text style={styles.name}>{car.name}</Text>
                            <Text style={styles.price}>{car.price}</Text>
                        </View>
                        <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
                            <Text style={styles.closeText}>Back</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Year</Text>
                        <Text style={styles.infoValue}>{car.year}</Text>
                        <Text style={styles.infoLabel}>KM</Text>
                        <Text style={styles.infoValue}>{car.km}</Text>
                        <Text style={styles.infoLabel}>Fuel</Text>
                        <Text style={styles.infoValue}>{car.fuel}</Text>
                    </View>

                    <Text style={styles.description}>{car.description}</Text>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.primary_bg },
    image: { width: width, height: Math.round(height * 0.45) },
    content: { padding: 16 },
    headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
    name: { fontSize: 22, color: theme.colors.primary_text, fontFamily: theme.fonts.montserrat_bold },
    price: { fontSize: 18, color: theme.colors.secondary_text, fontFamily: theme.fonts.montserrat_bold, marginTop: 4 },
    closeButton: { padding: 8 },
    closeText: { color: theme.colors.primary_text },
    infoRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
    infoLabel: { color: theme.colors.secondary_text, marginRight: 4 },
    infoValue: { color: theme.colors.primary_text, marginRight: 12, fontFamily: theme.fonts.montserrat_bold },
    description: { color: theme.colors.primary_text, lineHeight: 20, marginTop: 8 },
});