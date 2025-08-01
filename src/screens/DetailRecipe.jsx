import {
  StyleSheet,
  Text,
  View,
  Image,
  SafeAreaView,
  Pressable,
  Touchable,
  
} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/FontAwesome';

const DetailRecipe = ({ navigation, route }) => {
  const { item } = route.params;

  return (
    <View style={{ backgroundColor: item.color, height: '100%', flex: 1 }}>
      <SafeAreaView style={{ marginTop: 50, marginHorizontal: 20 }}>
        <Pressable
          // style={{flex:1}}
          onPress={() => navigation.goBack()}
        >
          <Icon name={'arrow-circle-left'} size={38} color="white" />
        </Pressable>
      </SafeAreaView>

      <View
        style={{
          backgroundColor: '#fff',
          flex: 1,
          marginTop: 140,
          borderTopLeftRadius: 56,
          borderTopRightRadius: 56,
          alignItems: 'center',
          paddingHorizontal:16
        }}
      >
        <View
          style={{
            // backgroundColor:"red",
            height: 300,
            width: 300,
            postion: 'absolute',
            top: -100,
          }}
        >
          <Image
            source={item.image}
            style={{ width: '100%', height: '100%', resizeMode: 'contain' }}
          />
        </View>

        <Text style={{ marginTop: 0, fontSize: 28, fontWeight: 'bold' }}>
          {item.name}
        </Text>

        

        <View style={{flexDirection:"row", gap:30}} >
          <View style={{backgroundColor:"rgba(135,206,235,0.8)", paddingHorizontal:26,paddingVertical:30, borderRadius:20, fontWeight:400, alignItems:"center"}} >
             <Text style={{fontSize:40}} >⏰</Text>
            <Text style={{fontSize:20}}>{item.time}mins</Text>
          </View>
          <View style={{backgroundColor:"rgba(149, 197, 59, 0.8)", paddingHorizontal:26,paddingVertical:30, borderRadius:20, fontWeight:400, alignItems:"center"}} >
             <Text style={{fontSize:40}} >👲</Text>
            <Text style={{fontSize:20}}>{item.difficulty}</Text>
          </View>
          <View style={{backgroundColor:"rgba(228, 105, 201, 0.8)", paddingHorizontal:26,paddingVertical:30, borderRadius:20, fontWeight:400, alignItems:"center"}} >
            <Text style={{fontSize:40}} >🔥</Text>
            <Text style={{fontSize:20}}>{item.calories}kal</Text>
          </View>

          
        </View>
        <View 
          style={{
            alignSelf:"flex-start",
            marginVertical:22
          }}>
          <Text style={{fontSize:22,fontWeight:"600",marginBottom:6}}>Ingredients:</Text>
{
  item.ingredients.map((ingredient)=>{
    return(
      <View style={{flexDirection:"row", alignItems:"center",marginVertical:4}} >
      <View styles={{backgroundColor:"red",
        height:10,
        width:10,
        borderRadius:5,
      }} >
        
      </View>
      <Text style={{fontSize:18,marginLeft:6}}>{ingredient}</Text>
      </View>
    )
  })
}

          </View>
      </View>
    </View>
  );
};

export default DetailRecipe;

const styles = StyleSheet.create({});
