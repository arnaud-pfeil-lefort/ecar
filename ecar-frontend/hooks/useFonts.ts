import { useState, useEffect } from 'react';
import { loadAsync } from 'expo-font';

import { Montserrat_300Light } from '@expo-google-fonts/montserrat';
import { Montserrat_400Regular } from '@expo-google-fonts/montserrat';
import {Montserrat_900Black} from '@expo-google-fonts/montserrat';
import {Montserrat_900Black_Italic} from '@expo-google-fonts/montserrat';

import { Karantina_400Regular } from '@expo-google-fonts/karantina';
import { Karantina_700Bold } from '@expo-google-fonts/karantina';


export const useFonts = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function load() {
      await loadAsync({
        mignone: require('@/assets/fonts/Mignone.ttf'),
        noto_sans_jp: require('@/assets/fonts/NotoSansJP-Bold.ttf'),
        montserrat_thin: Montserrat_300Light,
        montserrat_regular: Montserrat_400Regular,
        montserrat_bold: Montserrat_900Black,
        montserrat_bold_italic: Montserrat_900Black_Italic,
        karantina_regular: Karantina_400Regular,
        karantina_bold: Karantina_700Bold,
      });
      setLoaded(true);
    }
    load();
  }, []);

  return loaded;
};

// TO ADD FONTS IN A FILE : if (!fontsLoaded) return null;
