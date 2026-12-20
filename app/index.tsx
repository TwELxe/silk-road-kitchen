import { Header, Tabs } from "../chrome";
import { useState, useRef, useEffect } from "react";
import { View, Image, ScrollView, StatusBar } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Home, Label, Btn, paper, ink } from "../ui";
import { dishes, Menu, Details, money } from "../menu";
import { Booking, free, when, canOrder, at } from "../model";
import { Step, Form } from "../form";
import Storage from "@react-native-async-storage/async-storage";
const key = "silk-road-v1";
const empty = () => dishes.map(() => 0);
const book = "Book a table",
  review = "Pre-order",
  history = "My bookings",
  done = "Booking confirmed";
export default function App() {
  const [screen, page] = useState("Home"),
    [error, warn] = useState("");
  const [list, save] = useState<Booking[]>([]),
    [ready, loaded] = useState(false);
  const [slot, pick] = useState(() => at(Date.now() + 86400000, 19)),
    [count, change] = useState(4);
  const [name, setName] = useState(""),
    [phone, setPhone] = useState("");
  const [dish, select] = useState(0),
    [qty, update] = useState<number[]>(empty);
  const [checked, verify] = useState(false);
  const [cancel, ask] = useState("");
  const busy = useRef(false),
    inset = useSafeAreaInsets();
  useEffect(() => {
    Storage.getItem(key)
      .then((data) => {
        save(JSON.parse(data || "[]"));
        loaded(true);
      })
      .catch(() => warn("Could not read saved bookings."));
  }, []);
  function go(s: string) {
    page(s);
    warn("");
    ask("");
  }
  const active = dishes
    .map((d, i) => ({ ...d, i, quantity: qty[i] }))
    .filter((d) => d.quantity > 0);
  const total = active.reduce((n, d) => n + d.price * d.quantity, 0);
  function set(i: number, n: number) {
    update(qty.map((v, j) => (i === j ? Math.min(30, n) : v)));
  }
  function check() {
    if (!name.trim() || !/^\+?[0-9]{7,15}$/.test(phone.replace(/[ ()-]/g, "")))
      return warn("Enter a name and a phone number with 7 to 15 digits.");
    if (!free(slot, count, list)) return warn("Select an available time.");
    verify(true);
    go(review);
  }
  async function write(next: Booking[], target: string) {
    if (busy.current || !ready) return;
    busy.current = true;
    try {
      await Storage.setItem(key, JSON.stringify(next));
      save(next);
      go(target);
      if (target === done) {
        update(empty());
        verify(false);
        setName("");
        setPhone("");
      }
    } catch {
      warn("Could not save. Please try again.");
    } finally {
      busy.current = false;
    }
  }
  function confirm() {
    const table = free(slot, count, list);
    if (!table || !checked) return go(book);
    if (total && !canOrder(slot))
      return warn("Choose a later time or remove the dishes.");
    const order = total
      ? {
          items: active.map(({ name, quantity }) => ({ name, quantity })),
          total,
          start: slot - Math.max(...active.map((d) => d.minutes)) * 60000,
        }
      : undefined;
    write(
      [
        {
          id: String(101 + list.length),
          name,
          phone,
          slot,
          guests: count,
          table: table.number,
          status: "confirmed",
          order,
        },
        ...list,
      ],
      done,
    );
  }
  const home = screen === "Home",
    detail = screen === "Dish details";
  const tab =
    detail || screen === review
      ? "Menu"
      : screen === done
        ? history
        : screen === book
          ? "Home"
          : screen;
  return (
    <View style={{ flex: 1, backgroundColor: ink, alignItems: "center" }}>
      <View
        style={{
          flex: 1,
          width: "100%",
          maxWidth: 480,
          backgroundColor: paper,
          overflow: "hidden",
        }}
      >
        <Header
          go={go}
          top={inset.top}
          count={qty.reduce((a, b) => a + b, 0)}
        />
        <StatusBar barStyle={"light-content"} />
        {home ? (
          <Home go={go} />
        ) : (
          <ScrollView
            key={screen}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
              width: "100%",

              alignSelf: "center",
              paddingHorizontal: 16,
              paddingTop: 14,
              paddingBottom: 20,
              gap: 12,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Label size={screen === done ? 27 : 32}>
                {detail ? dishes[dish].name : screen}
              </Label>
              {screen === "Menu" && (
                <Btn
                  title={total ? "Review order" : book}
                  go={() => go(total ? review : book)}
                />
              )}
            </View>
            {screen === "Menu" && (
              <>
                {" "}
                <Menu
                  open={(i) => {
                    select(i);
                    go("Dish details");
                  }}
                />
              </>
            )}
            {detail && (
              <Details
                i={dish}
                back={() => go("Menu")}
                add={() => {
                  set(dish, qty[dish] + 1);
                  go(review);
                }}
              />
            )}
            {screen === book && (
              <Form
                {...{
                  slot,
                  pick: (s: number) => {
                    verify(false);
                    pick(s);
                  },
                  count,
                  change: (n: number) => {
                    verify(false);
                    change(n);
                  },
                  name,
                  setName: (s: string) => {
                    verify(false);
                    setName(s);
                  },
                  phone,
                  setPhone: (s: string) => {
                    verify(false);
                    setPhone(s);
                  },
                  list,
                  check,
                }}
              />
            )}
            {screen === review && (
              <>
                {checked && (
                  <Label>
                    Table available / {when(slot)} / {count} guests
                  </Label>
                )}
                {!active.length && <Label size={21}>No dishes selected</Label>}
                <Label muted>Pre-order at least 2 hours before arrival.</Label>
                {active.map((d) => (
                  <View
                    key={d.i}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 12,
                    }}
                  >
                    <Image source={d.photo} style={{ width: 84, height: 96 }} />
                    <View style={{ flex: 1, gap: 2 }}>
                      <Label size={18}>{d.name}</Label>
                      <Label muted>{money(d.price * d.quantity)}</Label>
                      <Step value={d.quantity} set={(n) => set(d.i, n)} />
                    </View>
                  </View>
                ))}
                <Label size={24}>Total {money(total)}</Label>
                <Btn title="Add dishes" outline go={() => go("Menu")} />
                {checked && (
                  <Btn
                    title="Change booking"
                    outline
                    go={() => {
                      verify(false);
                      go(book);
                    }}
                  />
                )}
                <Btn
                  title={checked ? "Confirm booking" : book}
                  disabled={!ready}
                  go={checked ? confirm : () => go(book)}
                />
              </>
            )}
            {screen === done && (
              <>
                <Label>
                  Reservation #{list[0].id} / Table {list[0].table}
                </Label>
                <Label>
                  {when(list[0].slot)} / {list[0].guests} guests
                </Label>
                <Label>
                  {list[0].order?.items
                    .map((i) => i.quantity + " x " + i.name)
                    .join(", ")}
                </Label>
                <Label>{money(list[0].order?.total || 0)}</Label>
                <Btn title="View my bookings" go={() => go(history)} />
              </>
            )}
            {screen === history && (
              <>
                {!list.length && <Label>No reservations yet.</Label>}
                {list.map((b) => (
                  <View
                    key={b.id}
                    style={{
                      borderBottomWidth: 1,
                      paddingVertical: 18,
                      gap: 12,
                    }}
                  >
                    <Label size={23}>
                      #{b.id} /{" "}
                      {b.status === "confirmed" ? "Confirmed" : "Cancelled"}
                    </Label>
                    <Label>
                      {when(b.slot)} / {b.guests} guests / Table {b.table}
                    </Label>
                    {b.order && (
                      <>
                        <Label>
                          {b.order.items
                            .map((i) => i.quantity + " x " + i.name)
                            .join(", ")}
                        </Label>
                        <Label>{money(b.order.total)}</Label>
                      </>
                    )}
                    {b.status === "confirmed" &&
                      b.slot > Date.now() &&
                      (cancel === b.id ? (
                        <>
                          <Btn
                            title="Yes, cancel booking"
                            go={() =>
                              write(
                                list.map((x) =>
                                  x.id === b.id
                                    ? { ...x, status: "cancelled" }
                                    : x,
                                ),
                                history,
                              )
                            }
                          />
                          <Btn
                            title="Keep booking"
                            outline
                            go={() => ask("")}
                          />
                        </>
                      ) : (
                        <Btn
                          title="Cancel booking"
                          outline
                          go={() => ask(b.id)}
                        />
                      ))}
                  </View>
                ))}
                <Btn title={book} go={() => go(book)} />
              </>
            )}
            {error !== "" && <Label>{error}</Label>}
          </ScrollView>
        )}
        <Tabs tab={tab} go={go} bottom={inset.bottom} />
      </View>
    </View>
  );
}
