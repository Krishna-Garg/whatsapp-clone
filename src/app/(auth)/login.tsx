// import React, { useState } from 'react';
// import { signInWithEmailAndPassword, signInWithCredential, GoogleAuthProvider } from 'firebase/auth';
// import { auth } from '../../config/firebase';
// import * as WebBrowser from 'expo-web-browser';
// import * as Google from 'expo-auth-session/providers/google';

// import {
//     View,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     StyleSheet,
//     ActivityIndicator,
//     Alert,
// } from 'react-native';
// import { router } from 'expo-router';

// WebBrowser.maybeCompleteAuthSession();

// export default function login({ navigation }: { navigation: any }) {
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [loading, setLoading] = useState(false);

//     //Below is the corrected code written to do authentication but the clientId thing is giving me headaches, I cannot wrap my head around it so we will skip it for the sake of UI

//     const [request, response, promptAsync] = Google.useAuthRequest({
//         clientId: process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID,
//     });

//     React.useEffect(() => {
//         if (response?.type === 'success' && response.authentication) {
//             handleGoogleSignIn(response.authentication.accessToken);
//         }
//     }, [response]);

//     const handleEmailPasswordLogin = async () => {
//         if (!email || !password) {
//             Alert.alert('Error', 'Please enter email and password');
//             return;
//         }

//         setLoading(true);
//         try {
//             await signInWithEmailAndPassword(auth, email, password);
//             navigation.replace('MainStack');
//         } catch (error: any) {
//             Alert.alert('Login Failed', error.message);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleGoogleSignIn = async (accessToken: string) => {
//         setLoading(true);
//         try {
//             const credential = GoogleAuthProvider.credential(null, accessToken);
//             await signInWithCredential(auth, credential);
//             navigation.replace('MainStack');
//         } catch (error: any) {
//             Alert.alert('Google Sign-In Failed', error.message);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleSignIn = () => {
//         router.push("/(main)");
//     }

//     return (
//         <View style={styles.container}>
//             <Text style={styles.title}>WeMeet Login</Text>

//             <TextInput
//                 style={styles.input}
//                 placeholder="Email"
//                 // value={email}
//                 // onChangeText={setEmail}
//                 // editable={!loading}
//                 keyboardType="email-address"
//             />

//             <TextInput
//                 style={styles.input}
//                 placeholder="Password"
//                 // value={password}
//                 // onChangeText={setPassword}
//                 // secureTextEntry
//                 // editable={!loading}
//             />

//             <TouchableOpacity
//                 // style={[styles.button, loading && styles.buttonDisabled]}
//                 // onPress={handleEmailPasswordLogin}
//                 // disabled={loading}
//                 onPress={handleSignIn}
//             >
//                 {loading ? (
//                     <ActivityIndicator color="#fff" />
//                 ) : (
//                     <Text style={styles.buttonText}>Sign In with Email</Text>
//                 )}
//             </TouchableOpacity>

//             <TouchableOpacity
//                 // style={[styles.googleButton, !request && styles.buttonDisabled]}
//                 // onPress={() => promptAsync()}
//                 // disabled={loading || !request}
//                 onPress={handleSignIn}
//             >
//                 <Text style={styles.buttonText}>Sign In with Google</Text>
//             </TouchableOpacity>

//             <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
//                 <Text style={styles.link}>Don't have an account? Sign Up</Text>
//             </TouchableOpacity>
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//         padding: 20,
//         backgroundColor: '#fff',
//     },
//     title: {
//         fontSize: 28,
//         fontWeight: 'bold',
//         marginBottom: 30,
//     },
//     input: {
//         width: '100%',
//         borderWidth: 1,
//         borderColor: '#ddd',
//         padding: 12,
//         marginBottom: 15,
//         borderRadius: 8,
//     },
//     button: {
//         width: '100%',
//         backgroundColor: '#007AFF',
//         padding: 12,
//         borderRadius: 8,
//         alignItems: 'center',
//         marginBottom: 10,
//     },
//     googleButton: {
//         width: '100%',
//         backgroundColor: '#DB4437',
//         padding: 12,
//         borderRadius: 8,
//         alignItems: 'center',
//         marginBottom: 15,
//     },
//     buttonText: {
//         color: '#fff',
//         fontSize: 16,
//         fontWeight: '600',
//     },
//     buttonDisabled: {
//         opacity: 0.6,
//     },
//     link: {
//         color: '#007AFF',
//         fontSize: 14,
//         marginTop: 10,
//     },
// });


import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
const login = () => {
    return(
        <SafeAreaView>
            
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({

});


export default login;