import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: () => null,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
          tabBarIcon: () => null,
        }}
      />
      {/* Tambahkan ini 👇 */}
      <Tabs.Screen
        name="vote"
        options={{
          title: "Vote",
        }}
      />
    </Tabs>
  );
}