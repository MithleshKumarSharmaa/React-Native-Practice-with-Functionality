import { StyleSheet, Text, View } from 'react-native'
import HomeScreen from './src/crud_operation/HomeScreen'

const App = () => {
  return (
    <View style={styles.container}>
      <HomeScreen />
    </View>
  )
}

export default App

const styles = StyleSheet.create({
  container: {
    marginTop: 45,
    marginBottom: 20,
    // flex: 1,
    // backgroundColor: "white"
  }
})