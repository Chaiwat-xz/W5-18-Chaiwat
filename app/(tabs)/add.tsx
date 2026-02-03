import { View, TextInput, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage"
import { useAnimatedScrollHandler } from "react-native-reanimated";
type Book = {
    id: string,
    name: string,
    price: string
}

export default function Add() {

    const [bookName, setBookName] = useState("")
    const [bookPrice, setBookPrice] = useState("")
    const [allBook, setAllBook] = useState<Book[]>([])

    useEffect(() => {
        loadBook()
    }, [allBook])

    async function loadBook() {
        const data = await AsyncStorage.getItem("book")
        if (data !== null) {
            setAllBook(JSON.parse(data))
        }
    }

    async function addBook() {
        const book = {
            id: Date.now().toString(),
            name: bookName,
            price: bookPrice
        }

        console.log(book)

        const newBook = [...allBook, book]
        await AsyncStorage.setItem("book", JSON.stringify(newBook))
        setAllBook(newBook)

        setBookName("")
        setBookPrice("")

    }


    return (
        <View style={myStyle.container}>
            <View style={myStyle.container1} >
                <Text style={myStyle.text} >Book</Text>
                <TextInput
                    value={bookName}
                    onChangeText={setBookName}
                    style={myStyle.input} />
                <Text style={myStyle.text} >Price</Text>
                <TextInput
                    value={bookPrice}
                    onChangeText={setBookPrice}
                    style={myStyle.input} />
                <TouchableOpacity style={myStyle.button} onPress={() => addBook()} >
                    <Text>Done</Text>
                </TouchableOpacity>

            </View>

        </View>
    )
}

const myStyle = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        backgroundColor: "#FFE6EA"
    },
    container1: {
        width: "85%",
        backgroundColor: "white",
        height: 250,
        marginTop: 50,
        alignItems: "center",
        borderRadius: 10,
        padding: 20
    },
    input: {
        textAlign: "center",
        alignItems: "center",
        borderWidth: 1,
        width: "70%",
        borderRadius: 5
    },
    text: {
        fontWeight: 600,
        margin: 10
    },
    button: {
        backgroundColor: "#B8D4FF",
        padding: 8,
        marginTop: 10,
        borderRadius: 5,
        width: 70,
        alignItems: "center"
    }
})