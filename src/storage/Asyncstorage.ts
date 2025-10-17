import  AsyncStorage  from  '@react-native-async-storage/async-storage';

const View_key='product_viewed';

export const saveView =async(productid:number):Promise<void> =>{
  try{
  const existing =await AsyncStorage.getItem(View_key)
  const viewCounts:Record<string,number>=existing? JSON.parse(existing):{};
  const key=String(productid)
  viewCounts[key]=(viewCounts[key] ||0)+1;
  await AsyncStorage.setItem(View_key,JSON.stringify(viewCounts))
  console.log('saved viewcounts:',viewCounts)
}catch(error){
  console.log('failed to save viewed products:',error)
}
}

export const getView=async():Promise<Record<string,number>>=>{
  try{
    const existing=await AsyncStorage.getItem(View_key)
    return existing? JSON.parse(existing):{};
  }catch(error){
   console.log('failed to get viewed products:',error)
    return {};
  }
}

