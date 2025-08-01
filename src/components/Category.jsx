import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Category = () => {
  return (
    <View >
      <ScrollView>
        <View style={{flexDirection:"row", justifyContent:'space-around', marginTop:10}}>
            <Text style={{fontSize:20, backgroundColor:"#f96163", padding:20, borderRadius:20}} >Breakfast</Text>
            <Text style={{fontSize:20, backgroundColor:"#f96163",padding:20,borderRadius:20}}  >Lunch</Text>
            <Text style={{fontSize:20, backgroundColor:"#f96163",padding:20,borderRadius:20}}  >Dinner</Text>
        </View>
      </ScrollView>
    </View>
  )
}

export default Category

const styles = StyleSheet.create({})