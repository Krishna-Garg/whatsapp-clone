import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { moderateScale, verticalScale } from "react-native-size-matters";
import ImagePath from "@/src/constants/ImagePath";
import { Link, router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const Terms = () => {
    const handleContinue = () => {
        // Handling the button press event to navigate to the login page
        router.push("/login");
    }
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.header_text}>Welcome to Wemeet</Text>
            </View>
            <View style={styles.body}>
                <Image
                    source={ImagePath.welcome_image}
                    style={styles.logo}
                    resizeMode="contain"
                />
                <Text style={styles.wemeet_text_logo}>By continuing to use Wemeet, you agree to the <Link href="https://www.google.com" style={styles.link}>Terms of Service</Link> and <Link href="https://www.google.com" style={styles.link}>Privacy Policy</Link>.</Text>
                <TouchableOpacity
                    style={styles.agreeButton}
                    onPress={handleContinue}
                    activeOpacity={0.7}
                >
                    <Text style={styles.agreeButtonText}>Agree and Continue</Text>
                </TouchableOpacity>
            </View>
            <View style={styles.footer}>
                <Text style={styles.from_text}>From</Text>
                <Text style={styles.wemeet_text}>WeMeet</Text>
            </View>
        </SafeAreaView>
    );
};
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#eee",
        alignItems: "center",
        justifyContent: "space-between",
    },
    header: {
        alignItems: "center",
        marginTop: verticalScale(45),
    },
    body: {
        alignItems: "center",
        paddingHorizontal: moderateScale(20),
    },
    footer: {
        alignItems: "center",
        height: verticalScale(60),
        paddingHorizontal: moderateScale(20),

    },
    logo: {
        width: moderateScale(200),
        height: moderateScale(200),
        borderRadius: moderateScale(100),
        marginBottom: verticalScale(20),

    },
    wemeet_text_logo: {
        fontSize: moderateScale(14),
        color: "#000",
        textAlign: "center",
        marginBottom: verticalScale(20),
    },
    from_text: {
        fontSize: moderateScale(12),
        color: "#867373",
    },
    wemeet_text: {
        fontSize: moderateScale(16),
        fontWeight: "bold",
        color: "#000",
    },
    header_text: {
        fontSize: moderateScale(20),
        fontWeight: "bold",
        color: "#00A884",
    },
    link: {
        color: "#00A884",
        textDecorationLine: "underline",
    },
    button: {
        backgroundColor: "#00A884",
        paddingVertical: verticalScale(10),
        paddingHorizontal: moderateScale(20),
        borderRadius: moderateScale(5),
    },
    agreeButton: {
        backgroundColor: '#00A884',
        paddingVertical: 16,
        paddingHorizontal: 32,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    agreeButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '600',
    },
});


export default Terms;