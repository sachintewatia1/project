import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

type Language = {
    code: string;
    name: string;
};

const Languages: Language[] = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'Hindi' },
    { code: 'fr', name: 'French' },
    { code: 'es', name: 'Spanish' },
];


const Language = () => {
   
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Select Language</Text>
            <FlatList
                data={Languages}
                keyExtractor={(item) => item.code}
                renderItem={({ item }) => (
                    <TouchableOpacity style={[styles.LanguageButton]}>
                        <Text
                            style={[styles.LanguageText,]} >
                            {item.name}
                        </Text>
                    </TouchableOpacity>
                )}
            />
            <TouchableOpacity
                style={styles.button}
                
            >
                <Text style={styles.buttonText}>Go to Login</Text>
            </TouchableOpacity>
        </View>
    );
};

export default Language;

const styles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: '#f8f8f8',
        borderRadius: 10,
        paddingTop: 50,
        flex: 1
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 12,
    },
    LanguageButton: {
        paddingVertical: 10,
        paddingHorizontal: 15,
        backgroundColor: '#bfbfbfff',
        borderRadius: 6,
        marginBottom: 10,
    },
    LanguageText: {
        fontSize: 16,
        color: '#333',
    },
    selected: {
        backgroundColor: '#007bff',
    },
    selectedText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    button: {
        backgroundColor: '#E6A743',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        alignItems:'center'
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },
});
