import React from 'react'
import { useEffect,useState } from 'react'
import { getData } from '../services/api/productServices'

const Products = () => {

const [Product,setProduct] = useState([])
const [Loading, setLoading] = useState(true)

useEffect(() => {
   fetchProducts()
},[])


 async function fetchProducts() {
    try {
        setLoading(true)
        let result  = await getData()
        setProduct(result)
    } catch (error) {
        throw new Error(error.message || "try after sometime")
    } finally {
        setLoading(false)
    }
}


  return (
 <>
  {Loading && <h1> Loading....</h1>}
  {!Loading && Product.map((item,index) => (
    <ul>
        <li key={index} > {item.title} </li>
    </ul>
  ))}
 
 </>
  )
}

export default Products