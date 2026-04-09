import { StyleSheet, Text, Touchable, TouchableOpacity, View } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const ButtonComp = ({ title, onPress, style }: any) => {
    return (
        <TouchableOpacity 
        style={[styles.button_container, style]} 
        onPress={onPress}
        activeOpacity={0.8}
        >
            <Text style={styles.button_text}>{title}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button_container: {
        backgroundColor: "#00A884",
        width: "100%",
        paddingVertical: verticalScale(10),
        paddingHorizontal: scale(20),
        alignItems: "center",
        borderRadius: moderateScale(4),
    },
    button_text: {
        color: "#fff",
        fontSize: moderateScale(16),
        fontWeight: "bold",
    }
});

export default ButtonComp;
