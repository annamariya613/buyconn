import React,{useState,useEffect} from 'react';
import {View,Text,FlatList,StyleSheet} from 'react-native';
import { getProducts,Products } from '../api/product';
import {getView} from '../storage/Asyncstorage';
import MetricCard from '../components/MetricCard';


type ProductCount={
    product:Products,
    count:number,
}

const DashboardScreen:React.FC=()=>{
    const [totalViews,setTotalViews]=useState(0);
    const [uniqueCount,setUniqueCount]=useState(0);
    const [topViewedProducts, setTopViewedProducts]=useState<ProductCount[]>([]);
    


    useEffect(()=>{
        const loadMetrics=async()=>{
            const viewCounts=await getView();
            console.log("View counts:",viewCounts);
            const product=await getProducts();
            const totalViews=Object.values(viewCounts).reduce((sum,count)=>sum+count,0);
            const uniqueCount=Object.keys(viewCounts).length;

            setTotalViews(totalViews);
            setUniqueCount(uniqueCount);

            const ProductCounts:ProductCount[]=Object.entries(viewCounts)
            .map(([id,count])=>{
                const foundProduct=product.find((p)=>String(p.id)===id);
                return foundProduct? {product:foundProduct,count:Number(count)}:null;
            }).filter (Boolean) as ProductCount[];
            ProductCounts.sort((a,b)=>b.count-a.count);
            setTopViewedProducts(ProductCounts);
        };
        loadMetrics();
    },[]);
    return(
        <View style={styles.container}>
            
            <MetricCard label="Total product views" value={totalViews}/>
            <MetricCard label="Unique product viewed" value={uniqueCount}/>
            <Text style={styles.header}>Top Viewed Products</Text>

            <FlatList data={topViewedProducts}
            keyExtractor={(item)=>item.product.id.toString()}
            renderItem={({item})=>{
                return(
                <View style={styles.productRow}>
                    <Text style={styles.productName}>{item.product.name}</Text>
                    <Text style={styles.productCount}>{Number(item.count)} views</Text>
                </View>
            )}}
            ListEmptyComponent={<Text style={styles.data}>No product Viewed</Text>}
            />
        </View>
    )
}
const styles=StyleSheet.create({
    container:{
        flex:1,
        padding:16,
        paddingTop:10,
        backgroundColor:'#eee'
    },
    header:{
        fontSize:20,
        fontWeight:'bold',
        marginTop:20,
        marginBottom:15,

    },
    productRow:{
        flexDirection:'row',
        justifyContent:'space-between',
        paddingVertical:10,
        borderBottomWidth:1,
        borderBottomColor:'#fff',
        overflow:'visible',
    },
    productName:{
        fontSize:16,
        flexShrink:1,
        maxWidth:'75%',

    },
    productCount:{
        fontSize:14,
        fontWeight:'600',
        color:'#333',
        paddingHorizontal:8,
        paddingVertical:2,
        borderRadius:4,
   },
    data:{
        fontStyle:'italic',
        fontSize:16,
        color:'#fff',
        textAlign:'center',
        marginTop:20,

    }

})
export default DashboardScreen;