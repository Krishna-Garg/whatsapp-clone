import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator } from "react-native";
import * as SplashScreen from "expo-splash-screen";
import { Redirect, Slot, Stack } from "expo-router";

SplashScreen.preventAutoHideAsync();
const RootNavigation = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    // const [isReady, setIsReady] = useState(false);

    // useEffect(() => {
    //     const prepare = async() =>{
    //         await new Promise(resolve => setTimeout(resolve, 4000));
    //         setIsReady(true);
    //         await SplashScreen.hideAsync();
    //     };
    //     prepare();
    // }, []);
    // if(!isReady){
    //     return(
    //         <ActivityIndicator />
    //     );
    // }

    useEffect(()=>{
        SplashScreen.hideAsync();
    })

    return (
        // screenOptions={{headerShown: false}}
        <>
            <Stack screenOptions={{headerShown: false}}/>
            { isLoggedIn ? ( <Redirect href="/(main)" /> ) : ( <Redirect href="/(auth)" /> ) }
        </>
    );
};

export default RootNavigation;