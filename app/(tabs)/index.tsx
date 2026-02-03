import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
type Book = {
    id: string,
    name: string,
    price: string
}

export default function Home() {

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

    async function removeBook(id: string) {
        const newBook = allBook.filter((_, i) => _.id != id)
        await AsyncStorage.setItem("book", JSON.stringify(newBook))
    }

    return (
        <View style={myStyle.container} >

            <FlatList
                style={{ width: "100%", padding: 20 }}
                data={allBook}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={myStyle.container1} >
                        <View style={myStyle.container2} >
                            <View style={{flexDirection: "row"}} >
                                <Text style={{fontWeight: 600}} >Password : </Text>
                                <Text>{item.id}</Text>
                            </View>
                            <View style={{flexDirection: "row"}} >
                                <Text style={{fontWeight: 600}} >Name  : </Text>
                                <Text>{item.name}</Text>
                            </View>
                            <View style={{flexDirection: "row"}} >
                                <Text style={{fontWeight: 600}} >Price : </Text>
                                <Text>{item.price}</Text>
                            </View>
                        </View>


                        <TouchableOpacity style={myStyle.button} onPress={() => removeBook(item.id)}>
                            <Text style={{ color: "red" }}>Delete</Text>
                        </TouchableOpacity>
                    </View>
                )}
            />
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
        width: "100%",
        backgroundColor: "white",
        height: 200,
        marginTop: 15,
        alignItems: "center",
        borderRadius: 10,
        padding: 20
    },
    container2: {
        width: "100%",
        backgroundColor: "#E6F0FF",
        marginTop: 5,
        alignItems: "center",
        borderRadius: 10,
        padding: 20
    },
    button: {
        backgroundColor: "#F2F2F2",
        padding: 8,
        marginTop: 15,
        borderRadius: 5,
        width: 70,
        alignItems: "center"
    }
})