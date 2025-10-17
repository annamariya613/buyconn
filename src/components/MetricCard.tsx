import React from 'react';
import {View,Text, StyleSheet} from  'react-native';

interface MetricCardProps{
    label:string,
    value:string | number,
}

const MetricCard:React.FC<MetricCardProps>=({label,value})=>{
    return(
        <View style={styles.card}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.value}>{value}</Text>
        </View>
    )
}
const styles=StyleSheet.create({
    card:{
        padding:10,
        backgroundColor:'#fff',
        borderRadius:8,
        alignItems:'center',
        marginVertical:4,
    },
    label:{
        fontSize:18,
        color:'black'

    },
    value:{
        fontSize:26,
        fontWeight:'bold',

    },
})
export default MetricCard;