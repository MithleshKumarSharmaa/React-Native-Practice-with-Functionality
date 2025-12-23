import { StyleSheet, Text, View, TextInput, Pressable, FlatList } from 'react-native'
import React, { useState } from 'react'

const CreateScreen = ({ data, setdata }) => {

  const [itemName, setitemName] = useState('')
  const [stockAmt, setstockAmt] = useState('')
  const [isEdit, setisEdit] = useState(false)
  const [editItemId, seteditItemId] = useState(null)

  const AddItemHandler = () => {

    const newItem = {
      id: Date.now(),
      name: itemName,
      stock: stockAmt,

    }

    setdata([...data, newItem]);
    setitemName('')
    setstockAmt('')
    setisEdit(false)
  }

  const editItemHandler = (item) => {
    setisEdit(true);
    setitemName(item.name);
    seteditItemId(item.id);


  }

  const deleteItemHandler = (id) => {
    setdata(data.filter((item) => item.id !== id))

  }

  const updateItemHandler = (id) => {
    setdata(data.map((item) => item.id === editItemId ? { ...item, name: itemName, stock: stockAmt } : item))

  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder='Enter an item name...'
        placeholderTextColor="#999"
        style={styles.input}
        value={itemName}
        onChangeText={(item) => setitemName(item)}
      />
      <TextInput
        placeholder='Enter stock amount...'
        placeholderTextColor="#999"
        style={styles.input}
        value={stockAmt}
        onChangeText={(item) => setstockAmt(item)}
      />
      <Pressable style={styles.addButton} onPress={() => isEdit ? updateItemHandler() : AddItemHandler()}>
        <Text style={styles.btnText}>{isEdit ? 'EDIT ITEM IN STOCK' : 'ADD ITEM IN STOCK'}</Text>
      </Pressable>

      <View style={{ marginTop: 10 }}>
        <Text style={styles.headingText}>All Items in the stock</Text>
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={[styles.itemContainer, { backgroundColor: item.stock < 20 ? "#FFCCCC" : "#D7F6BFFF" }]}>
              <Text style={styles.itemText}>{item.name}</Text>
              <View style={{ flexDirection: "row", gap: 18 }}>
                <Text style={styles.itemText}>{item.stock}</Text>

                <Pressable onPress={() => editItemHandler(item)}>
                  <Text style={styles.itemText}>Edit</Text>
                </Pressable>
                <Pressable onPress={() => deleteItemHandler(item.id)}>
                  <Text style={styles.itemText}>Delete</Text>
                </Pressable>

              </View>
            </View>
          )}
          contentContainerStyle={{ gap: 10 }}
        />
      </View>
    </View>
  )
}

export default CreateScreen

const styles = StyleSheet.create({
  container: {
    paddingVertical: "4%",
    gap: 10,
  },
  input: {
    borderWidth: 1.5,
    borderColor: "#D7F6BFFF",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7

  },
  addButton: {
    backgroundColor: "#CABFEEFF",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7,
    justifyContent: "center",
    alignItems: "center",
  },
  btnText: {
    color: "white",
    fontWeight: "500",
    fontSize: 15
  },
  headingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  headingText: {
    fontSize: 16,
    fontWeight: "500",
    marginVertical: 15,
  },
  itemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7,

  },
  itemText: {
    fontSize: 15,
    fontWeight: "400"
  }
})