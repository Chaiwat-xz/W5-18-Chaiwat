import { View, TextInput, Text, TouchableOpacity, StyleSheet} from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage"
import { useAnimatedScrollHandler } from "react-native-reanimated";
type Book = {
    id : string,
    name : string,
    price : string
}

export default function Add(){

    const [bookName, setBookName] = useState("")
    const [bookPrice, setBookPrice] = useState("")
    const [allBook, setAllBook] = useState<Book[]>([])

    useEffect(() => {
        loadBook()
    }, [allBook])

    async function loadBook(){
        const data = await AsyncStorage.getItem("book")
        if(data !== null){
            setAllBook(JSON.parse(data))
        }
    }

    async function addBook(){
        const book = {
            id : Date.now().toString(),
            name : bookName,
            price : bookPrice
        }

        console.log(book)

        const newBook = [...allBook,book]
        await AsyncStorage.setItem("book", JSON.stringify(newBook))
        setAllBook(newBook)

        setBookName("")
        setBookPrice("")

    }
      

    return(
        <View>
            <Text>Book</Text>
            <TextInput 
                value={bookName}
                onChangeText={setBookName}
                style={myStyle.input} />
            <Text>Price</Text>
            <TextInput 
                value={bookPrice}
                onChangeText={setBookPrice}
                style={myStyle.input} />
            <TouchableOpacity style={{backgroundColor: "lightblue"}} onPress={() => addBook()} >
                <Text>Done</Text>
            </TouchableOpacity>
        </View>
    )
}

const myStyle = StyleSheet.create({
    input : {
        width: "80%",
        borderWidth: 1
    }
})