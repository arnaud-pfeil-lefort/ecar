import { useFonts } from '@/hooks/useFonts';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, StatusBar, StyleSheet, View, Text } from 'react-native';
import Header from '@/components/Header';
import { theme } from '@/styles/theme';


export default function ScrollTemplate({children, headerText} : {children?: React.ReactNode, headerText: string}) {
    const fontsLoaded = useFonts();

    if (!fontsLoaded) return null;

    return (
            <SafeAreaView style={[styles.container, styles.fill]} edges={[]}>

                    <ScrollView showsVerticalScrollIndicator={false} contentInsetAdjustmentBehavior="never" style={styles.scroll}>

                    <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

                    <Header headerText={headerText} />

                    <View style={styles.contentWrapper}>
                        {children}
                    </View>
                    
                    </ScrollView>

            </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1,
        backgroundColor: theme.colors.primary_bg,
    },
    fill: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 999,
        overflow: 'visible',
    },
    scroll: {
        flex: 1,
        width: '100%',
    },
    contentWrapper: {
        flex: 1,
        width: '100%',
        alignItems: 'center',
        paddingTop: 30,
        marginBottom: 100,
    }
});