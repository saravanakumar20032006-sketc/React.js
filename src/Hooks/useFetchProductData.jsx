import React, { useEffect, useState } from 'react'

const useFetchProductData = () => {

    const [productData, setProductData] = useState([]);

    const [isLoading, setIsloading ] = useState(false);

    const fetchProductData = async () => {
        setIsloading(true);
        const data = await fetch("https://dummyjson.com/products")
        const res = await data.json()
        // console.log(res.products);
        setProductData(res.products)      // => Re-render issue
         setIsloading(false)  ;
    }
    useEffect(() => {
        fetchProductData();
    }, [])

    return { productData, isLoading}                 // Multiple value Return
}

export default useFetchProductData;