declare module "react-native-wheel-of-fortune" {
  import React from "react";
  import { ViewStyle, ImageSourcePropType } from "react-native";

  interface WheelOfFortuneOptions {
    rewards: string[];
    knobSize?: number;
    borderWidth?: number;
    borderColor?: string;
    innerRadius?: number;
    duration?: number;
    backgroundColor?: string;
    textAngle?: "horizontal" | "vertical";
    knobSource?: ImageSourcePropType;
  }

  interface WheelOfFortuneProps {
    options: WheelOfFortuneOptions;
    getWinner: (value: string, index: number) => void;
  }

  export default class WheelOfFortune extends React.Component<
    WheelOfFortuneProps
  > {
    _tryAgain: () => void;
  }
}
