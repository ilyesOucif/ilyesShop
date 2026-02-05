import React from 'react'
import Product from "./Product"
import {filter} from '../utils.js/Filtersort'
import {sort} from '../utils.js/Filtersort'
import { useSearchParams } from "react-router-dom";

const ProductP = () => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");
  const color = searchParams.get("color");
  const sortParam = searchParams.get("sort");
  
  const filters = {
    category: category === 'null' ? null : category,
    color: color === 'null' ? null : color, }

  const products =filter(filters);

const sortedProducts=sort(products,sortParam);

  console.log( 'from ',products);
  return (
    <section className='w-[74%] right-0  grid grid-cols-3'>
      {sortedProducts.map((product)=>(
      <Product key={product.id} product={product} />
      ))} 
    </section>
  )
}

export default ProductP