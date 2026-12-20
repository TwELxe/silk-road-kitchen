# Silk Road Kitchen — mobile app

Silk Road Kitchen is a busy family restaurant in Tashkent. On Friday and Saturday
evenings every table is taken, and guests wait 40 minutes for plov that takes an
hour to cook. The restaurant wants a mobile app.

## Input from stakeholders

- **Dilshod (owner)** wants fewer empty tables from people who book and never come,
  and wants guests to order their main dishes in advance so the kitchen can start on time.
- **Malika (head chef)** needs pre-orders at least 2 hours before the booking, and
  wants to see each dish and its quantity, not just a total price.
- **Aziza (manager)** wants a simple app that her parents could use: big buttons,
  few steps, clear prices in UZS. It must work on both Android and iPhone.
- **Guests** told us: "I want to see the menu with photos and prices, pick a time,
  and know for sure that my table is booked."
## Photos from Wikimedia Commons
- [Samarkand Zigir-pilaf](https://commons.wikimedia.org/wiki/File:Samarkand_Zigir-pilaf.jpg) and [Achchiq-chuchuk](https://commons.wikimedia.org/wiki/File:%27Achchiq-chuchuk%27_-_uzbek_salad.jpg) by Shuhrataxmedov, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- [Uzbek Manti](https://commons.wikimedia.org/wiki/File:Uzbek_Manti_(bright).jpg) by Ramón, brightened by Off-shell, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [Samarqand noni](https://commons.wikimedia.org/wiki/File:Samarqand_noni.jpg) by Nodirbek Abdumalikov, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

## Try the app
On Windows run Start-Web.cmd with Node.js installed. On other systems run npm ci --legacy-peer-deps and npm run web. For native development use npm start with a compatible Expo SDK 54 client.
Use fictional information. Reservations and kitchen tickets are local to this device. There is no external service. Each slot is one hour, with last seating at 21:00. Times follow the device clock (use Tashkent time).
Choose Book a table, Friday at 19:00, four guests, then enter a test name and phone. Check availability, add Plov and Achichuk salad, use More on the salad and confirm. Expect 85 000 UZS. Reload and open My bookings to cancel.
