import React from 'react'
import cn from '../utils/cn'
import { useSearchParams } from "react-router-dom";


const FilterSection = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get('category');
  const color = searchParams.get('color');
  const sort = searchParams.get('sort');

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams.toString());
    if (value === null || value === undefined || value === '') next.delete(key);
    else next.set(key, value);
    setSearchParams(next);
  }

  return (
    <section className='w-[24%] sticky top-20 h-fit p-6'>

      <div className='bg-white w-fit  py-1 px-2 rounded-lg border-1 mb-10 border-gray-200'>
      <label className='bg-white ' htmlFor="sort">Sort by</label>
    <select
      onChange={(e) => updateParam('sort', e.target.value)}
      value={sort ?? 'none'}
      className=" cursor-pointer outline-none" id="sort" name="sort">
  <option value="none"> : none</option>
  <option value="score"> : Most Popular</option>
  <option value="priceUp"> : Price Low → High</option>
  <option value="priceDown"> : Price High → Low</option>
</select>
      </div>

      {/* updating the categories  */}
       <span className='block grayTExt mb-4 uppercase'>Categories :</span>
      <div className='flex'>
        <button
          onClick={() => updateParam('category','men')}
          className={cn('rounded-[.2rem] font-semibold cursor-pointer text-black p-2 border-1 mr-6 border-gray-200 transition-all', category === 'men' && 'text-primary border-primary')}
          type="button"
          data-category="men"
        >
          Men
        </button>

        <button
          onClick={() => updateParam('category','women')}
          className={cn('rounded-[.2rem]  cursor-pointer font-semibold text-black p-2 border-1 transition-all border-gray-200', category === 'women' && 'text-primary border-primary')}
          type="button"
          data-category="women"
        >
          Women
        </button>

        <button
          onClick={() => updateParam('category', null)}
          className={cn('rounded-[.2rem] ml-5 cursor-pointer font-semibold text-black p-2 border-1 transition-all border-gray-200', !category && 'text-primary border-primary')}
          type="button"
          data-category="all"
        >
          All
        </button>
      </div>
      {/* updating the categories  */}
      {/* updating the COLOR  */}
             <span className='block grayTExt mt-8 uppercase'>color :</span>
             <div className='flex mt-4 w-full'>
<div onClick={() => updateParam('color',"black")} className={cn('ml-10 cursor-pointer mr-3 w-7 h-7 rounded-full border-1 border-gray-200 bg-black',color === 'black' && 'p-3 border-green-300 border-3')}></div>
<div onClick={() => updateParam('color',"gray")} className={cn('w-7 h-7 cursor-pointer rounded-full border-1 border-gray-200 bg-gray-400',color === 'gray' && 'p-3 border-green-300 border-3')}></div>
             </div>

      {/* updating the COLOR  */}
      <div onClick={()=> setSearchParams({})} className='hover:text-primary duration-250 transition-colors hover:bg-gray-200 cursor-pointer border-1 border-gray-200 text-center text-pretty uppercase font-semibold text-sm bg-primary-light px-2 py-2 rounded-md mt-16 text center'>clear all fitler </div>

    </section>
  )
}

export default FilterSection