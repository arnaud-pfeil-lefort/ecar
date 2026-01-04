import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { Typography } from '@/components/ui/Typography';
import { ProductCard } from '@/components/ui/ProductCard';
import { Button } from '@/components/ui/Button';
import { theme } from '@/styles/theme';
import { getPosts } from '@/ecar-backend/services';

export default function HomeScreen() {
    const router = useRouter();
    const [featuredCars, setFeaturedCars] = useState([]);
    const [newArrivals, setNewArrivals] = useState([]);

    useEffect(() => {
        getPosts().then(posts => {
            setFeaturedCars(posts.filter((p: any) => p.is_feature));
            setNewArrivals(posts.filter((p: any) => !p.is_feature));
        });

        
    }, []);

    const handlePress = (id: string) => {
        router.push({ pathname: '/(tabs)/search/car', params: { id } });
    };

    return (
        <ScreenContainer>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <Typography variant="h1">Discover</Typography>
                    <Typography variant="body" color={theme.colors.secondary_text}>
                        Find your perfect drive today
                    </Typography>
                </View>

                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Typography variant="h2">Featured</Typography>
                        <Button 
                            title="See All" 
                            variant="outline" 
                            style={styles.seeAllButton}
                            onPress={() => router.push('/search')}
                        />
                    </View>
                    <FlatList
                        data={featuredCars}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        keyExtractor={(item: any) => item.id.toString()}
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
                        {newArrivals.map((item: any) => (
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
                </View>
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