import React from 'react';
import { Animated, StyleSheet, Text } from 'react-native';
import { BALL_SIZE } from '../constants/gameConstants';


export default function Ball({ pos }) {
return (
<Animated.View style={[styles.ball, { transform: pos.getTranslateTransform() }]}>
<Text style={{ fontSize: 22 }}>⚪</Text>
</Animated.View>
);
}


const styles = StyleSheet.create({
ball: {
position: 'absolute',
width: BALL_SIZE,
height: BALL_SIZE,
borderRadius: BALL_SIZE / 2,
alignItems: 'center',
justifyContent: 'center',
backgroundColor: 'rgba(255,255,255,0.03)'
},
});