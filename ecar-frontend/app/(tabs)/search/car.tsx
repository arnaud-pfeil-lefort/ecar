import React, { useRef, useState, useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, Image, Dimensions, TouchableOpacity, ScrollView, Animated, FlatList } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { theme } from '@/styles/theme';
import CarCardCarroussel from '@/components/car/CarCardCarroussel';
import { LinearGradient } from 'expo-linear-gradient';
import { getPost, getPosts } from '@/ecar-backend/services';
import { Ionicons } from '@expo/vector-icons';
import { useFavorites } from '@/contexts/FavoritesContext';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';

const { width, height } = Dimensions.get('window');

export default function CarScreen() {
    const params = useLocalSearchParams();
    const router = useRouter();
    const id = String(params.id || '1');
    const [car, setCar] = useState<any>(null);
    const [allCars, setAllCars] = useState<any[]>([]);
    
    // Context hooks
    const { user } = useAuth();
    const { isFavorite, addFavorite, removeFavorite } = useFavorites();
    const { isInCart, addToCart, removeFromCart } = useCart();
    const { showToast } = useToast();

    useEffect(() => {
        getPost(id).then(setCar);
        getPosts().then(setAllCars);
    }, [id]);

    const articleId = parseInt(id, 10);
    const isItemFavorite = isFavorite(articleId);
    const isItemInCart = isInCart(articleId);

    const handleToggleFavorite = async () => {
        if (!user) {
            showToast('Veuillez vous connecter pour ajouter aux favoris', 'error');
            return;
        }
        if (isItemFavorite) {
            await removeFavorite(articleId);
            showToast('Retiré des favoris', 'info');
        } else {
            await addFavorite(articleId);
            showToast('Ajouté aux favoris', 'success');
        }
    };

    const handleToggleCart = async () => {
        if (!user) {
            showToast('Veuillez vous connecter pour ajouter au panier', 'error');
            return;
        }
        if (isItemInCart) {
            await removeFromCart(articleId);
            showToast('Retiré du panier', 'info');
        } else {
            await addToCart(articleId);
            showToast('Article ajouté au panier', 'success');
        }
    };

    const couleurs = ['#E6E6E6', '#E63946', '#023BED', '#00ffa2ff'];

    // Animation: image starts centered and slides to its final container
    const [overlayVisible, setOverlayVisible] = useState(true);
    const [containerLayout, setContainerLayout] = useState<{ x:number; y:number; width:number; height:number } | null>(null);
    const anim = useRef(new Animated.Value(0)).current; // 0 -> start, 1 -> end
    const contentOpacity = useRef(new Animated.Value(0)).current;
    const START_DELAY = 500; // ms delay before animation starts

    useEffect(() => {
        // start animation once we have container layout measured
        if (!containerLayout) return;

        Animated.sequence([
            Animated.delay(START_DELAY),
            Animated.timing(anim, { toValue: 1, duration: 700, useNativeDriver: true })
        ]).start(() => {
            // fade in page content then remove overlay
            Animated.timing(contentOpacity, { toValue: 1, duration: 300, useNativeDriver: true }).start(() => {
                setOverlayVisible(false);
            });
        });
    }, [containerLayout]);

    // Derived animated styles
    const screenCenterY = (height / 2);
    const imageContainerTop = containerLayout ? containerLayout.y : screenCenterY;
    const imageContainerHeight = containerLayout ? containerLayout.height : Math.round(height * 0.25);
    const overlayImageHeight = imageContainerHeight * 0.65;
    const startOffset = 0; // start at center (no offset)
    const endOffset = (imageContainerTop + (imageContainerHeight - overlayImageHeight) / 2) - screenCenterY + 30;

    const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [startOffset, endOffset] });
    const scale = anim.interpolate({ inputRange: [0, 1], outputRange: [0.8, 0.9] });
    const overlayOpacity = anim.interpolate({ inputRange: [0, 0.9, 1], outputRange: [1, 1, 0] });

    const [query, setQuery] = useState('');
    const [filterFuel, setFilterFuel] = useState<string | null>(null);

    const filtered = useMemo(() => {
        return allCars.filter(c => {
            const carName = c.name || '';
            const carEnergy = c.fuel || '';
            if (filterFuel && carEnergy !== filterFuel) return false;
            if (!query) return true;
            const q = query.toLowerCase();
            return carName.toLowerCase().includes(q) || c.title.toLowerCase().includes(q);
        });
    }, [query, filterFuel, allCars]);

    const renderItem = ({ item }: { item: any }) => {
        return (
            <TouchableOpacity 
                style={{ marginRight: 16 }}
                onPress={() => router.push({ pathname: '/(tabs)/search/car', params: { id: item.id } })}
            >
                <CarCardCarroussel name={item.name} price={item.price} imageUri={item.imageUri} width={180} />
            </TouchableOpacity>
        );
    };



    if (!car) {
        return (
            <View style={{ flex: 1, backgroundColor: theme.colors.primary_bg, justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{ color: theme.colors.primary_text, fontSize: 18 }}>Chargement...</Text>
            </View>
        );
    }

    const carBrand = car.brand || 'N/A';
    const carModel = car.model || 'N/A';
    const carYear = car.year ? new Date(car.year).getFullYear().toString() : 'N/A';
    const carKm = car.km || 'N/A';
    const carEnergy = car.energy || 'N/A';
    const carGearbox = car.gearbox || 'N/A';
    const carDoors = car.doors || 'N/A';
    const carSeats = car.seats || 'N/A';
    const carColor = car.color || 'N/A';
    const carPrice = car.price || 'N/A';
    const carImage = car.imageUri || 'https://placehold.co/400x300/png?text=No+Image';
    const carFullName = car.name || 'Véhicule';

    return (
        <View style={{ flex: 1 }}>
            <TouchableOpacity onPress={() => router.replace('/(tabs)/search')} style={{ position: 'absolute', top: 50, left: 20, zIndex: 100 }}>
                <Ionicons name="arrow-back" size={24} color={theme.colors.primary_text} />
            </TouchableOpacity>
            
            {/* Favorite and Cart buttons - top right */}
            <View style={{ position: 'absolute', top: 50, right: 20, zIndex: 100, flexDirection: 'row', gap: 12 }}>
                <TouchableOpacity onPress={handleToggleFavorite} style={styles.actionButton}>
                    <Ionicons 
                        name={isItemFavorite ? "heart" : "heart-outline"} 
                        size={24} 
                        color={isItemFavorite ? theme.colors.primary_red : theme.colors.primary_text} 
                    />
                </TouchableOpacity>
                <TouchableOpacity onPress={handleToggleCart} style={styles.actionButton}>
                    <Ionicons 
                        name={isItemInCart ? "cart" : "cart-outline"} 
                        size={24} 
                        color={isItemInCart ? '#00C853' : theme.colors.primary_text} 
                    />
                </TouchableOpacity>
            </View>
            
            <ScrollView style={{ flex: 1, backgroundColor: theme.colors.primary_bg }} contentContainerStyle={{ alignItems: 'center', paddingBottom: 120 }}>

            <View style={styles.onePage}>
            {/* Overlay animated image (starts centered, slides to image container) */}
            {overlayVisible && (
                <Animated.View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'center', alignItems: 'center', zIndex: 20 }} pointerEvents="none">
                    <Animated.Image
                        source={require('@/assets/images/porscheprofileblanche.png')}
                        style={[styles.image, { transform: [{ translateY }, { scale }]}]}
                        resizeMode="contain"
                    />
                </Animated.View>
            )}
            
            {/* Image container: the car image itself should NOT fade; it is hidden only while the overlay runs and appears instantly afterwards */}
            <View style={styles.imageContainer} onLayout={(e) => setContainerLayout(e.nativeEvent.layout)}>
                <Image source={require('@/assets/images/porscheprofileblanche.png')} style={[styles.image, overlayVisible ? { opacity: 0 } : { opacity: 1 }]} resizeMode="contain" />
            </View>

            {/* Animated content (fades in) - title, color chips, separator and bento grid */}
            <Animated.View style={{ width: '100%', opacity: contentOpacity }} pointerEvents={overlayVisible ? 'none' : 'auto'}>
                <Text style={ styles.title }>{carFullName}</Text>
                <Text style={{ fontSize: 24, color: theme.colors.primary_text, fontFamily: theme.fonts.montserrat_bold, opacity: 0.9, marginTop: 8 }}>{carPrice}</Text>

                <View style={styles.sep} />

                <View style={{ width: '100%', alignItems: 'flex-start' }}>
                    <Text style={{ fontSize: 20, color: theme.colors.primary_text, fontFamily: theme.fonts.montserrat_regular, opacity: 0.8 }}>Caractéristiques</Text>

                    {/* Bento grid: two-row asymmetric layout */}
                    <View style={styles.infoWrapper}>
                        <View style={styles.infoRow}>
                            <Text style={styles.tileLabel}>Marque</Text>
                            <Text style={styles.tileValue}>{carBrand}</Text>
                        </View>
                        <View style={styles.sepInfo} />
                        <View style={styles.infoRow}>
                            <Text style={styles.tileLabel}>Modèle</Text>
                            <Text style={styles.tileValue}>{carModel}</Text>
                        </View>
                        <View style={styles.sepInfo} />
                        <View style={styles.infoRow}>
                            <Text style={styles.tileLabel}>Année</Text>
                            <Text style={styles.tileValue}>{carYear}</Text>
                        </View>
                        <View style={styles.sepInfo} />
                        <View style={styles.infoRow}>
                            <Text style={styles.tileLabel}>Kilométrage</Text>
                            <Text style={styles.tileValue}>{carKm} km</Text>
                        </View>
                        <View style={styles.sepInfo} />
                        <View style={styles.infoRow}>
                            <Text style={styles.tileLabel}>Energie</Text>
                            <Text style={styles.tileValue}>{carEnergy}</Text>
                        </View>
                        <View style={styles.sepInfo} />
                        <View style={styles.infoRow}>
                            <Text style={styles.tileLabel}>Boite de vitesse</Text>
                            <Text style={styles.tileValue}>{carGearbox}</Text>
                        </View>
                        <View style={styles.sepInfo} />
                        <View style={styles.infoRow}>
                            <Text style={styles.tileLabel}>Nombre de portes</Text>
                            <Text style={styles.tileValue}>{carDoors}</Text>
                        </View>
                        <View style={styles.sepInfo} />
                        <View style={styles.infoRow}>
                            <Text style={styles.tileLabel}>Nombre de places</Text>
                            <Text style={styles.tileValue}>{carSeats}</Text>
                        </View>
                        <View style={styles.sepInfo} />
                        <View style={styles.infoRow}>
                            <Text style={styles.tileLabel}>Couleur</Text>
                            <Text style={styles.tileValue}>{carColor}</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.sep} />

                <View style={styles.descWrapper}>
                    <Text style={{ fontSize: 20, color: theme.colors.primary_text, fontFamily: theme.fonts.montserrat_regular, marginBottom: 8, opacity: 0.8 }}>Description</Text>
                    <Text style={{ fontSize: 12, color: theme.colors.primary_text, fontFamily: theme.fonts.montserrat_thin, lineHeight: 18, opacity: 0.8 }}>
                        {car.description || car.title || 'Aucune description disponible.'}
                    </Text>
                </View>

                <View style={styles.sep} />

                <View style={{ marginBottom: 20, width: '100%' }}>
                    <Text style={{ fontSize: 20, color: theme.colors.primary_text, fontFamily: theme.fonts.montserrat_regular, marginTop: 16, opacity: 0.8 }}>Offres similaires</Text>
                    <View style={{ position: 'relative', width: '100%' }}>
                        <FlatList
                            style={styles.carrouselContainer}
                            data={filtered}
                            keyExtractor={i => i.id}
                            renderItem={renderItem}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={{ paddingHorizontal: 8 }}
                        />
                        {/* Gradient fade overlay - left */}
                        <LinearGradient
                            colors={[theme.colors.primary_bg, 'rgba(253, 253, 247, 0)']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 0.5, y: 0 }}
                            style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 40, zIndex: 10, pointerEvents: 'none' }}
                        />
                        {/* Gradient fade overlay - right */}
                        <LinearGradient
                            colors={['rgba(253, 253, 247, 0)', theme.colors.primary_bg]}
                            start={{ x: 0.5, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 40, zIndex: 10, pointerEvents: 'none' }}
                        />
                    </View>
                </View>

            </Animated.View>

        </View>

        </ScrollView>
        
        {/* Fixed bottom action bar */}
        <View style={styles.bottomBar}>
            <View style={styles.priceContainer}>
                <Text style={styles.bottomLabel}>Prix</Text>
                <Text style={styles.bottomPrice}>{carPrice}</Text>
            </View>
            <TouchableOpacity 
                style={[styles.addToCartButton, isItemInCart && styles.addToCartButtonActive]} 
                onPress={handleToggleCart}
            >
                <Ionicons 
                    name={isItemInCart ? "checkmark-circle" : "cart"} 
                    size={20} 
                    color="#FFFFFF" 
                />
                <Text style={styles.addToCartText}>
                    {isItemInCart ? 'Dans le panier' : 'Ajouter au panier'}
                </Text>
            </TouchableOpacity>
        </View>
        </View>
        
    );
}

const styles = StyleSheet.create({
    //container: { flex: 1, backgroundColor: theme.colors.primary_bg },
    //image: { width: width, height: Math.round(height * 0.45) },
    // content: { padding: 16 },
    // headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
    // name: { fontSize: 22, color: theme.colors.primary_text, fontFamily: theme.fonts.montserrat_bold },
    // price: { fontSize: 18, color: theme.colors.secondary_text, fontFamily: theme.fonts.montserrat_bold, marginTop: 4 },
    // closeButton: { padding: 8 },
    // closeText: { color: theme.colors.primary_text },
    // infoRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
    // infoLabel: { color: theme.colors.secondary_text, marginRight: 4 },
    // infoValue: { color: theme.colors.primary_text, marginRight: 12, fontFamily: theme.fonts.montserrat_bold },
    // description: { color: theme.colors.primary_text, lineHeight: 20, marginTop: 8 },


    onePage: { flex: 1, width: width, alignItems: 'center', backgroundColor: theme.colors.primary_bg, padding: 20 },
    imageContainer: { width: '100%', height: Math.round(height * 0.2), marginTop: height * 0.1 },
    image: { height: '100%', width: '100%' },
    colorWrapper: { flexDirection: 'row', gap: 10, marginTop: 5 },
    title: { fontSize: 28, color: theme.colors.primary_text, fontFamily: theme.fonts.montserrat_bold, opacity: 0.8 },
    sep: { height: 1, borderRadius: 15, width: '100%', backgroundColor: theme.colors.secondary_text, opacity: 0.5, marginTop: 16, marginBottom: 20 },

    bentoContainer: { width: '100%', marginTop: 12, gap: 10 },
    bentoRow: { flexDirection: 'row', width: '100%', justifyContent: 'space-between', gap: 10},
    tile: {
        borderRadius: 16,
        backgroundColor: theme.colors.primary_grey,
        padding: 12,
        justifyContent: 'space-between'
    },
    tileSmall: { width: '30%', height: 120 },
    tileRightTop: { width: '68%', height: 120 },
    tileBottomLeft: { width: '68%', height: 180 },
    tileRightBottom: { width: '30%', height: 180 },
    tileLabel: { fontSize: 12, color: theme.colors.primary_text, opacity: 0.7, fontFamily: theme.fonts.montserrat_thin },
    tileValue: { fontSize: 20, color: theme.colors.primary_text, fontFamily: theme.fonts.karantina_regular, opacity: 0.75 },
    tileValueLarge: { fontSize: 32, color: theme.colors.primary_text, fontFamily: theme.fonts.karantina_regular, marginTop: 8, alignSelf: 'flex-end', opacity: 0.75 },
    carrouselContainer: { marginTop: 10, width: '100%', height: 200, gap: 16 },

    infoWrapper: {
        width: '100%',
        marginTop: 12,
        marginBottom: 12,
        gap: 5,
        //backgroundColor: 'red',
    },

    infoRow: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
        //gap: 10,
        //backgroundColor: 'rgba(200,200,200,0.1)',
    },

    sepInfo: {
        height: 0.5, borderRadius: 15, width: '100%', backgroundColor: theme.colors.secondary_text, opacity: 0.2
    },

    descWrapper: {
        width: '100%',
        marginBottom: 16,
    },

    actionButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },

    bottomBar: {
        position: 'absolute',
        bottom: 80,
        left: 0,
        right: 0,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: theme.colors.primary_bg,
        paddingHorizontal: 20,
        paddingVertical: 14,
        borderTopWidth: 1,
        borderTopColor: 'rgba(0,0,0,0.1)',
        borderRadius: 0,
    },

    priceContainer: {
        flex: 1,
    },

    bottomLabel: {
        fontSize: 12,
        color: theme.colors.secondary_text,
        fontFamily: theme.fonts.montserrat_thin,
    },

    bottomPrice: {
        fontSize: 22,
        color: theme.colors.primary_text,
        fontFamily: theme.fonts.montserrat_bold,
    },

    addToCartButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.primary_text,
        paddingHorizontal: 24,
        paddingVertical: 14,
        borderRadius: 12,
        gap: 8,
    },

    addToCartButtonActive: {
        backgroundColor: '#00C853',
    },

    addToCartText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontFamily: theme.fonts.montserrat_bold,
    },
});