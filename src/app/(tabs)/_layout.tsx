import { IconSymbol } from "@/src/components/ui/icon-symbol";
import { Tabs } from "expo-router";

const TabLayout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#008080",
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="house.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="taskForm"
        options={{
          title: "Task Form",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="note" color={color} />
          ),
        }}
      />
    </Tabs>
  );
};
export default TabLayout;
