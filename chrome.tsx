import { View, Text, Pressable, useWindowDimensions } from "react-native";
import Icon from "@expo/vector-icons/Ionicons";
import { ink, paper, font, display, gold } from "./ui";
export function Header({
  top,
  go,
  count,
}: {
  top: number;
  go: (s: string) => void;
  count: number;
}) {
  const { height } = useWindowDimensions();
  return (
    <View style={{ backgroundColor: ink, paddingTop: top }}>
      <View
        style={{
          height: height < 500 ? 46 : 64,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: 16,
        }}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Silk Road Kitchen home"
          onPress={() => go("Home")}
          style={{
            flexDirection: "row",
            gap: 10,
            alignItems: "center",
            height: 44,
          }}
        >
          <View
            style={{
              width: 34,
              height: 34,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {["0deg", "45deg"].map((rotate) => (
              <View
                key={rotate}
                style={{
                  position: "absolute",
                  width: 24,
                  height: 24,
                  borderWidth: 1.5,
                  borderColor: gold,
                  transform: [{ rotate }],
                }}
              />
            ))}
            <View
              style={{
                width: 11,
                height: 11,
                transform: [{ rotate: "45deg" }],
                backgroundColor: gold,
              }}
            />
          </View>
          <Text
            style={{
              fontFamily: display,
              fontSize: 21,
              letterSpacing: -0.5,
              color: paper,
            }}
          >
            Silk Road Kitchen
          </Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open pre-order"
          onPress={() => go("Pre-order")}
          style={{
            width: 44,
            height: 44,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon name="bag-handle-outline" size={25} color={paper} />
          {count > 0 && (
            <Text
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                backgroundColor: gold,
                minWidth: 20,
                textAlign: "center",
                borderRadius: 999,
                fontFamily: font,
                fontSize: 13,
                color: ink,
              }}
            >
              {count}
            </Text>
          )}
        </Pressable>
      </View>
    </View>
  );
}
export function Tabs({
  tab,
  go,
  bottom,
}: {
  tab: string;
  go: (s: string) => void;
  bottom: number;
}) {
  const tabs = [
    ["Home", "home-outline", "home"],
    ["Menu", "restaurant-outline", "restaurant"],
    ["My bookings", "calendar-outline", "calendar"],
  ] as const;
  return (
    <View
      style={{
        flexDirection: "row",
        borderTopWidth: 1,
        borderColor: ink + "24",
        paddingBottom: bottom,
      }}
    >
      {tabs.map(([s, normal, selected]) => (
        <Pressable
          key={s}
          accessibilityRole="tab"
          accessibilityState={{ selected: tab === s }}
          onPress={() => go(s)}
          style={{
            flex: 1,
            height: 64,
            alignItems: "center",
            justifyContent: "center",
            gap: 3,
            opacity: s === tab ? 1 : 0.65,
          }}
        >
          {s === tab && (
            <View
              style={{
                position: "absolute",
                top: 0,
                width: 44,
                height: 3,
                backgroundColor: gold,
              }}
            />
          )}
          <Icon name={s === tab ? selected : normal} size={22} color={ink} />
          <Text style={{ fontFamily: font, fontSize: 13, color: ink }}>
            {s}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
