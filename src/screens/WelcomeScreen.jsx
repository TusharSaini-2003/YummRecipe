import { StyleSheet,Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { Image } from "react-native";

const WelcomeScreen=({navigation})=>{
    return (
        <View style={{flex:1,  alignItems:"center", backgroundColor:'skyblue' }}>
            <Image  style={{width:500,height:500, marginTop:50}} source={require("../../assets/images/cook.png")} />
<Text style={{color:"#1a0af0ff", marginTop:50, fontSize:30, fontWeight:"bold"}}>20K+ Premium Recipes</Text>
<Text style={{fontSize:52, fontWeight:"bold", color:"#030303ff", marginTop:74, marginBottom:20}}>Cook like a chef</Text>

<TouchableOpacity
onPress={()=> navigation.navigate("RecipeList")} //name in the stack.screen recipelist
style={{
    backgroundColor:"#f96163",
    borderRadius:18,
    paddingVertical:18,
    width:"80%",
    alignItems:"center",
    marginTop:10
}}
>
    <Text style={{fontSize:20, color:"#fff", fontWeight:"700"}}>Get Started</Text>
</TouchableOpacity>
        </View>

    );
};

export default WelcomeScreen;


const styles=StyleSheet.create({});