export interface Products{
    id:number,
    name:string,
    price:number,
    image:{uri:string},
}
export const getProducts=async():Promise<Products[]>=>{
try{
    const url='https://api-shop.buyconn.com/api/v1/regions/00000000-0000-0000-0000-000000000001/products?regionId=00000000-0000-0000-0000-000000000001&limit=16&skip=0'
    const response=await fetch(url);
    const json=await response.json();
    // console.log('Api Response:',json);
    const productRaw=json.result;
    
    if (!Array.isArray(productRaw)){
        console.warn('Expected product list to be an array but got:', productRaw)
        return[];
    }

    
    const products: Products[] = productRaw.map((p: any) => {
    const mediaField = p.fields?.find((f: any) => f.name === '__media__');
    const priceField = p.fields?.find((f: any) => f.name.trim().toLowerCase() === 'price');
    const nameField = p.fields?.find((f: any) => f.name === 'productName' || f.name === 'name');
    
    if(!mediaField||!nameField){
        return undefined;
    }

    const rawImageString:string= mediaField?.value || '';
    const cleanedPath = rawImageString.split('-+-')[0]?.trim();
    const fileName=cleanedPath.split('/').pop();
    
    const imageUrl=fileName
      ? `https://api-shop.buyconn.com/api/v1/data/files/get/public/_open/image-Resize/${fileName}`
      : 'https://via.placeholder.com/150';
   
    

    // console.log('final image url:',imageUrl)

      return {
        id: p.id || p.globalProductId || Math.random().toString(),
        name: nameField?.value || 'Unnamed Product',
        price: parseFloat(priceField?.value || '0'),
        image: { uri: imageUrl || 'https://via.placeholder.com/150' },
      };
    }).filter(Boolean) as Products[];



    return products;
}catch(error){
    console.error('Error fetching products:',error)
    return[];
}
};