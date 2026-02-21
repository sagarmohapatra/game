import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const BannerSlider = ({ data }: { data: any }) => {
    if (!data || !data.image) return null;
    return (
        <View>
            <Image source={data.image} style={{ height: 150, width: 320, borderRadius: 10 }} />
        </View>
    )
}

export default BannerSlider

// const styles = StyleSheet.create({})