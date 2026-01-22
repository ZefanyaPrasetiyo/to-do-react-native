"use client";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Button, Text, TextInput } from "react-native";
import { useState, useEffect } from "react";

// import { SafeAreaView } from "react-native-safe-area-context";
// import { useEffect, useState } from "react";
// import { Button, Text, TextInput } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";

// export default function LocalStorage() {
//   const [name, setName] = useState("");
//   const [kelas, setKelas] = useState("");
//   const [jurusan, setJurusan] = useState("");

//   async function saveData() {
//     await AsyncStorage.setItem("name", name);
//     await AsyncStorage.setItem("kelas", kelas);
//     await AsyncStorage.setItem("jurusan", jurusan);
//   }

//   async function deleteData() {
//     await AsyncStorage.removeItem("name");
//     await AsyncStorage.removeItem("kelas");
//     await AsyncStorage.removeItem("jurusan");
//   }

//   async function getData() {
//     const storedName = await AsyncStorage.getItem("name");
//     if (storedName) {
//       setName(storedName);
//     }
//     const storedKelas = await AsyncStorage.getItem("kelas");
//     if (storedKelas) {
//       setKelas(storedKelas);
//     }
//     const storedJurusan = await AsyncStorage.getItem("jurusan");
//     if (storedJurusan) {
//       setJurusan(storedJurusan);
//     }
//   }

//   useEffect(() => {
//     getData();
//   }, []);

//   return (
//   <SafeAreaView>
//     <Text>Nama : {name}</Text>
//     <TextInput placeholder="Masukkan Nama" onChangeText={setName} />

//     <Text>Kelas : {kelas}</Text>
//     <TextInput placeholder="Masukkan Kelas" onChangeText={setKelas} />

//     <Text>Jurusan : {jurusan}</Text>
//     <TextInput placeholder="Masukkan Jurusan" onChangeText={setJurusan} />

//     <Button title="Simpan Data" onPress={saveData}></Button>
//     <Button title="Hapus Data" onPress={deleteData}></Button>
//     <Button title="Ambil Data" onPress={getData}></Button>
//   </SafeAreaView>
//   );
// }

export default function BelajarAsyncStorage() {
  const [name, setName] = useState("");
  const [kelas, setKelas] = useState("");
  const [jurusan, setJurusan] = useState("");

  const saveData = async () => {
    try {
      await AsyncStorage.setItem("nama", name);
      await AsyncStorage.setItem("kelas", kelas);
      await AsyncStorage.setItem("jurusan", jurusan);
      alert("data berhasil disimpan");
    } catch (error) {
      console.log(error);
    }
  };

  const removeData = async () => {
    try {
      await AsyncStorage.removeItem("nama");
      await AsyncStorage.removeItem("kelas");
      await AsyncStorage.removeItem("jurusan");

      setName("");
      setKelas("");
      setJurusan("");
      alert("data berhasil dihapus")
    } catch (error) {
      console.log(error);
    }
  };

  
  const getData = async () => {
    try {
        
        const storedNama = await AsyncStorage.getItem("nama");
        if (storedNama) {
          setName(storedNama);
        }
        const storedKelas = await AsyncStorage.getItem("kelas");
        if (storedKelas) {
          setKelas(storedKelas);
        }
        const storedJurusan = await AsyncStorage.getItem("jurusan");
        if (storedJurusan) {
          setJurusan(storedJurusan);
        }
        console.log("Data berhasil diambil");
    } catch (error) {
        console.log(error)
    }
    
};
useEffect(() => {
  getData();
},[])

  return (
    <SafeAreaView>
      <View style={{ alignItems: "center", justifyContent: "center" }}>
        <View>
          <Text> NAMA : {name}</Text>
          <TextInput
            placeholder="nama"
            onChangeText={setName}
            style={{ borderColor: "#328ba8" }}
          ></TextInput>
          <Text> KELAS : {kelas}</Text>
          <TextInput placeholder="kelas" onChangeText={setKelas}></TextInput>
          <Text> JURUSAN: {jurusan}</Text>
          <TextInput
            placeholder="jurusan"
            onChangeText={setJurusan}
          ></TextInput>
          <Button title="simpan data" onPress={saveData}></Button>
          <Button title="hapus data" onPress={removeData}></Button>
          <Button title="ambil data" onPress={getData}></Button>
        </View>
      </View>
    </SafeAreaView>
  );
}
