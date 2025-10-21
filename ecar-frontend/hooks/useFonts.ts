import { useState, useEffect } from 'react';
import { loadAsync } from 'expo-font';

export const useFonts = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function load() {
      await loadAsync({
        mignone: require('@/assets/fonts/Mignone.ttf'),
        noto_sans_jp: require('@/assets/fonts/NotoSansJP-Bold.ttf'),
      });
      setLoaded(true);
    }
    load();
  }, []);

  return loaded;
};


// TO ADD FONTS IN A FILE : if (!fontsLoaded) return null;