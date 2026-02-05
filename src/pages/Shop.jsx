import React from 'react'
import ProductP from '../components/ProductP'
import FilterSection from '../components/FilterSection'

const Shop = () => {
  return (
    <section className='py-16 relative px-0'>
      <div className='container  justify-between flex'>

      <FilterSection/>
      <ProductP/>
      </div>
    </section>
  )
}

export default Shop