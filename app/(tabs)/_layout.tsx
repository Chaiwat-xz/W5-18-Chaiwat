import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons"
import { StyleSheet } from "react-native";

export default function Layout(){
    return(
        <Tabs>
            <Tabs.Screen
                name="index"
                options={{
                    title:"First Page",
                    tabBarIcon: () => (
                        <Ionicons name="home" size={20} color="black" />
                    )
                }}
            />
            <Tabs.Screen 
                name="add"
                options={{
                    title:"Add",
                    tabBarIcon: () => (
                        <Ionicons name="add-circle-outline" size={20} color="black" />
                    )
                }}
            />
        </Tabs>
    )
}