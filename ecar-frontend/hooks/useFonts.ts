import { useState, useEffect } from 'react';
import { loadAsync } from 'expo-font';
import {Montserrat_900Black} from '@expo-google-fonts/montserrat';
import {Montserrat_900Black_Italic} from '@expo-google-fonts/montserrat';


export const useFonts = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function load() {
      await loadAsync({
        mignone: require('@/assets/fonts/Mignone.ttf'),
        noto_sans_jp: require('@/assets/fonts/NotoSansJP-Bold.ttf'),
        montserrat_bold: Montserrat_900Black,
        montserrat_bold_italic: Montserrat_900Black_Italic,
      });
      setLoaded(true);
    }
    load();
  }, []);

  return loaded;
};

// TO ADD FONTS IN A FILE : if (!fontsLoaded) return null;
