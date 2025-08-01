import {
  FlatList,
  FlatListComponent,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import { recipeList } from '../Constant';
import { useNavigation } from '@react-navigation/native';

const Card = () => {
    const navigation=useNavigation();
  return (
    <View style={{ marginHorizontal: 16, flex: 1 }}>
      <FlatList
        data={recipeList}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => navigation.navigate("RecipeDetail",{item:item})}
            style={{
              backgroundColor: '#fff',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.1,
              shadowRadius: 7,
              borderRadius: 26,
              marginVertical: 16,
              alignItems: 'center',
              paddingHorizontal: 8,
              paddingVertical: 26,
            }}
          >
            <Image
              source={item.image}
              style={{ width: 170, height: '170', resizeMode: 'center' }}
            />
            <Text style={{ fontSize: 17, fontWeight: '500' }}>{item.name}</Text>
            <View>
              <Text>{item.time}mins</Text>
              <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                <Text>{item.rating}</Text>
              </View>
            </View>
          </Pressable>
        )}
        numColumns={2}
        columnWrapperStyle={{
          justifyContent: 'space-between',
        }}
        // showsVerticalScrollIndicator={true}
      />
    </View>
  );
};

export default Card;

const styles = StyleSheet.create({});
