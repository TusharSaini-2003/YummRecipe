import { StyleSheet } from "react-native";
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import WelcomeScreen from "../screens/WelcomeScreen";
import { StackScreen } from "react-native-screens";
import RecipeScreenList from "../screens/RecipeScreenList";
import DetailRecipe from "../screens/DetailRecipe";

const Stack = createNativeStackNavigator();

const AppNavigator = ()=>{
    return(
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name = "welcome " component={WelcomeScreen} options={{ headerShown: false }}></Stack.Screen>
                        <Stack.Screen name = "RecipeList" component={RecipeScreenList} options={{ headerShown: false }}></Stack.Screen>
                          <Stack.Screen name = "RecipeDetail" component={DetailRecipe} options={{ headerShown: false }}></Stack.Screen>
            </Stack.Navigator>
        </NavigationContainer>
    );
}

export default AppNavigator;

const styles = StyleSheet.create({});