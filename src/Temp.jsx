// import { StyleSheet, Text, View } from 'react-native'
// // import React from 'react'
// import Home from './src/screens/Home'
// import Profile from './src/screens/Profile';
// import Search from './src/screens/Search';
// import { createNativeStackNavigator } from '@react-navigation/native-stack'
// import { NavigationContainer } from '@react-navigation/native';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import AntDesignIcon from 'react-native-vector-icons/AntDesign';
// import OcticonsIcon from 'react-native-vector-icons/Feather';
// import FeatherIcon from 'react-native-vector-icons/Feather';


// const Stack = createNativeStackNavigator();
// const Tab = createBottomTabNavigator();

// const StackNavigator = () => {
//   return (
//     <Stack.Navigator initialRouteName='Home'
//       screenOptions={{
//         headerStyle: {
//           backgroundColor: "yellow"
//         }
//       }}>
//       <Stack.Screen name={"Profile"} component={Profile} />
//       <Stack.Screen name={"Search"} component={Search} />
//       <Stack.Screen name={"Home"} component={Home} options={{ title: "Home Screen", headerTitleStyle: { color: "white" }, headerStyle: { backgroundColor: "teal" } }} />
//     </Stack.Navigator>
//   )
// }

// function TabNavigator() {
//   return (
//     <Tab.Navigator initialRouteName='Home'
//       screenOptions={{
//         tabBarActiveTintColor: "red",
//         tabBarInactiveTintColor: "black",
//         tabBarLabelStyle: {
//           fontSize: 12
//         },
//         tabBarStyle: {
//           height: 60
//         }
//       }}>
//       <Tab.Screen name="Home" component={Home}
//         options={{
//           // tabBarActiveTintColor: "purple",
//           tabBarIcon: ({ size, color }) => (
//             <AntDesignIcon name="home" size={20} color={color} />
//           )
//         }}
//       />
//       <Tab.Screen name="Profile" component={Profile}
//         options={{

//           tabBarIcon: ({ size, color }) => (
//             <FeatherIcon name="user" size={20} color={color} />
//           )
//         }} />
//       <Tab.Screen name="Search" component={Search}
//         options={{

//           tabBarIcon: ({ size, color }) => (
//             <OcticonsIcon name="search" size={20} color={color} />
//           )
//         }} />
//     </Tab.Navigator>
//   )
// }

// const App = () => {
//   return (
//     // <View style={styles.container}>
//     //   <Home />
//     // </View>
//     <NavigationContainer>
//       <TabNavigator />
//       {/* <StackNavigator /> // Stack Navigation */}
//     </NavigationContainer>
//   )
// }

// export default App

// const styles = StyleSheet.create({
//   container: {
//     marginBottom: 20,
//     marginTop: 45,
//     backgroundColor: "white",
//     flex: 1,

//     justifyContent: "center",
//     alignItems: "center"
//   }
// })

// // <Stack.Screen name={"Profile"} component={Profile} options={{ headerShown: false,  }} />