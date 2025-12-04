import React, { useRef, useState, useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, Image, Dimensions, TouchableOpacity, ScrollView, Button, Touchable, Animated, FlatList } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { theme } from '@/styles/theme';
import CarCardCarroussel from '@/components/car/CarCardCarroussel';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const ALL_CARS: Array<any> = [
    { id: '1', name: 'Porsche 911', price: '19 990 €', imageUri: 'https://placehold.co/1200x800/png?text=Peugeot+208', fuel: 'Essence', km: '45 000', year: '2019', description: 'Compacte fiable, faible consommation.' },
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

    // return (
    //     <View style={styles.container}>
    //         <ScrollView contentContainerStyle={{ paddingBottom: 60 }}>
    //             <Image source={{ uri: car.imageUri }} style={styles.image} resizeMode="cover" />

    //             <View style={styles.content}>
    //                 <View style={styles.headerRow}>
    //                     <View>
    //                         <Text style={styles.name}>{car.name}</Text>
    //                         <Text style={styles.price}>{car.price}</Text>
    //                     </View>
    //                     <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
    //                         <Text style={styles.closeText}>Back</Text>
    //                     </TouchableOpacity>
    //                 </View>

    //                 <View style={styles.infoRow}>
    //                     <Text style={styles.infoLabel}>Year</Text>
    //                     <Text style={styles.infoValue}>{car.year}</Text>
    //                     <Text style={styles.infoLabel}>KM</Text>
    //                     <Text style={styles.infoValue}>{car.km}</Text>
    //                     <Text style={styles.infoLabel}>Fuel</Text>
    //                     <Text style={styles.infoValue}>{car.fuel}</Text>
    //                 </View>

    //                 <Text style={styles.description}>{car.description}</Text>
    //             </View>
    //         </ScrollView>
    //     </View>
    // );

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
            return ALL_CARS.filter(c => {
                if (filterFuel && c.fuel !== filterFuel) return false;
                if (!query) return true;
                const q = query.toLowerCase();
                return c.name.toLowerCase().includes(q) || c.price.toLowerCase().includes(q);
            });
        }, [query, filterFuel]);

    const renderItem = ({ item }: { item: any }) => (
            <TouchableOpacity onPress={() => router.push({ pathname: '/(tabs)/search/car', params: { id: item.id } })}>
                <CarCardCarroussel name={item.name} price={item.price} imageUri={item.imageUri} />
            </TouchableOpacity>
        );


    return (
        <ScrollView style={{ flex: 1, backgroundColor: theme.colors.primary_bg }} contentContainerStyle={{ alignItems: 'center', paddingBottom: 60 }}>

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
                <Text style={ styles.title }>{car.name}</Text>

                <View style={styles.sep} />

                <View style={{ width: '100%', alignItems: 'flex-start' }}>
                    <Text style={{ fontSize: 20, color: theme.colors.primary_text, fontFamily: theme.fonts.montserrat_regular, opacity: 0.8 }}>Caractéristiques</Text>

                    {/* Bento grid: two-row asymmetric layout */}
                    <View style={styles.infoWrapper}>
                        <View style={styles.infoRow}>
                            <Text style={styles.tileLabel}>Marque</Text>
                            <Text style={styles.tileValue}>Porsche</Text>
                        </View>
                        <View style={styles.sepInfo} />
                        <View style={styles.infoRow}>
                            <Text style={styles.tileLabel}>Modèle</Text>
                            <Text style={styles.tileValue}>911</Text>
                        </View>
                        <View style={styles.sepInfo} />
                        <View style={styles.infoRow}>
                            <Text style={styles.tileLabel}>Année</Text>
                            <Text style={styles.tileValue}>{car.year}</Text>
                        </View>
                        <View style={styles.sepInfo} />
                        <View style={styles.infoRow}>
                            <Text style={styles.tileLabel}>Kilométrage</Text>
                            <Text style={styles.tileValue}>{car.km} km</Text>
                        </View>
                        <View style={styles.sepInfo} />
                        <View style={styles.infoRow}>
                            <Text style={styles.tileLabel}>Energie</Text>
                            <Text style={styles.tileValue}>{car.fuel}</Text>
                        </View>
                        <View style={styles.sepInfo} />
                        <View style={styles.infoRow}>
                            <Text style={styles.tileLabel}>Boite de vitesse</Text>
                            <Text style={styles.tileValue}>Automatique</Text>
                        </View>
                        <View style={styles.sepInfo} />
                        <View style={styles.infoRow}>
                            <Text style={styles.tileLabel}>Nombre de portes</Text>
                            <Text style={styles.tileValue}>2</Text>
                        </View>
                        <View style={styles.sepInfo} />
                        <View style={styles.infoRow}>
                            <Text style={styles.tileLabel}>Nombre de places</Text>
                            <Text style={styles.tileValue}>2</Text>
                        </View>
                        <View style={styles.sepInfo} />
                        <View style={styles.infoRow}>
                            <Text style={styles.tileLabel}>Couleur</Text>
                            <Text style={styles.tileValue}>Blanche</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.sep} />

                <View style={styles.descWrapper}>
                    <Text style={{ fontSize: 20, color: theme.colors.primary_text, fontFamily: theme.fonts.montserrat_regular, marginBottom: 8, opacity: 0.8 }}>Description</Text>
                    <Text style={{ fontSize: 12, color: theme.colors.primary_text, fontFamily: theme.fonts.montserrat_thin, lineHeight: 18, opacity: 0.8 }}>
                        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Temporibus consequuntur corrupti quae laborum voluptatem quaerat. Assumenda obcaecati laudantium neque doloribus eius sunt, sed sapiente ipsa laborum nobis distinctio ducimus officia!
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
                            contentContainerStyle={{ paddingHorizontal: 0 }}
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
    carrouselContainer: { marginTop: 10, width: '100%', height: 250, gap: 10 },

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
    }
});