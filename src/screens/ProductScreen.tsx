import React,{useState, useEffect, JSX} from 'react';
import {View,Text,FlatList,StyleSheet} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import {getProducts,Products} from '../api/product';
import {eventBus} from '../context/EventBusContext';
import {saveView} from '../storage/Asyncstorage';
import ProductCard  from '../components/ProductCard';


type  Props=NativeStackScreenProps<RootStackParamList,"Products">;

export default function ProductScreen({navigation}:Props):JSX.Element{
    const [products,setProducts]=useState<Products[]>([]);
    useEffect(()=>{
        getProducts().then(setProducts);
    },[]);
    const handler=(event:{id:number,name:string})=>{
     console.log('product_viewed event recieved:',event)
    };
    useEffect(()=>{
        eventBus.on('product_viewed',handler);
        return()=>{
            eventBus.off('product_viewed',handler);
        };
    },[]);
    
    const handleProductView=async(product:Products)=>{
        eventBus.emit("product_viewed",{id:product.id,name:product.name});
        await saveView(product.id);
        navigation.navigate("Dashboard",{product});

    }


return(
    <View style={{flex:1}}>
        <View style={styles.header}>
            <Text style={styles.headerTitle}> ✨ PRODUCT PARADISE</Text>
        </View>
    
    <FlatList data={products}
    keyExtractor={(item)=>item.id?.toString()??Math.random().toString()}
    numColumns={2}
    renderItem={({item})=>(
        <ProductCard product={item} onPress={()=>handleProductView(item)} />
        )}
        contentContainerStyle={{padding:10}}
        columnWrapperStyle={{justifyContent:'space-between'}}
    />
    </View>
)
}
const styles=StyleSheet.create({
    header:{
        paddingVertical:16,
        paddingHorizontal:16,
        backgroundColor:'#E5F4FF',
        justifyContent:'center',
        alignItems:'center',
        borderBottomWidth:1,
        borderBottomColor:'#edfd'
    },
    headerTitle:{
        fontSize:24,
        fontWeight:'bold',
        color:'#003366',
     
    }
})