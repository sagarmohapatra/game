import { ImageBackground, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Feather from 'react-native-vector-icons/Feather';
import Carousel from 'react-native-snap-carousel';
import BannerSlider from '../component/BannerSlider';
import { windowWidth } from '../utils/Dimensions';
// import { sliderWidth } from "../utils/Dimensions"
import Pinar from 'pinar';
import { sliderData } from '../model/data';
const BannerItem = ({ item }: { item: any }) => {
    return <BannerSlider data={item} />
}

const HomeScreen = () => {

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
            <ScrollView style={{ paddingHorizontal: 20, }}>
                <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 20 }}>
                    <Text style={styles.helloStye}>Hello Sagar</Text>
                    <ImageBackground source={require('../assets/image/user-profile.jpg')}
                        style={{ width: 35, height: 35, }}
                        imageStyle={{ borderRadius: 25 }} />


                </View>
                <View style={{
                    flexDirection: "row", alignItems: "center",
                    backgroundColor: "#f0f0f0", borderRadius: 8, paddingHorizontal: 10,
                    paddingVertical: 8, borderWidth: 1
                }}>
                    <Feather name='search' size={20} color="#c6c6c6" style={{ marginRight: 5 }} />
                    <TextInput placeholder='Serach here' />
                </View>
                <View style={{ marginVertical: 15, flexDirection: "row", justifyContent: "space-between" }}>
                    <Text style={styles.helloStye}>Upcoming Games</Text>
                    <TouchableOpacity onPress={() => { }}>
                        <Text style={{ color: "#0aada8" }}>See all</Text>
                    </TouchableOpacity>
                </View>
                <View style={{
                    flex: 1,
                    alignItems: 'center',
                }} >
                    <Pinar

                        width={windowWidth * 5 / 6}
                        height={150}
                        loop={true}
                        autoplay={true}

                    >
                        {sliderData.map((item, index) => (
                            <BannerItem key={index} item={item} />
                        ))}
                    </Pinar>
                </View>

            </ScrollView>
        </SafeAreaView>
    )
}

export default HomeScreen

const styles = StyleSheet.create({
    helloStye: {
        fontSize: 16,
        // fontFamily: "Roboto-Medium"
    },

})