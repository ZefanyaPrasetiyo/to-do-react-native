import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, TextInput, Button } from "react-native";
import { useRouter } from "expo-router";

export default function LocalStorage() {

  const saveProfile = async()=> {
    const dataUser = {
        name,
        kelas,
        jurusan
    };

    await AsyncStorage.setItem("profile", JSON.stringify(dataUser))
    router.push("/profile")
  }

  const router = useRouter()
//   const loadProfile = async()=>{
//     const storedProfile = await AsyncStorage.getItem("profile")

//     if (storedProfile) {
//         const parsed = JSON.parse(storedProfile);
//         setName(parsed.name)
//         setKelas(parsed.kelas)
//         setJurusan(parsed.jurusan)
//     }
//   }

//   useEffect(()=>{
//     loadProfile()
//   },[])

//   const removeProfile = async () => {
//   await AsyncStorage.removeItem("profile");
//   setName("");
//   setKelas("");
//   setJurusan("");
// };

  const [name, setName] = useState("");
  const [kelas, setKelas] = useState("");
  const [jurusan, setJurusan] = useState("");

  return (
    <SafeAreaView>
      <View>
        <Text>Nama</Text>
        <TextInput placeholder="Nama" onChangeText={setName} />

        <Text>Kelas</Text>
        <TextInput placeholder="Kelas" onChangeText={setKelas} />

        <Text>Jurusan</Text>
        <TextInput placeholder="Jurusan" onChangeText={setJurusan} />
        <Button title="save" onPress={saveProfile}></Button>
      </View>
    </SafeAreaView>
  );
}
