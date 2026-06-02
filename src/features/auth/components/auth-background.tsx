import { StyleSheet, View, type ViewStyle } from "react-native";
import Svg, { Circle, Defs, RadialGradient, Stop } from "react-native-svg";

const ACCENT = "#FF7A20";

type RadialOrbProps = {
  size: number;
  style?: ViewStyle;
  centerOpacity?: number;
};

function RadialOrb({ size, style, centerOpacity = 0.35 }: RadialOrbProps) {
  const r = size / 2;

  return (
    <View style={[{ width: size, height: size }, style]} pointerEvents="none">
      <Svg width={size} height={size}>
        <Defs>
          <RadialGradient id="glow" cx="50%" cy="50%" rx="50%" ry="50%">
            <Stop offset="0%" stopColor={ACCENT} stopOpacity={centerOpacity} />
            <Stop offset="45%" stopColor={ACCENT} stopOpacity={0.12} />
            <Stop offset="100%" stopColor={ACCENT} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx={r} cy={r} r={r} fill="url(#glow)" />
      </Svg>
    </View>
  );
}

export function AuthBackground() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <RadialOrb
        size={380}
        centerOpacity={0.28}
        style={{ position: "absolute", top: -140, right: -120 }}
      />
      <RadialOrb
        size={320}
        centerOpacity={0.22}
        style={{ position: "absolute", bottom: -100, left: -110 }}
      />
    </View>
  );
}