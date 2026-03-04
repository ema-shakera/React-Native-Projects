import { NavigationContainer } from "@react-navigation/native";
import Feed from "./screens/Feed";
import Messages from "./screens/Messages";
import AntDesign from "@expo/vector-icons/AntDesign";
import Entypo from "@expo/vector-icons/Entypo";
import { createBottomTabNavigator} from "@react-navigation/bottom-tabs";

const Tab = createBottomTabNavigator();

function TabGroup()
{
    return (
        <Tab.Navigator>
            <Tab.Screen name="Feed" component={Feed}
            options={{tabBarIcon: () => <AntDesign name="home" size={24} color="black" />}}/>
            <Tab.Screen name="Messages" component={Messages}
            options={{tabBarIcon: () => <Entypo name="new-message" size={24} color="black" />}}/>
        </Tab.Navigator>
    );
}

export default function Navigation() {
  return (
    <NavigationContainer>
      <TabGroup />
    </NavigationContainer>
  );
}