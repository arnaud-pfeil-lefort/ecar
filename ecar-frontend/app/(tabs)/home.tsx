import React from 'react';
import { View, StyleSheet, ScrollView, FlatList, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { Typography } from '@/components/ui/Typography';
import { ProductCard } from '@/components/ui/ProductCard';
import { Button } from '@/components/ui/Button';
import { theme } from '@/styles/theme';

import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';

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

    const fadeAnim = React.useRef(new Animated.Value(0));

    React.useEffect(() => {
        Animated.timing(fadeAnim.current, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
        }).start();
    }, []);

    const handlePress = (id: string) => {
        router.push({ pathname: '/(tabs)/search/carModel', params: { id } });
    }; 

    // Carousel setup: use 3 items duplicated to create an infinite loop effect
    const CAROUSEL_ITEMS = FEATURED_CARS.slice(0, 3);
    const ITEM_WIDTH = 260;
    const carouselData = React.useMemo(() => [...CAROUSEL_ITEMS, ...CAROUSEL_ITEMS, ...CAROUSEL_ITEMS], []);
    const flatListRef = React.useRef<FlatList<any>>(null);

    React.useEffect(() => {
        // Position FlatList to the middle copy to allow seamless infinite scroll
        const initialIndex = CAROUSEL_ITEMS.length;
        setTimeout(() => {
            flatListRef.current?.scrollToOffset({ offset: initialIndex * ITEM_WIDTH, animated: false });
        }, 50);
    }, []);

    const onCarouselMomentumEnd = (e: any) => {
        const offsetX = e.nativeEvent.contentOffset.x;
        const currentIndex = Math.round(offsetX / ITEM_WIDTH);
        if (currentIndex < CAROUSEL_ITEMS.length) {
            const newIndex = currentIndex + CAROUSEL_ITEMS.length;
            flatListRef.current?.scrollToOffset({ offset: newIndex * ITEM_WIDTH, animated: false });
        } else if (currentIndex >= CAROUSEL_ITEMS.length * 2) {
            const newIndex = currentIndex - CAROUSEL_ITEMS.length;
            flatListRef.current?.scrollToOffset({ offset: newIndex * ITEM_WIDTH, animated: false });
        }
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
                    <MaskedView style={{ marginBottom: -50 }}
                        maskElement={
                          <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                            <Typography variant="h2" style={[styles.carTitle, { backgroundColor: 'transparent' }]}>
                              911
                            </Typography>
                          </View>
                        }
>                       
                        <LinearGradient
                          colors={[theme.colors.primary_text, '#2e2e2e00']}
                          start={{ x: 0, y: 0.4 }}
                          end={{ x: 0, y: 1 }}
                          style={{ height: 120, width: 240, alignSelf: 'center' }}
                        />
                    </MaskedView>
                    <Animated.Image
                        source={require('@/assets/images/porscheprofileblanche.png')}
                        style={[styles.image, { opacity: fadeAnim.current }]}
                        resizeMode="contain"
                        accessibilityLabel="Centered car image"
                    />
                </View>

                <View style={styles.section2} >
                    <FlatList
                        ref={flatListRef}
                        data={carouselData}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        keyExtractor={(item, index) => `${item.id || item.name}-${index}`}
                        renderItem={({ item }) => (
                            <View style={styles.carouselItem}>
                                <ProductCard
                                    id={item.id}
                                    name={item.name}
                                    price={item.price}
                                    image={item.imageUri}
                                    onPress={handlePress}
                                    width={ITEM_WIDTH - 20}
                                />
                            </View>
                        )}
                        getItemLayout={(data, index) => ({ length: ITEM_WIDTH, offset: ITEM_WIDTH * index, index })}
                        snapToInterval={ITEM_WIDTH}
                        decelerationRate="fast"
                        onMomentumScrollEnd={onCarouselMomentumEnd}
                    />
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
        height: '80%',
    },
    header: {
        marginBottom: theme.spacing.xl,
        marginTop: theme.spacing.md,
    },
    section: {
        marginBottom: 0,
        alignItems: 'center',
        justifyContent: 'center',
        height: '80%',
        // backgroundColor: theme.colors.primary_red,
    },
    section2: {
        marginBottom: theme.spacing.xl,
        alignItems: 'center',
        justifyContent: 'center',
        height: '20%',
        // backgroundColor: theme.colors.secondary_red,
    },
    carouselItem: {
        width: 260,
        marginRight: theme.spacing.md,
        alignItems: 'center',
        justifyContent: 'center',
    },
    image: {
        width: 320,
        height: 160,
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
    carTitle: {
        marginBottom: 0,
        fontSize: 120,
        
    }
});