import React from 'react';
import {View,Text,Image,TouchableOpacity,StyleSheet,Dimensions} from 'react-native';
import { Products } from '../api/product';


interface ProductCardProps{
    product:Products,
    onPress:()=>void,
}

const ProductCard:React.FC<ProductCardProps>=({product,onPress})=>{
    return(
        <TouchableOpacity onPress={onPress}>
        <View style={styles.card}>
            <Image source={{uri:product.image.uri}} style={styles.image}/>
            <View style={styles.textContainer}>
            <Text style={styles.name} numberOfLines={4}>{product.name}</Text>
            <Text style={{color:'black'}}>Starting Price:<Text style={styles.price}>₹{product.price}</Text></Text>
            </View>
        </View>
        </TouchableOpacity>
    )
}
const screenWidth=Dimensions.get('window').width;
const itemSpacing=10
const itemWidth=(screenWidth-itemSpacing*3)/2;
const styles=StyleSheet.create({
    card:{
        padding:12,
        width:itemWidth,
        borderWidth:1,
        borderRadius:8,
        height:350,
        borderColor:'#eee',
        alignItems:'center',
        backgroundColor:'#fff',
        marginBottom:itemSpacing,
        },
    image:{
        width:'100%',
        height:150,
        marginBottom:12,
    },
    textContainer:{
         flex:1,
        padding:12,
        justifyContent:'space-between',
        marginTop:18,
    },
    name:{
        fontSize:14,
        fontWeight:'600',
        marginBottom:4,

    },
    price:{
        fontSize:14,
        color:'green',
    }
})
export default ProductCard;