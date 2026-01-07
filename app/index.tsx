import { View, Text, Button } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'

export default function App() {
 

    const router = useRouter()
 
 
    return (
    <View>
      <Text></Text>
      <Button title='หน้าคำนวณพื้นที่สี่เหลี่ยมจัสตุรัส' onPress={()=> router.navigate("/Cal")}/>
    </View>
  )
}