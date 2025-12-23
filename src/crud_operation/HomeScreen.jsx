import { StyleSheet, Text, View, Pressable } from 'react-native'
import AllItems from './AllItems'
import LowStockScreen from './LowStockScreen'
import CreateScreen from './CreateScreen'

import React, { useState } from 'react'



const HomeScreen = () => {

    const [view, setview] = useState(0)
    const [data, setdata] = useState([
        { id: 1, name: "Wheat", stock: 5, unit: "kg" },
        { id: 2, name: "Rice", stock: 10, unit: "kg" },
        { id: 3, name: "Corn", stock: 15, unit: "kg" },
        { id: 4, name: "Oil", stock: 50, unit: "kg" },
        { id: 5, name: "Dal", stock: 35, unit: "kg" },
        { id: 6, name: "Aata", stock: 25, unit: "kg" },
    ])

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Dashboard</Text>
            <View style={styles.buttonContainer}>
                <Pressable style={[styles.button, view === 0 ? { backgroundColor: "#72C37AFF" } : null]} onPress={() => setview(0)}>
                    <Text style={[styles.btnText, view === 0 ? { color: "white" } : null]}>All Items</Text>
                </Pressable>
                <Pressable style={[styles.button, view === 1 ? { backgroundColor: "#72C37AFF" } : null]} onPress={() => setview(1)}>
                    <Text style={[styles.btnText, view === 1 ? { color: "white" } : null]}>Low Stock</Text>
                </Pressable>
                <Pressable style={[styles.button, view === 2 ? { backgroundColor: "#72C37AFF" } : null]} onPress={() => setview(2)}>
                    <Text style={[styles.btnText, view === 2 ? { color: "white" } : null]}>Create</Text>
                </Pressable>
            </View>
            {view === 0 && <AllItems data={data} />}
            {view === 1 && <AllItems data={data.filter((item) => item.stock < 20)} />}
            {view === 2 && <CreateScreen data={data} setdata={setdata} />}
        </View>
    )
}

export default HomeScreen

const styles = StyleSheet.create({
    container: {
        height: "100%",
        width: "100%",
        backgroundColor: "#ffffff",
        padding: "4%"
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#333"

    },
    buttonContainer: {
        flexDirection: "row",
        gap: 10,
        marginVertical: 10,

    },
    button: {
        paddingVertical: 5,
        paddingHorizontal: 10,
        borderRadius: 50,
        borderWidth: 1,
        borderColor: "#72C37AFF"

    },
    btnText: {
        color: "#72C37AFF",
        fontWeight: "400",
        fontSize: 12,
    },
})