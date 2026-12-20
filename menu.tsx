import { useState } from "react";
import Icon from "@expo/vector-icons/Ionicons";
import { ink, paper, font, display } from "./ui";
import { Text, useWindowDimensions } from "react-native";
import { Image, Pressable, View } from "react-native";
import { Label, Btn, Rise } from "./ui";
export const dishes = [
  {
    name: "Plov",
    category: "Mains",
    price: 45000,
    minutes: 60,
    details: "Lamb, carrots, rice and cumin",
    photo: require("./assets/hero.jpg"),
  },
  {
    name: "Manti",
    category: "Mains",
    price: 38000,
    minutes: 45,
    details: "Steamed dumplings with beef and onion",
    photo: require("./assets/manti.jpg"),
  },
  {
    name: "Achichuk salad",
    category: "Salads",
    price: 20000,
    minutes: 10,
    details: "Tomatoes, cucumbers and thinly sliced onion",
    photo: require("./assets/salad.jpg"),
  },
  {
    name: "Samarkand non",
    category: "Bread",
    price: 8000,
    minutes: 15,
    details: "Round bread baked in a clay oven",
    photo: require("./assets/bread.jpg"),
  },
];
export const money = (n: number) =>
  n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") + "\u00a0UZS";
export function Menu({ open }: { open: (i: number) => void }) {
  const [category, filter] = useState("All");
  const { width } = useWindowDimensions();
  const compact = width < 370;
  return (
    <>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          gap: 4,
        }}
      >
        {["All", ...new Set(dishes.map((d) => d.category))].map((c) => (
          <Pressable
            key={c}
            accessibilityRole="button"
            accessibilityState={{ selected: category === c }}
            onPress={() => filter(c)}
            style={{
              minHeight: 44,
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              borderRadius: 999,
              backgroundColor: c === category ? ink : "transparent",
              borderWidth: c === category ? 0 : 1,
              borderColor: ink + "40",
            }}
          >
            <Text
              style={{
                fontFamily: font,
                fontSize: 14,
                color: c === category ? paper : ink,
              }}
            >
              {c}
            </Text>
          </Pressable>
        ))}
      </View>
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
          rowGap: 16,
        }}
      >
        {dishes.map((d, i) =>
          category !== "All" && category !== d.category ? null : (
            <View key={i} style={{ width: "48.4%" }}>
              <Rise delay={50 * i}>
                <Pressable
                  onPress={() => open(i)}
                  accessibilityRole="button"
                  style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
                >
                  <Image
                    source={d.photo}
                    resizeMode="cover"
                    style={{
                      width: "100%",
                      height: (Math.min(width, 480) - 32) * 0.43,
                    }}
                  />
                  <Text
                    style={{
                      fontFamily: display,
                      color: ink,
                      fontSize: compact ? 17 : 20,
                      letterSpacing: -0.45,
                      marginTop: 7,
                    }}
                  >
                    {d.name}
                  </Text>
                  <View
                    style={{
                      flexDirection: "row",
                      gap: 4,
                      alignItems: "center",
                      marginVertical: 4,
                      opacity: 0.7,
                    }}
                  >
                    <Icon name="time-outline" size={14} color={ink} />
                    <Text
                      style={{ fontFamily: font, fontSize: 13, color: ink }}
                    >
                      {d.minutes} min
                    </Text>
                  </View>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Label size={compact ? 14 : 16}>{money(d.price)}</Label>
                    <Icon name="chevron-forward" size={16} color={ink} />
                  </View>
                </Pressable>
              </Rise>
            </View>
          ),
        )}
      </View>
    </>
  );
}
export function Details({
  i,
  add,
  back,
}: {
  i: number;
  add: () => void;
  back: () => void;
}) {
  const d = dishes[i];
  const { width, height } = useWindowDimensions();
  return (
    <>
      <Image
        source={d.photo}
        style={{
          width: "100%",
          height: Math.min((Math.min(width, 480) - 32) * 0.73, height * 0.34),
        }}
      />
      <Label>{d.details}</Label>
      <Label>
        {d.minutes} min / {money(d.price)}
      </Label>
      <Btn title="Add to pre-order" go={add} />
      <Btn title="View menu" outline go={back} />
    </>
  );
}
