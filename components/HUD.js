import React from 'react';
import { View, Text, StyleSheet } from 'react-native';


export default function HUD({ score, timeLeft, running }) {
return (
<View style={styles.hud}>
<Text style={styles.text}>Score: {score}</Text>
<Text style={styles.text}>Time: {timeLeft}s</Text>
<Text style={styles.text}>Running: {running ? 'Yes' : 'No'}</Text>
</View>
);
}


const styles = StyleSheet.create({
hud: {
width: '100%',
paddingHorizontal: 20,
paddingVertical: 10,
flexDirection: 'row',
justifyContent: 'space-between',
},
text: {
color: '#fff',
fontSize: 18,
},
});