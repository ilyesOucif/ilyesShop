import React from 'react'

const Product = ({product}) => {
  if (!product) return null

  return (
    <div className='flex mb-12 flex-col items-center'>
      <img className='max-w-[90%] rounded-lg' src={product.imglink} alt={product.PName} />

      <div className='flex w-full justify-around mt-2'>
        <h2 className='font-bold  uppercase '>{product.PName}</h2>
        <span className='text-primary text-[1.2rem] font-semibold '>{product.price} DA</span>
      </div>
        <div className='w-[90%] text-[1.2rem] font-semibold text-white text-center  bg-primary py-1 px-2 mb-2 mt-2 rounded-lg'>add to cart</div>
    </div>
  )
}

export default Product

 