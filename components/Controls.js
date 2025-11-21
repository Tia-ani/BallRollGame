import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';


export default function Controls({ running, startGame, stopGame, restart, boost }) {
return (
<View style={styles.controls}>
{!running ? (
<TouchableOpacity style={styles.btn} onPress={startGame}>
<Text style={styles.btnText}>Start</Text>
</TouchableOpacity>
) : (
<TouchableOpacity style={styles.btn} onPress={stopGame}>
<Text style={styles.btnText}>Pause</Text>
</TouchableOpacity>
)}


<TouchableOpacity style={styles.btn} onPress={restart}>
<Text style={styles.btnText}>Restart</Text>
</TouchableOpacity>


<TouchableOpacity style={[styles.btn, { backgroundColor: '#444' }]} onPress={boost}>
<Text style={styles.btnText}>Boost</Text>
</TouchableOpacity>
</View>
);
}


const styles = StyleSheet.create({
controls: {
marginTop: 10,
flexDirection: 'row',
justifyContent: 'space-around',
width: '100%',
},
btn: {
padding: 12,
backgroundColor: '#1f6feb',
borderRadius: 10,
},
btnText: {
color: 'white',
fontWeight: '700',
},
});