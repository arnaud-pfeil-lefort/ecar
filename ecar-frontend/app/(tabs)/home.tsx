import { useFonts } from '@/hooks/useFonts';
import React, { useEffect, useRef } from 'react';
import { StyleSheet, FlatList, View, Dimensions, Text } from 'react-native';
import CarWireframe from '@/components/CarWireframe';
import theme from '@/styles/theme';
import Header from '@/components/Header';
import { Ionicons } from '@expo/vector-icons';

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




export default function HomeScreen() {

    const fontsLoaded = useFonts();
    const flatListRef = useRef<FlatList>(null);

    // useEffect(() => {
    //     (async () => {
    //         const cars = await CallApi('cars');
    //         console.log('cars from api =>', cars);
    //     })();
    //     }, []);

    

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

            return <CarWireframe name={item.name} price={item.price} imageUri={item.imageUri} />;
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