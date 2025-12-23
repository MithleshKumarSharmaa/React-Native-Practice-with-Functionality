//------------------ Styles Few Read ---------------//s

// import { Text, View, Image, Alert, TouchableOpacity, Button, Pressable, SafeAreaView, StyleSheet } from 'react-native'

// const App = () => {


//   return (
//     <SafeAreaView style={styles.container}>

//       <Text style={styles.text}>Hello MIthlesh Babu</Text>

//       <Image
//         style={{ width: 200, height: 300 }}
//         source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJcc7pXjxvu7-JZgjgFIDL3BSnecV3MwGtNg&s" }}
//       />

//       {/* <Button title='Press Me kon' /> */}

//       {/* <TouchableOpacity
//         style={{ padding: 10, backgroundColor: "green" }}
//         onPress={() => Alert.alert("Pressed!!")}
//       >
//         <Text style={{ color: "white" }}>Button</Text>
//       </TouchableOpacity> */}

//       <Pressable
//         style={styles.button}
//         onPress={() => console.log("Pressed Pressable")}
//       >
//         <Text style={styles.btnTxt}>Pressing</Text>
//       </Pressable>
//     </SafeAreaView>
//   );


// }

// export default App;


// const styles = StyleSheet.create({
//   container: {
//     marginTop: 50,
//     flex: 1,
//     backgroundColor: "white",
//     padding: 20,
//     gap: 10,
//   },
//   text: {
//     color: "black",
//     fontSize: 20,
//     fontWeight: "bold"
//   },
//   button: {
//     padding: 10,
//     backgroundColor: "grey",
//     width: 120,
//     justifyContent: "center",
//     alignItems: "center",
//     borderRadius:50,
//     marginTop: 10,
//     borderWidth: 6,
//     borderColor: "teal"

//   },
//   btnTxt: {
//     color: "white",
//     fontWeight: "400",
//     fontSize: 18,
//   }
// });

// inline css h
// <Text style={{ color: "white", fontSize: 20, fontWeight: "500" }}>
//   Hello Mithlesh
// </Text>

// object css h
// const style = {
//   container: {
//     marginTop: 50,
//     flex: 1,
//     backgroundColor: "black"
//   }
// }


//-----------------------------Percentage and without percentage used css-----------------------

// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const App = () => {
//   return (
//     <View style={styles.contianer}>
//       {/* <View style={{ height: "50%", width: "50%", backgroundColor: "green" }}></View> */}
//       <View style={{ height: "50", width: "50", backgroundColor: "green" }}></View>
//       {/* <Text>App</Text> */}
//     </View>
//   )
// }

// export default App

// const styles = StyleSheet.create({
//   contianer: {
//     width: "100%",
//     height: "100%",
//     backgroundColor: "#dadada"
//   },
// })


// --------------------------------------------------------

// import { StyleSheet, View, ScrollView } from 'react-native'
// import React from 'react'

// const App = () => {
//   return (
//     <ScrollView
//       contentContainerStyle={{ gap: 10 }}
//       horizontal
//       style={styles.container}>
//       <View style={styles.box1} />
//       <View style={styles.box2} />
//       <View style={styles.box3} />
//       <View style={styles.box1} />
//       <View style={styles.box2} />
//       <View style={styles.box3} />
//       <View style={styles.box1} />
//       <View style={styles.box2} />
//       <View style={styles.box3} />
//       <View style={styles.box1} />
//       <View style={styles.box2} />
//       <View style={styles.box3} />
//       <View style={styles.box1} />
//       <View style={styles.box2} />
//       <View style={styles.box3} />
//       <View style={styles.box1} />
//       <View style={styles.box2} />
//       <View style={styles.box3} />
//       <View style={styles.box1} />
//       <View style={[styles.box3, { backgroundColor: "purple" }]} />
//       <View style={[styles.box3, { backgroundColor: "pink" }]} />
//       <View style={styles.box2} />
//     </ScrollView>
//   )
// }

// export default App

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     // flex: 1/2,
//     backgroundColor: "black",
//     flexDirection: "column", // main axis
//     // flexDirection:"row", // main axis
//     // justifyContent:"space-between"
//     justifyContent: "center",
//     alignItems: "center",
//     flexWrap: "wrap"
//   },
//   box1: {
//     // flex: 1,
//     height: 100,
//     width: 100,
//     backfaceVisibility: "green"
//   },
//   box2: {
//     // flex: 2,
//     height: 100,
//     width: 100,
//     backgroundColor: "yellow"
//   },
//   box3: {
//     // flex: 3,
//     height: 100,
//     width: 100,
//     backgroundColor: "red",
//   }
// })


// ========================= User Input =======================

//     import { StyleSheet, Text, View, TextInput, Button } from 'react-native'
// import React, { useState } from 'react'

// const App = () => {

//   const [text, setText] = useState('');
//   const [submittedText, setSubmittedText] = useState('');

//   const handleSubmit = () => {
//     setSubmittedText(text);
//     console.log("Pressed!!");
//     setText('');
//   }

//   console.log(text);
//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Hello Mithlesh Welcome to App</Text>
//       <TextInput placeholder='Enter a text here...'
//         placeholderTextColor="black"
//         style={styles.input}
//         value={text}
//         onChangeText={setText}
//         multiline
//         numberOfLines={1}
//       // onChangeText={(text) => setText(text)}
//       />
//       {/* <Text numberOfLines={1}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eaque officia quod, quae magnam molestiae in adipisci recusandae, sed cum laboriosam tempore excepturi? Esse consequuntur sequi iure eos, ipsum quam. Expedita!</Text> */}
//       <Button title='Sumbit'
//         onPress={handleSubmit}></Button>
//       {submittedText ? (<Text>Result: {submittedText} </Text>) : null}
//     </View>
//   )
// }

// export default App

// const styles = StyleSheet.create({
//   container: {
//     marginTop: 45,
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     padding: 20,
//     gap: 20,
//     backgroundColor: "white"
//   },
//   title: {
//     color: "black",
//     fontSize: 20,
//     fontWeight: "500"
//   },
//   input: {
//     width: "100%",
//     padding: 5,
//     paddingVertical: 10,
//     borderWidth: 1,
//     borderRadius: 5
//   }
// })