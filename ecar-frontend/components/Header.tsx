import { Text, View, StyleSheet } from "react-native";
import { theme } from "@/styles/theme";


export default function Header({headerText} : {headerText: string}) {

    return (
        <View style={styles.header}>
            <Text style={styles.headerText}>{headerText}</Text>
        </View>
    );

}

const styles = StyleSheet.create({
          header: {
              height: "auto",
              paddingHorizontal: 24,
              marginTop: 75,
              flexDirection: "column",
              alignItems: "center",
            },
            headerText: {
              fontFamily: theme.fonts.montserrat_bold_italic,
              fontSize: 50, 
              fontWeight: "700", 
              color: theme.colors.primary_text,
            },
          }
);