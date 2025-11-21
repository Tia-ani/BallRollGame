import { useEffect, useState } from 'react';
import { Accelerometer } from 'expo-sensors';


export default function useAccelerometer(enabled = true) {
const [data, setData] = useState({ x: 0, y: 0, z: 0 });


useEffect(() => {
if (!enabled) return;
Accelerometer.setUpdateInterval(40);
const sub = Accelerometer.addListener(setData);
return () => sub && sub.remove();
}, [enabled]);


return data;
}