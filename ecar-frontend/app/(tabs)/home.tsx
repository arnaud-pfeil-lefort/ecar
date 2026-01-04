import { useFonts } from '@/hooks/useFonts';
import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, FlatList, View, Dimensions, Text } from 'react-native';
import CarWireframe from '@/components/CarWireframe';
import theme from '@/styles/theme';
import Header from '@/components/Header';
import { Ionicons } from '@expo/vector-icons';

import { getCars } from '../../ecar-backend/utils.ts';

const { height } = Dimensions.get('window');

export default function HomeScreen() {

    const fontsLoaded = useFonts();
    const flatListRef = useRef<FlatList>(null);
    const [data, setData] = useState<any[]>([{ id: 'welcome', type: 'welcome' }]);

    useEffect(() => {
        const loadCars = async () => {
            const cars = await getCars();
            const mappedCars = cars.map((car: any) => ({
                id: String(car.id),
                type: "car",
                name: car.name,
                price: car.price,
                imageUri: "https://placehold.co/1000x1800/png?text=VW+ID.3"
            }));
            setData([{ id: 'welcome', type: 'welcome' }, ...mappedCars]);
        };
        loadCars();
    }, []);


    

    if (!fontsLoaded) return null;

        const scrollToFirstCar = () => {
            // index 1 is the first car because index 0 is welcome
            flatListRef.current?.scrollToIndex({ index: 1, animated: true });
        };

        

        const renderItem = ({ item }: { item: any; index: number }) => {
            if (item.type === 'welcome') {
                return (
                    <View style={[styles.welcome, { height }]}>
                        <Header headerText='E-cars'/>
                        <View style={styles.welcomeInner}>
                            <View style={styles.welcomeTitleContainer}>
                                <Text style={styles.welcomeTitle} children="Welcome to E-cars :>" />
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
                );
            }

            return <CarWireframe name={item.name} price={String(item.price)} imageUri={'https://placehold.co/1000x1800/png?text=VW+ID.3'} />;
        };

        return (
            <View style={styles.container}>
                <FlatList
                    ref={flatListRef}
                    data={data}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    showsVerticalScrollIndicator={false}
                    pagingEnabled={true}
                    decelerationRate="fast"
                    snapToInterval={height}
                    snapToAlignment="start"
                    getItemLayout={(_, index) => ({ length: height, offset: height * index, index })}
                    removeClippedSubviews={true}
                />
            </View>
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