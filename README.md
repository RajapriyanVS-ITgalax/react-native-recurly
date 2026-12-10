# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

If NativeWind styles are missing after changing its configuration, restart Metro with
`npx expo start --clear`.

Choose Light or Dark under Profile > Appearance. The choice is saved on the device.

On launch, the logo and individually animated message letters rise from the supplied gift artwork over a
full-screen beach background. The layout adapts to phones and tablets;
reduced-motion settings show the finished artwork without animation. Deep links
still open their requested screen. The native splash is a
solid background while the app loads; native splash configuration changes
require a new build and Expo Go does not fully reflect them.

Profile edits are demo-only and saved unencrypted on the device, not to an
account. Do not enter sensitive personal information; photo editing and
phone/email verification are not implemented.

Screens and navigation routes live in `app/`. Tab-specific UI lives in
`components/home/`, `components/my-cards/`, `components/send-gift/`, and
`components/profile/`; components shared across tabs and the tab bar live in
`components/common/`. The shared shop section is used by Home and Shops.
Unimplemented actions are marked unavailable rather than opening a fake flow.

On the Send gift tab, allow contacts access to search phone contacts by name or
number. Contacts are read on the device and are not uploaded; refresh the list
after changing contacts or permissions. Contacts added in the app are stored
unencrypted on the device, separately from phone contacts. The On eGift list
contains demo contacts. Conversations, automatic replies, and gift sending are
simulated in React state for the current app session; nothing is delivered and
demo cards are not deducted. Account matching, QR scanning, photos, real chat,
and real gift transfers are not implemented. Phone contacts are unavailable on the web. Custom native
builds need to be rebuilt after adding the contacts permission.

Select a shop from Home or Shops to choose preset gift card values or enter a
custom amount within that shop's displayed range. The demo cart is shared
between screens while the app is open; checkout, payment and redemption are not
implemented.

Wallet cards use representative demo photos from Pexels: [food](https://www.pexels.com/photo/seafood-meal-on-a-plate-19835566/), [steak](https://www.pexels.com/photo/a-plate-of-food-with-a-steak-and-vegetables-27439945/), [shopping](https://www.pexels.com/photo/photo-of-shopping-mall-2767756/), [spa](https://www.pexels.com/photo/rolled-towels-by-a-swimming-pool-19533217/), [Fiji](https://www.pexels.com/photo/tropical-fiji-beach-with-palm-trees-and-ocean-view-33715472/), and [rice](https://www.pexels.com/photo/rice-served-in-a-restaurant-19120336/). See the [Pexels license](https://www.pexels.com/license/).

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.

# react-native-recurly
