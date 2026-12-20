import { useState, useEffect, useRef, ReactNode } from "react";
import {
  Text,
  View,
  Pressable,
  Image,
  StyleSheet,
  Animated,
  Easing,
  AccessibilityInfo,
  Platform,
  useWindowDimensions,
} from "react-native";

export const ink = "#191610",
  paper = "#FFF9EF",
  gold = "#FFB348";
export const font = "Manrope",
  display = "Playfair";
export function Label({
  children,
  size = 16,
  muted = false,
}: {
  children: ReactNode;
  size?: number;
  muted?: boolean;
}) {
  return (
    <Text
      style={{
        fontFamily: size > 25 ? display : font,
        fontSize: size,
        color: ink,
        lineHeight: size * (size > 25 ? 1.08 : 1.55),
        letterSpacing: size > 25 ? -1 : 0,
        opacity: muted ? 0.72 : 1,
      }}
    >
      {children}
    </Text>
  );
}
export function Btn({
  title,
  go,
  compact = false,
  outline = false,
  light = false,
  disabled = false,
}: {
  title: string;
  go: () => void;
  compact?: boolean;
  outline?: boolean;
  light?: boolean;
  disabled?: boolean;
}) {
  const [hover, set] = useState(false);
  const color = light ? paper : ink;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={go}
      onHoverIn={() => set(true)}
      onHoverOut={() => set(false)}
      style={({ pressed }) => ({
        minHeight: compact ? 46 : 56,
        paddingHorizontal: compact ? 10 : 13,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 999,
        backgroundColor: outline ? "transparent" : gold,
        borderWidth: outline ? 1 : 0,
        borderColor: color,
        opacity: disabled ? 0.45 : 1,
        transform: [{ translateY: pressed ? 2 : hover ? -2 : 0 }],
      })}
    >
      <Text
        style={{
          fontSize: compact ? 15 : 18,
          fontFamily: font,
          color: outline ? color : ink,
          ...(light && outline
            ? {
                textShadowColor: ink,
                textShadowRadius: 4,
                textShadowOffset: { width: 0, height: 1 },
              }
            : {}),
        }}
      >
        {title}
      </Text>
    </Pressable>
  );
}
export function Rise({
  children,
  delay,
}: {
  children: ReactNode;
  delay: number;
}) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (
        reduce ||
        (Platform.OS === "web" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      )
        v.setValue(1);
      else
        Animated.timing(v, {
          toValue: 1,
          duration: 900,
          delay,
          easing: Easing.bezier(0.22, 1, 0.36, 1),
          useNativeDriver: false,
        }).start();
    });
  }, []);
  return (
    <Animated.View
      style={{
        opacity: v,
        transform: [
          {
            translateY: v.interpolate({
              inputRange: [0, 1],
              outputRange: [28, 0],
            }),
          },
        ],
        ...(Platform.OS === "web"
          ? ({
              filter: v.interpolate({
                inputRange: [0, 1],
                outputRange: ["blur(14px)", "blur(0px)"],
              }),
            } as any)
          : {}),
      }}
    >
      {children}
    </Animated.View>
  );
}
export function Home({ go }: { go: (name: string) => void }) {
  const { width, height } = useWindowDimensions();
  const top = 0;
  const size = Math.min(78, width * 0.18, height * 0.087);
  return (
    <View style={{ flex: 1, backgroundColor: ink }}>
      <Image
        source={require("./assets/hero.jpg")}
        style={{
          ...StyleSheet.absoluteFillObject,
          width: "100%",
          height: "100%",
        }}
      />
      <View
        pointerEvents="none"
        style={{
          ...StyleSheet.absoluteFillObject,
          ...(Platform.OS === "web"
            ? ({
                backdropFilter: "blur(24px)",
                maskImage: "linear-gradient(to top, black 8%, transparent 52%)",
              } as any)
            : {}),
        }}
      />
      <View
        style={{
          flex: 1,
          justifyContent: height < 520 ? "flex-end" : "space-between",
          padding: height < 520 ? 8 : 16,
          paddingTop: top + (height < 520 ? 6 : 24),
        }}
      >
        {height >= 520 && (
          <Rise delay={100}>
            <Text style={[s.white, { fontSize: 12, letterSpacing: 2.1 }]}>
              TASHKENT / UZBEKISTAN
            </Text>
          </Rise>
        )}
        <View style={{ gap: height < 520 ? 3 : 14, alignItems: "flex-start" }}>
          <Rise delay={300}>
            <Text
              style={[
                s.white,
                {
                  fontFamily: display,
                  fontSize: size,
                  lineHeight: size * 0.95,
                  letterSpacing: -size * 0.035,
                  paddingBottom: 8,
                },
              ]}
            >
              Silk Road{"\n"}Kitchen
            </Text>
          </Rise>
          <Rise delay={400}>
            <Text style={[s.white, { fontSize: 18 }]}>Daily 11:00 – 22:00</Text>
          </Rise>
          <Rise delay={500}>
            <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap" }}>
              <Btn title="Book a table" go={() => go("Book a table")} />
              <Btn outline light title="View menu" go={() => go("Menu")} />
            </View>
          </Rise>
          <Rise delay={600}>
            <Text style={[s.white, { fontSize: 13 }]}>
              No advance payment required
            </Text>
          </Rise>
        </View>
      </View>
    </View>
  );
}
const s = StyleSheet.create({
  white: {
    color: paper,
    fontFamily: font,
    textShadowColor: ink,
    textShadowRadius: 5,
    textShadowOffset: { width: 0, height: 1 },
  },
});
