import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProductScreen from '../screens/ProductScreen';
import DashBoardScreen from '../screens/DashBoardScreen';
import { Products } from '../api/product';


export type RootStackParamList={
    Products:undefined,
    Dashboard:{product:Products},
}

const Stack=createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator(){
    return(
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name="Products" component={ProductScreen} options={{headerShown:false}}/>
                <Stack.Screen name="Dashboard" component={DashBoardScreen}/>
            </Stack.Navigator>
        </NavigationContainer>
    )
}