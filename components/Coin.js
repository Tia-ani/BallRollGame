import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COIN_SIZE } from '../constants/gameConstants';


export default function Coin({ x, y }) {
return (
<View style={[styles.coin, { left: x - COIN_SIZE / 2, top: y - COIN_SIZE / 2 }]}>
<Text style={{ fontSize: 20 }}>💰</Text>
</View>
);
}


const styles = StyleSheet.create({
coin: {
position: 'absolute',
width: COIN_SIZE,
height: COIN_SIZE,
alignItems: 'center',
justifyContent: 'center',
},
});