import { useFonts } from '@/hooks/useFonts';
import React, { useEffect, useRef } from 'react';
import { StyleSheet, FlatList, View, Dimensions, Text } from 'react-native';
import CarWireframe from '@/components/CarWireframe';
import theme from '@/styles/theme';
import Header from '@/components/Header';
import { Ionicons } from '@expo/vector-icons';

import { getCars } from '../../ecar-backend/utils.ts';
import { get } from 'react-native/Libraries/TurboModule/TurboModuleRegistry';

const { height } = Dimensions.get('window');

const TEST_CARS: any[] = [
    { id: 'welcome', type: 'welcome' }
];





export default function HomeScreen() {

    const fontsLoaded = useFonts();
    const flatListRef = useRef<FlatList>(null);

   
    (async () => {
        const cars = await getCars();
        cars.forEach((car: any, index: number) => {
            TEST_CARS.push({
                id: String(car.id),
                type: "car",
                name: car.name,
                price: car.price,
                imageUri: "https://placehold.co/1000x1800/png?text=VW+ID.3"
            });
        });
    })();


    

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
                            <View style={styles.arrowContainer}>
                                <Ionicons name="arrow-down-circle" size={24} color="black" onTouchEnd={scrollToFirstCar} />
                            </View>
                        </View>
                    </View>
                );
            }

            return <CarWireframe name={item.name} price={String(item.price)} imageUri={'https://placehold.co/1000x1800/png?text=VW+ID.3'} />;
        };

        return (
            <View style={styles.container}>
                <FlatList
                    ref={flatListRef}
                    data={TEST_CARS}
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
    container: { flex: 1, backgroundColor: theme.colors.primary_bg },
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