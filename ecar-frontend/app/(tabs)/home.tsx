import { useFonts } from '@/hooks/useFonts';
import React, { useEffect, useRef } from 'react';
import { StyleSheet, FlatList, View, Dimensions, Text, ScrollView, TouchableOpacity } from 'react-native';
import CarWireframe from '@/components/CarWireframe';
import theme from '@/styles/theme';
import Header from '@/components/Header';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import CarHomeCarroussel from '@/components/CarHomeCarroussel';

//import { CallApi } from '../../ecar-backend/call-api.ts';

const { height } = Dimensions.get('window');

const TEST_CARS: Array<any> = [
    { id: 'welcome', type: 'welcome' },
    { id: '1', type: 'car', name: 'Peugeot 208', price: '19 990 €', imageUri: 'https://placehold.co/1000x1800/png?text=Peugeot+208' },
    { id: '2', type: 'car', name: 'Renault Clio', price: '17 500 €', imageUri: 'https://placehold.co/1000x1800/png?text=Renault+Clio' },
    { id: '3', type: 'car', name: 'Tesla Model 3', price: '42 990 €', imageUri: 'https://placehold.co/1000x1800/png?text=Tesla+Model+3' },
    { id: '4', type: 'car', name: 'BMW i3', price: '29 000 €', imageUri: 'https://placehold.co/1000x1800/png?text=BMW+i3' },
    { id: '5', type: 'car', name: 'Volkswagen ID.3', price: '34 200 €', imageUri: 'https://placehold.co/1000x1800/png?text=VW+ID.3' },
];

const POPULAR_CARS = [
    { id: '1', name: 'Peugeot 208', price: '19 990 €', imageUri: 'https://placehold.co/1000x1800/png?text=Peugeot+208' },
    { id: '2', name: 'Renault Clio', price: '17 500 €', imageUri: 'https://placehold.co/1000x1800/png?text=Renault+Clio' },
    { id: '3', name: 'Tesla Model 3', price: '42 990 €', imageUri: 'https://placehold.co/1000x1800/png?text=Tesla+Model+3' },
];

export default function HomeScreen() {
    const fontsLoaded = useFonts();
    const router = useRouter();
    const flatListRef = useRef<FlatList>(null);

    // Create infinite carousel data by repeating the array
    const infiniteCarousselData = [...POPULAR_CARS, ...POPULAR_CARS, ...POPULAR_CARS];
    const initialScrollIndex = POPULAR_CARS.length + 1; // Start at item 2 (index 1 + offset)

    useEffect(() => {
        // Scroll to initial position after layout
        setTimeout(() => {
            flatListRef.current?.scrollToIndex({ index: initialScrollIndex, animated: false });
        }, 100);
    }, []);

    if (!fontsLoaded) return null;

    const renderCarouselItem = ({ item }: { item: any }) => (
        <TouchableOpacity onPress={() => router.push({ pathname: '/(tabs)/search/carModel', params: { id: item.id } })}>
            <CarHomeCarroussel name={item.name} price={item.price} imageUri={item.imageUri} />
        </TouchableOpacity>
    );

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Welcome Header */}
            <View style={styles.welcomeHeader}>
                
            </View>

            {/* Popular Cars Carousel */}
            <View style={styles.carouselSection}>
                <FlatList
                    ref={flatListRef}
                    data={infiniteCarousselData}
                    keyExtractor={(item, index) => `${item.id}-${index}`}
                    renderItem={renderCarouselItem}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.carouselContent}
                    ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
                    scrollEnabled={true}
                    pagingEnabled={false}
                    //snapToInterval={300}
                    decelerationRate="normal"
                    onMomentumScrollEnd={(event) => {
                        const contentOffsetX = event.nativeEvent.contentOffset.x;
                        const itemWidth = 300 + 12; // card width + separator
                        const currentIndex = Math.round(contentOffsetX / itemWidth);
                        
                        // Loop back to start if at end
                        if (currentIndex >= infiniteCarousselData.length - POPULAR_CARS.length) {
                            flatListRef.current?.scrollToIndex({ index: POPULAR_CARS.length, animated: false });
                        }
                    }}
                />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, height: '100%' },
    
    // Welcome Header Section
    welcomeHeader: {
        paddingHorizontal: 20,
        paddingVertical: 30,
        alignItems: 'flex-start',
        height: 550
    },
    welcomeMessage: {
        fontSize: 28,
        color: theme.colors.primary_text,
        fontFamily: theme.fonts.karantina_regular,
        opacity: 0.9,
        marginTop: 16,
    },
    welcomeSubtitle: {
        fontSize: 14,
        color: theme.colors.primary_text,
        fontFamily: theme.fonts.montserrat_thin,
        opacity: 0.6,
        marginTop: 8,
    },

    // Carousel Section
    carouselSection: {
        paddingHorizontal: 20,
        paddingVertical: 20,
    },
    sectionTitle: {
        fontSize: 20,
        color: theme.colors.primary_text,
        fontFamily: theme.fonts.karantina_regular,
        opacity: 0.8,
        marginBottom: 16,
    },
    carouselContent: {
        paddingHorizontal: 0,
        paddingBottom: 20,
    },

    // Old styles (kept for reference if needed)
    welcome: {
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.colors.primary_bg,
    },
    welcomeInner: {
        flex: 1,
        width: '100%',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 40,
    },
    welcomeTitleContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    welcomeTitle: {
        color: theme.colors.primary_text,
        fontFamily: theme.fonts.montserrat_bold,
        fontSize: 22,
    },
    arrowContainer: {
        height: 200,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    },
    arrowButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        borderWidth: 2,
        borderColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.04)'
    },
});