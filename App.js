import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeMainScreen from './screens/HomeMainScreen';
import HomeDetailScreen from './screens/HomeDetailScreen';
import StudentListScreen from './screens/StudentListScreen';
import LoginScreen from './screens/LoginScreen';
import CountdownScreen from './screens/CountdownScreen';
import TodoScreen from './screens/TodoScreen';
import ImageGalleryScreen from './screens/ImageGalleryScreen';
import WeatherScreen from './screens/WeatherScreen';
import ArticlesScreen from './screens/ArticlesScreen';
import ProfileScreen from './screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const HomeStack = createNativeStackNavigator();
const NewsStack = createNativeStackNavigator();
const ProfileStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeStackNavigator() {
  return (
    <HomeStack.Navigator>
      <HomeStack.Screen
        name="HomeMain"
        component={HomeMainScreen}
        options={{ title: 'Home' }}
      />
      <HomeStack.Screen
        name="HomeDetail"
        component={HomeDetailScreen}
        options={{ title: 'Chi tiết' }}
      />
      <HomeStack.Screen
        name="StudentList"
        component={StudentListScreen}
        options={{ title: 'Bài 1 - Sinh viên' }}
      />
      <HomeStack.Screen
        name="Login"
        component={LoginScreen}
        options={{ title: 'Bài 2 - Đăng nhập' }}
      />
      <HomeStack.Screen
        name="Countdown"
        component={CountdownScreen}
        options={{ title: 'Bài 3 - Đếm ngược' }}
      />
      <HomeStack.Screen
        name="Todo"
        component={TodoScreen}
        options={{ title: 'Bài 4 - To-Do' }}
      />
      <HomeStack.Screen
        name="Images"
        component={ImageGalleryScreen}
        options={{ title: 'Bài 5 - Ảnh' }}
      />
      <HomeStack.Screen
        name="Weather"
        component={WeatherScreen}
        options={{ title: 'Bài 6 - Thời tiết' }}
      />
    </HomeStack.Navigator>
  );
}

function NewsStackNavigator() {
  return (
    <NewsStack.Navigator>
      <NewsStack.Screen
        name="Articles"
        component={ArticlesScreen}
        options={{ title: 'News' }}
      />
    </NewsStack.Navigator>
  );
}

function ProfileStackNavigator() {
  return (
    <ProfileStack.Navigator>
      <ProfileStack.Screen
        name="ProfileMain"
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
    </ProfileStack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{ headerShown: false, title: 'Home' }}
      />
      <Tab.Screen
        name="NewsTab"
        component={NewsStackNavigator}
        options={{ headerShown: false, title: 'News' }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileStackNavigator}
        options={{ headerShown: false, title: 'Profile' }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}


