import { StyleSheet, Text, View, useColorScheme } from 'react-native'
import React from 'react'

const App = () => {
  const theme = useColorScheme();
  const isDarkMode = theme == "dark";
  const backgroundColor = isDarkMode ? "black" : "white";
  const textColor = isDarkMode ? "white" : "black";
  console.log(theme, "theme");
  return (
    <View style={[styles.container, { backgroundColor: backgroundColor }]}>
      <Text style={[styles.text, { color: textColor }]}>{theme} App</Text>
    </View>
  )
}

export default App

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    // backgroundColor: "black"

  },
  text: {
    fontSize: 20,
    // color: "white",
    fontWeight: "bold"
  }
});