import React, { useEffect, useRef, useState } from "react";
import { View, StyleSheet, Animated } from "react-native";
import Ball from "./Ball";
import Coin from "./Coin";
import {
  PLAY_W,
  PLAY_H,
  BALL_SIZE,
  COIN_SIZE,
} from "../constants/gameConstants";
import useAccelerometer from "../hooks/useAccelerometer";

// utilities
const rand = (min, max) => Math.random() * (max - min) + min;

const generateCoins = (count) =>
  Array.from({ length: count }).map(() => ({
    id: Math.random().toString(36).slice(2, 9),
    x: rand(COIN_SIZE / 2, PLAY_W - COIN_SIZE / 2),
    y: rand(COIN_SIZE / 2, PLAY_H - COIN_SIZE / 2),
  }));

export default function GameArea({
  running,
  onScore,
  onCoinsChange,
  resetTrigger,
}) {
  const data = useAccelerometer(running);

  const pos = useRef(
    new Animated.ValueXY({
      x: PLAY_W / 2 - BALL_SIZE / 2,
      y: PLAY_H / 2 - BALL_SIZE / 2,
    })
  ).current;

  const logicalPos = useRef({
    x: PLAY_W / 2 - BALL_SIZE / 2,
    y: PLAY_H / 2 - BALL_SIZE / 2,
  });

  const velocity = useRef({ x: 0, y: 0 });

  const [coins, setCoins] = useState(() => generateCoins(6));

  // spawn coins every 5s
  useEffect(() => {
    if (!running) return;

    const spawner = setInterval(() => {
      setCoins((prev) => {
        if (prev.length >= 12) return prev;
        return [
          ...prev,
          {
            id: Math.random().toString(36).slice(2, 9),
            x: rand(COIN_SIZE / 2, PLAY_W - COIN_SIZE / 2),
            y: rand(COIN_SIZE / 2, PLAY_H - COIN_SIZE / 2),
          },
        ];
      });
    }, 5000);

    return () => clearInterval(spawner);
  }, [running]);

  // reset game
  useEffect(() => {
    logicalPos.current = {
      x: PLAY_W / 2 - BALL_SIZE / 2,
      y: PLAY_H / 2 - BALL_SIZE / 2,
    };
    velocity.current = { x: 0, y: 0 };

    pos.setValue(logicalPos.current);
    setCoins(generateCoins(6));
  }, [resetTrigger]);

  // main loop
  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      // ---------------------------------
      // FAST PHYSICS TUNING
      // ---------------------------------
      const SENS = 2000;   // HIGH sensitivity
      const FRICTION = 0.98; // keeps momentum

      const ax = data.x || 0;
      const ay = data.y || 0;

      // physics
      velocity.current.x += -ax * (SENS / 1000);
      velocity.current.y += ay * (SENS / 1000);

      velocity.current.x *= FRICTION;
      velocity.current.y *= FRICTION;

      logicalPos.current.x += velocity.current.x;
      logicalPos.current.y += velocity.current.y;

      // bounce on edges
      if (logicalPos.current.x < 0) {
        logicalPos.current.x = 0;
        velocity.current.x *= -0.5;
      }
      if (logicalPos.current.x > PLAY_W - BALL_SIZE) {
        logicalPos.current.x = PLAY_W - BALL_SIZE;
        velocity.current.x *= -0.5;
      }
      if (logicalPos.current.y < 0) {
        logicalPos.current.y = 0;
        velocity.current.y *= -0.5;
      }
      if (logicalPos.current.y > PLAY_H - BALL_SIZE) {
        logicalPos.current.y = PLAY_H - BALL_SIZE;
        velocity.current.y *= -0.5;
      }

      // animate the ball
      Animated.spring(pos, {
        toValue: {
          x: logicalPos.current.x,
          y: logicalPos.current.y,
        },
        useNativeDriver: false,
        speed: 30,
        bounciness: 0,
      }).start();

      // ---------------------------------
      // SAFE COLLISION DETECTION
      // ---------------------------------
      let removed = false;

      const newCoins = coins.filter((c) => {
        const bx = logicalPos.current.x + BALL_SIZE / 2;
        const by = logicalPos.current.y + BALL_SIZE / 2;

        const distSq = (c.x - bx) ** 2 + (c.y - by) ** 2;
        const rad = BALL_SIZE / 2 + COIN_SIZE / 2;

        if (distSq < rad * rad) {
          removed = true;
          return false;
        }
        return true;
      });

      // update coins once
      setCoins(newCoins);

      // update parent AFTER setCoins
      if (removed) onScore();
      onCoinsChange(newCoins.length);
    }, 30); // faster loop = smoother movement

    return () => clearInterval(interval);
  }, [running, data, coins]);

  return (
    <View style={styles.container}>
      {coins.map((c) => (
        <Coin key={c.id} x={c.x} y={c.y} />
      ))}
      <Ball pos={pos} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: PLAY_W,
    height: PLAY_H,
    backgroundColor: "#0f1724",
    borderColor: "#223",
    borderWidth: 1,
    overflow: "hidden",
    borderRadius: 14,
  },
});
