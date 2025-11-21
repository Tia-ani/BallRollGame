import { Dimensions } from "react-native";

export const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get("window");

export const PLAY_AREA_PADDING = 20;
export const BALL_SIZE = 40;
export const COIN_SIZE = 28;
export const NUM_COINS = 6;
export const GAME_TIME_SEC = 45;

export const PLAY_W = SCREEN_W - PLAY_AREA_PADDING * 2;
export const PLAY_H = SCREEN_H - PLAY_AREA_PADDING * 2 - 150;
