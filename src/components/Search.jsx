import {  Text, TextInput, View } from 'react-native'
import React from 'react'
 import Icon from 'react-native-vector-icons/FontAwesome';

const Search = ({icon,placeholder}) => {
  return (
  <View style={{
    backgroundColor:"#fff",
    flexDirection:"row",
    paddingVertical:8,
    borderRadius:8,
    paddingHorizontal:16,
    marginVertical:10,
    marginHorizontal:10,
    shadowColor:"#000",
    shadowOffset:{width:0, height:4},
    shadowOpacity:0.1,
    shadowRadius:7,
    }}>
      <Icon name={icon} size={20} paddingVertical={20} color="#f96163" ></Icon>
<TextInput style={{fontSize:20}}>{placeholder}</TextInput>
  </View>
      
  
);
};
export default Search;

