import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, TextInput, Button } from "react-native";

export default function profile() {

    const [profile, setProfile] = useState({
        name: "",
        kelas: "",
        jurusan: "",
    })

    const loadProfile = async()=>{
    const storedProfile = await AsyncStorage.getItem("profile")
  

    if (storedProfile) {
        const parsed = JSON.parse(storedProfile);
        setProfile(parsed)
    }
  }

  useEffect(()=>{
    loadProfile()
  },[])

  const removeProfile = async () => {
    await AsyncStorage.removeItem("profile");
    setProfile({
      name: "",
      kelas: "",
      jurusan: "",
    });
  };

  return (
    <SafeAreaView>
      <View>
        <Text>Nama: {profile.name}</Text>
        <Text>Kelas: {profile.kelas}</Text>
        <Text>Jurusan: {profile.jurusan}</Text>
        <Button title="log out" onPress={removeProfile}></Button>
      </View>
    </SafeAreaView>
  );
}
