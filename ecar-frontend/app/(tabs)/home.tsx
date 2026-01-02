import React from 'react';
import { View, StyleSheet, ScrollView, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { Typography } from '@/components/ui/Typography';
import { ProductCard } from '@/components/ui/ProductCard';
import { Button } from '@/components/ui/Button';
import { theme } from '@/styles/theme';

const FEATURED_CARS = [
    { id: '1', name: 'Peugeot 208', price: '19 990 €', imageUri: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1000' },
    { id: '2', name: 'Renault Clio', price: '17 500 €', imageUri: 'https://images.unsplash.com/photo-1621007947382-bb3c3968e3bb?auto=format&fit=crop&q=80&w=1000' },
    { id: '3', name: 'Tesla Model 3', price: '42 990 €', imageUri: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=1000' },
];

const NEW_ARRIVALS = [
    { id: '4', name: 'BMW i3', price: '29 000 €', imageUri: 'https://images.unsplash.com/photo-1556189250-72ba954522bb?auto=format&fit=crop&q=80&w=1000' },
    { id: '5', name: 'Volkswagen ID.3', price: '34 200 €', imageUri: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=1000' },
    { id: '6', name: 'Porsche 911', price: '120 000 €', imageUri: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=1000' },
];

export default function HomeScreen() {
    const router = useRouter();

    const handlePress = (id: string) => {
        router.push({ pathname: '/(tabs)/search/carModel', params: { id } });
    };

    return (
        <ScreenContainer>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <Typography variant="h1">Discover</Typography>
                    {/* <Typography variant="body" color={theme.colors.secondary_text}>
                        Find your perfect drive today
                    </Typography> */}
                </View>

                <View style={styles.section}>
                    
                </View>

                {/* <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Typography variant="h2">Featured</Typography>
                        <Button 
                            title="See All" 
                            variant="outline" 
                            style={styles.seeAllButton}
                            onPress={() => router.push('/(tabs)/search')}
                        />
                    </View>
                    <FlatList
                        data={FEATURED_CARS}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        keyExtractor={item => item.id}
                        renderItem={({ item }) => (
                            <View style={styles.featuredCardWrapper}>
                                <ProductCard
                                    id={item.id}
                                    name={item.name}
                                    price={item.price}
                                    image={item.imageUri}
                                    onPress={handlePress}
                                    width={280}
                                />
                            </View>
                        )}
                        contentContainerStyle={styles.carouselContent}
                    />
                </View>

                <View style={styles.section}>
                    <Typography variant="h2" style={styles.sectionTitle}>New Arrivals</Typography>
                    <View style={styles.grid}>
                        {NEW_ARRIVALS.map(item => (
                            <View key={item.id} style={styles.gridItem}>
                                <ProductCard
                                    id={item.id}
                                    name={item.name}
                                    price={item.price}
                                    image={item.imageUri}
                                    onPress={handlePress}
                                />
                            </View>
                        ))}
                    </View>
                </View> */}
            </ScrollView>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    scrollContent: {
        paddingBottom: theme.spacing.xl,
    },
    header: {
        marginBottom: theme.spacing.xl,
        marginTop: theme.spacing.md,
    },
    section: {
        marginBottom: theme.spacing.xl,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.md,
    },
    sectionTitle: {
        marginBottom: theme.spacing.md,
    },
    seeAllButton: {
        height: 32,
        paddingHorizontal: theme.spacing.md,
    },
    carouselContent: {
        paddingRight: theme.spacing.lg,
    },
    featuredCardWrapper: {
        marginRight: theme.spacing.md,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: theme.spacing.md,
    },
    gridItem: {
        width: '47%', // Approximate for 2 columns with gap
    },
});