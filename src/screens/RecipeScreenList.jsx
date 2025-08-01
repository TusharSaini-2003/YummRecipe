import { StyleSheet, Text, View, SafeAreaView } from 'react-native'
import React from 'react'

import  Header from '../components/Header'
import Search from '../components/Search'
import Category from '../components/Category'
import Card from '../components/Card'

const RecipeScreenList = () => {
  return (
   <SafeAreaView style={{flex:1}}>
    <Header headerText={"Hi,Tushar"} headerIcon={"bell-o"} />
    <Search placeholder={"search your favt. recipes"} icon="search"/>
    <View >
    <Text style={{fontSize:25, fontWeight:"bold",marginHorizontal:16 }}>Categories</Text>
    <Category/>
    </View>
    
    <View style={{flex:1}}>
      <Text style={{fontSize:25, fontWeight:"bold",marginHorizontal:16, marginTop:10 }} >Popular Recipes</Text>
      <Card/>
    </View>

    

   </SafeAreaView>
  )
}

export default RecipeScreenList;

const styles = StyleSheet.create({})