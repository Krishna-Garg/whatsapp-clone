import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import ImagePath from "@/src/constants/ImagePath";
import { moderateScale, verticalScale } from "react-native-size-matters";
import { router, useRootNavigationState } from "expo-router";

const Auth = () => {
    const [isLoading, setIsLoading] = useState(true);
    //Used when doing production login but it is crashing so will do it later
    // const rootNavigationState = useRootNavigationState();
    // useEffect(() => {
    //     if (rootNavigationState?.key){
    //         router.push("/login");
    //     }
    // }, [rootNavigationState]);

    let navigate_to_welcome = () => {
        router.push("/login");
    };


    let loading_timeout = () => {
        setTimeout(() => {
            setIsLoading(false);
            setTimeout(navigate_to_welcome, 3000);
        });
    };
    useEffect(() => {
        setTimeout(loading_timeout, 2000);
    }, []);
    

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}></View>
            <View style={styles.body}>
                <Image
                    source={ImagePath.logo}
                    style={styles.logo}
                    resizeMode="contain"
                />
                <Text style={styles.wemeet_text_logo}>WeMeet</Text>

            </View>
            <View style={styles.footer}>
                {isLoading ? (
                    <>
                        <ActivityIndicator size={moderateScale(48)} color={"#0CCC83"} />
                        <Text style={styles.loading_text}>Loading...</Text>
                    </>
                ) : (
                    <>
                        <Text style={styles.from_text}>From</Text>
                        <Text style={styles.wemeet_text}>WeMeet</Text>
                    </>
                )}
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
        paddingVertical: verticalScale(70),
    },
    header: {
    },
    body: {
        alignItems: "center",
    },
    footer: {
        alignItems: "center",
        height: verticalScale(25),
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
    logo: {
        width: moderateScale(70),
        height: moderateScale(70),
    },
    wemeet_text_logo: {
        fontSize: moderateScale(24),
        fontWeight: "bold",
        color: "#00A884",
        marginTop: verticalScale(10),
    },
    loading_text: {
        marginTop: verticalScale(10),
        fontSize: moderateScale(14),
        color: "#00A884",
    },
});

export default Auth;
