import { Tabs } from "expo-router"
//import {TabIconProps} from "../../type"
import { tabs } from "@/constants/data"
import clsx from "clsx"
import { Image } from "expo-image"
import { View } from "react-native"
const TabsLayout = () => {
    const TabIcon = ({ focused, icon }: TabIconProps) => {
        return (
            <View className="tabs-icon">
                <View className={clsx('tabs-pill', focused && 'tabs-active')}>
                    <Image source={icon} className="tabs-glyph" />
                </View>
            </View>
        )
    }
    return (

        <Tabs screenOptions={{
            headerShown: false,

            tabBarShowLabel: false,
            tabBarStyle: {
                position: "absolute"
            }
        }}>
            {tabs.map((tab) => (
                <Tabs.Screen key={tab.name} name={tab.name} options={{
                    title: tab.title,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon focused={focused} icon={tab.icon} />

                    )


                }} />
            ))}
        </Tabs>

    )
}



//      }}>
//     <Tabs.Screen name="index" options={{ title: "Home" }} />
//     <Tabs.Screen name="subscriptions" options={{ title: "Subscriptions" }} />
//     <Tabs.Screen name="insights" options={{ title: "Insights" }} />
//     <Tabs.Screen name="settings" options={{ title: "Settings" }} />
//     <Tabs.Screen name="subscriptions/[id]" options={{ href: null }} />
// </Tabs>




export default TabsLayout