import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import PatientsScreen from '../screens/PatientsScreen';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import tw from '../theme/tailwind';
import {
  homeIcon,
  homeIconGreen,
  patientsIcon,
  patientsIconGreen,
  profileIcon,
  profileIconGreen,
  recordsIcon,
  recordsIconGreen,
  scheduleIcon,
  scheduleIconGreen,
} from '../utils/SvgIcons';
import { SvgXml } from 'react-native-svg';

const Tab = createBottomTabNavigator();

function HomeDummy() {
  return (
    <View style={tw`flex-1 items-center justify-center`}>
      <Text>Home</Text>
    </View>
  );
}
function ScheduleDummy() {
  return (
    <View style={tw`flex-1 items-center justify-center`}>
      <Text>Schedule</Text>
    </View>
  );
}
function RecordsDummy() {
  return (
    <View style={tw`flex-1 items-center justify-center`}>
      <Text>Records</Text>
    </View>
  );
}
function ProfileDummy() {
  return (
    <View style={tw`flex-1 items-center justify-center`}>
      <Text>Profile</Text>
    </View>
  );
}

const TAB_ITEMS = [
  { name: 'Home', icon: homeIcon, iconHighlighted: homeIconGreen, component: HomeDummy },
  {
    name: 'Patients',
    icon: patientsIcon,
    iconHighlighted: patientsIconGreen,
    component: PatientsScreen,
  },
  {
    name: 'Schedule',
    icon: scheduleIcon,
    iconHighlighted: scheduleIconGreen,
    component: ScheduleDummy,
  },
  {
    name: 'Records',
    icon: recordsIcon,
    iconHighlighted: recordsIconGreen,
    component: RecordsDummy,
  },
  {
    name: 'Profile',
    icon: profileIcon,
    iconHighlighted: profileIconGreen,
    component: ProfileDummy,
  },
];

const CustomBottomTabBar = ({ state, descriptors, navigation }: any) => {
  return (
    <View style={tw`flex-row items-center justify-between px-4 h-[100px] bg-[#FFFFFF]`}>
      {state.routes.map((route: any, index: number) => {
        const focused = state.index === index;
        const { options } = descriptors[route.key];
        const icon = TAB_ITEMS[index]?.icon ?? 'ellipse';
        const iconHighlighted = TAB_ITEMS[index]?.iconHighlighted ?? 'ellipse';
        const color = focused ? '#2CB5A0' : '#8B98A8';
        return (
          <TouchableOpacity
            key={route.key}
            onPress={() => navigation.navigate(route.name)}
            style={tw`flex-1 items-center`}
            activeOpacity={0.8}
          >
            <SvgXml xml={focused ? iconHighlighted : icon} />
            <Text style={[tw`text-xs mt-1`, { color }]}>{route.name}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <CustomBottomTabBar {...props} />}
      initialRouteName="Patients"
    >
      <Tab.Screen name="Home" component={HomeDummy} />
      <Tab.Screen name="Patients" component={PatientsScreen} />
      <Tab.Screen name="Schedule" component={ScheduleDummy} />
      <Tab.Screen name="Records" component={RecordsDummy} />
      <Tab.Screen name="Profile" component={ProfileDummy} />
    </Tab.Navigator>
  );
}
