import { View, Pressable, TextInput, ScrollView } from "react-native";
import Icon from "@expo/vector-icons/Ionicons";
import { Btn, Label, font, ink } from "./ui";
import { hours, at, dateLabel, free, Booking } from "./model";
export function Step({
  value,
  set,
  min = 0,
  max = 30,
}: {
  value: number;
  set: (n: number) => void;
  min?: number;
  max?: number;
}) {
  function control(add: boolean) {
    const disabled = add ? value >= max : value <= min;
    return (
      <Pressable
        disabled={disabled}
        accessibilityLabel={add ? "More" : "Less"}
        accessibilityRole="button"
        onPress={() => set(value + (add ? 1 : -1))}
        style={{
          width: 44,
          height: 44,
          borderWidth: 1,
          borderColor: ink + "50",
          borderRadius: 999,
          alignItems: "center",
          justifyContent: "center",
          opacity: disabled ? 0.45 : 1,
        }}
      >
        <Icon name={add ? "add" : "remove"} size={20} color={ink} />
      </Pressable>
    );
  }
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
      {control(false)}
      <Label size={18}>{value}</Label>
      {control(true)}
    </View>
  );
}
type Props = {
  slot: number;
  pick: (n: number) => void;
  count: number;
  change: (n: number) => void;
  name: string;
  setName: (s: string) => void;
  phone: string;
  setPhone: (s: string) => void;
  list: Booking[];
  check: () => void;
};
export function Form({
  slot,
  pick,
  count,
  change,
  name,
  setName,
  phone,
  setPhone,
  list,
  check,
}: Props) {
  const hour = new Date(slot).getHours();
  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    return at(d.setDate(d.getDate() + i), hour);
  });
  const input = {
    fontSize: 18,
    fontFamily: font,
    color: ink,
    borderBottomWidth: 1,
    minHeight: 48,
  };
  return (
    <>
      <Label>Date / {dateLabel(slot)}</Label>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        horizontal
        contentContainerStyle={{ gap: 8 }}
      >
        {days.map((d) => (
          <Btn
            compact
            key={d}
            title={dateLabel(d)}
            outline={slot !== d}
            go={() => pick(d)}
          />
        ))}
      </ScrollView>
      <Label>Time / {hour}:00</Label>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {hours.map((h) => (
          <Btn
            compact
            key={h}
            title={h + ":00"}
            outline={hour !== h}
            disabled={at(slot, h) <= Date.now()}
            go={() => pick(at(slot, h))}
          />
        ))}
      </View>
      {!free(slot, count, list) && (
        <Label>
          No table at this time.{" "}
          {hours
            .filter((h) => free(at(slot, h), count, list))
            .map((h) => h + ":00")
            .join(", ") || "Choose another day."}
        </Label>
      )}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Label>Guests</Label>
        <Step value={count} set={change} min={1} max={8} />
      </View>
      <TextInput
        accessibilityLabel="Name"
        placeholder="Name"
        placeholderTextColor={ink}
        style={input}
        value={name}
        onChangeText={setName}
      />
      <TextInput
        accessibilityLabel="Phone"
        placeholder="Phone"
        placeholderTextColor={ink}
        style={input}
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
      />
      <Label size={13} muted>
        Demo only. Use fictional contact details.
      </Label>
      <Btn title="Check availability" go={check} />
    </>
  );
}
