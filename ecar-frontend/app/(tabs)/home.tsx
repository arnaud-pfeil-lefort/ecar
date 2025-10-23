import { useFonts } from '@/hooks/useFonts';
import { StyleSheet } from 'react-native';
import ScrollTemplate from '@/components/ScrollTemplate';
import CarWireframe from '@/components/CarWireframe';


export default function HomeScreen() {
    const fontsLoaded = useFonts();

    if (!fontsLoaded) return null;

    return (
        <ScrollTemplate headerText="Kalixcar">
            <CarWireframe
                            imageUri="https://placehold.co/1000x600/png?text=Voiture+PNG"
                            name="Peugeot 208"
                            price="19 990 €"
            />
        </ScrollTemplate>
    );
}

const styles = StyleSheet.create({
    
});