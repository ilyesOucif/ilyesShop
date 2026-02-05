import products from "../data/Products";

export function filter (filters){
    let filteredProducts = products;
    console.log(filters,filteredProducts);
    if(filters.color!==null){
        filteredProducts=filteredProducts.filter((p,index)=>(p.color==filters.color))
    }


    if(filters.category !==null){
        filteredProducts=filteredProducts.filter((p,index)=>(p.category==filters.category))
    }
    console.log('after filter',filteredProducts);
return filteredProducts;    
}

export function sort (filteredProducts,sort){

    let sortedProducts=filteredProducts;
    if (sort==="priceUp"){
        sortedProducts.sort((a,b)=>a.price-b.price);
    }
    if (sort==="priceDown"){
        sortedProducts.sort((a,b)=>b.price-a.price);
    }
    if (sort==="score"){
        sortedProducts.sort((a,b)=>b.score-a.score);
    }
    if (sort==="none"){
return filteredProducts;   }

return sortedProducts;
}

