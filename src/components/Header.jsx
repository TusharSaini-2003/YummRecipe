import { StyleSheet, Text, View,SafeAreaView } from 'react-native'
import React from 'react'
  import Icon from 'react-native-vector-icons/FontAwesome';
// import { SafeAreaView } from 'react-native-safe-area-context';

const Header = ({headerText, headerIcon}) => {
  return (
    <SafeAreaView style={{flexDirection:"row", marginHorizontal:16, marginTop:46}} >
      <Text style={{flex:1, fontSize:25, fontWeight:700}} >{headerText}</Text>
      <Icon name={headerIcon} size={24} color="#f96163" ></Icon>
    </SafeAreaView>
  )
}

export default Header

const styles = StyleSheet.create({})
