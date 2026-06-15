import React, { useEffect, useState } from 'react'
import "./Shopping.css" ;

const Shopping = () => {

  const [apidata , setAPIdata]= useState(null)
  const [searchInput , setSearchInput] = useState("")

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(json => {
      console.log(json)
      setAPIdata(json)});
  }, []);
  

  return (
    <div>
      <h1>Shopping</h1>

      <div className='search-wrapper'>
        <input type="text" placeholder='Search' className='search-input' value={searchInput} onChange={(e) =>setSearchInput(e.target.value)}/>
      </div>



      <div className='product-wrapper'>
        {apidata?.filter((filtered_value) => {
          if(searchInput === ""){
            return filtered_value
            }
            else if(filtered_value?.title?.toLowerCase()?.includes(searchInput?.toLowerCase())){
              return filtered_value; 
              }
        })?.map((data ,index) =>{
          return (
            <div key={data?.id} className='image-card'>
              <div className='image-wrapper'>
                <img src={data?.image} alt={data?.title} />
              </div>
              <div >
              <h3 className='product-name'>{data?.title}</h3>
              <div className='cat-price-wrapper'>
                <p className='product-category'>Category : {data?.category}</p>
                <p className='product-price'>Price: ${data?.price}</p>
                <p></p>
                </div>
              </div>
            </div>
          )})}
      </div>



    </div>
  )
}

export default Shopping
