import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, FlatList, Animated, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/ui/ScreenContainer';
import { Typography } from '@/components/ui/Typography';
import { ProductCard } from '@/components/ui/ProductCard';
import { Button } from '@/components/ui/Button';
import { theme } from '@/styles/theme';
import { getPosts } from '@/ecar-backend/services';

import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen() {
    const router = useRouter();
    const [posts, setPosts] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadPosts();
    }, []);

    const loadPosts = async () => {
        try {
            const data = await getPosts();
            setPosts(data.slice(0, 6)); // Limiter aux 6 premiers posts
        } catch (error) {
            console.error('Error loading posts:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const fadeAnim = React.useRef(new Animated.Value(0));

    React.useEffect(() => {
        Animated.timing(fadeAnim.current, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
        }).start();
    }, []);

    const handlePress = (id: string) => {
        router.push({ pathname: '/(tabs)/search/car', params: { id } });
    }; 

    // Carousel setup: use items from API duplicated to create an infinite loop effect
    const CAROUSEL_ITEMS = posts.slice(0, 3);
    const ITEM_WIDTH = 260;
    const carouselData = React.useMemo(() => 
        CAROUSEL_ITEMS.length > 0 ? [...CAROUSEL_ITEMS, ...CAROUSEL_ITEMS, ...CAROUSEL_ITEMS] : [],
        [CAROUSEL_ITEMS]
    );
    const flatListRef = React.useRef<FlatList<any>>(null);

    React.useEffect(() => {
        if (CAROUSEL_ITEMS.length > 0) {
            // Position FlatList to the middle copy to allow seamless infinite scroll
            const initialIndex = CAROUSEL_ITEMS.length;
            setTimeout(() => {
                flatListRef.current?.scrollToOffset({ offset: initialIndex * ITEM_WIDTH, animated: false });
            }, 50);
        }
    }, [CAROUSEL_ITEMS]);

    const onCarouselMomentumEnd = (e: any) => {
        if (CAROUSEL_ITEMS.length === 0) return;
        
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

    if (isLoading) {
        return (
            <ScreenContainer>
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color={theme.colors.primary_text} />
                </View>
            </ScreenContainer>
        );
    }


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
                    {carouselData.length > 0 ? (
                        <FlatList
                            ref={flatListRef}
                            data={carouselData}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            keyExtractor={(item, index) => `${item.id || item.name}-${index}`}
                            renderItem={({ item }) => (
                                <View style={styles.carouselItem}>
                                    <ProductCard
                                        id={item.id.toString()}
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
                    ) : (
                        <Typography variant="body" color={theme.colors.secondary_text}>
                            Aucun post disponible
                        </Typography>
                    )}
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
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    }
});