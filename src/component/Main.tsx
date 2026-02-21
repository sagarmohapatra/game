import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/MaterialIcons';
import Gaming from '../assets/image/gaming.svg';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
type MainProps = NativeStackScreenProps<RootStackParamList, "Main">
const Main = ({ navigation }: MainProps) => {
    return (

        <View style={styles.container}>
            <View style={{ marginTop: 20 }}>
                <Text style={styles.gameContainer}>GAMEON</Text>
            </View>
            <View style={styles.ImageWaper}>
                <Gaming width={300} height={300} style={styles.ImageChange} />
            </View>

            <TouchableOpacity style={styles.buttonHome} onPress={() => navigation.navigate("Home")}>
                <Text style={styles.buttonText}>Let's Begin</Text>
                <Icon name="arrow-forward" size={30} color="#000" />
            </TouchableOpacity>
        </View>
    )
}

export default Main

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff"
    },
    gameContainer: {
        fontSize: 30,
        fontWeight: "bold",
        color: "#20315f"
    },
    buttonHome: {
        backgroundColor: "#AD40AF",
        padding: 20,
        width: "98%",
        borderRadius: 5,
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 50
    },
    buttonText: {
        fontWeight: "bold",
        fontSize: 18,
        color: "#fff",
        fontStyle: 'italic'
    },
    ImageChange: {
        transform: [{ rotate: "-15deg" }]
    },
    ImageWaper: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    }
})