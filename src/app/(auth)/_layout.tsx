import { View } from "react-native";
import { Stack } from "expo-router";
import React from "react";

const AuthStack = () => {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index"  />
            <Stack.Screen name="terms_agree" />
            <Stack.Screen name="login"  />
        </Stack>
    );
};

export default AuthStack;