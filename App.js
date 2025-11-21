import React, { useState, useCallback } from "react";
import { View, StyleSheet, StatusBar, Text } from "react-native";
import GameArea from "./components/GameArea";
import HUD from "./components/HUD";
import Controls from "./components/Controls";
import { PLAY_W } from "./constants/gameConstants";

export default function App() {
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45);
  const [resetTrigger, setResetTrigger] = useState(false);

  // called by GameArea when coin is collected
  const onScore = useCallback(() => {
    setScore((s) => s + 1);
  }, []);

  const onCoinsChange = useCallback((count) => {
    // you can display coin count if needed
  }, []);

  function startGame() {
    setScore(0);
    setTimeLeft(45);
    setResetTrigger((t) => !t); // force reset in GameArea
    setRunning(true);
  }

  function stopGame() {
    setRunning(false);
  }

  function restart() {
    setRunning(false);
    setScore(0);

    setTimeout(() => {
      setTimeLeft(45);
      setResetTrigger((t) => !t);
      setRunning(true);
    }, 200);
  }

  // handle game timer
  React.useEffect(() => {
    if (!running) return;
    if (timeLeft <= 0) {
      setRunning(false);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [running, timeLeft]);

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      {/* HUD (score + timer + running state) */}
      <HUD score={score} timeLeft={timeLeft} running={running} />

      {/* Game area container */}
      <View style={styles.playAreaWrapper}>
        <GameArea
          running={running}
          onScore={onScore}
          onCoinsChange={onCoinsChange}
          resetTrigger={resetTrigger}
        />
      </View>

      {/* Controls (Start / Pause / Restart / Boost) */}
      <Controls
        running={running}
        startGame={startGame}
        stopGame={stopGame}
        restart={restart}
      />

      {/* Footer Note */}
      <View style={styles.footer}>
        <Text style={{ color: "#ccc" }}>
          Tilt your device to move the ball. Collect coins!
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b1020",
    alignItems: "center",
    paddingTop: 24,
  },

  playAreaWrapper: {
    width: PLAY_W,
    alignItems: "center",
    marginTop: 8,
  },

  footer: {
    marginTop: 12,
    alignItems: "center",
  },
});
