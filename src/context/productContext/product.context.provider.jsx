import { useState, useEffect, useCallback } from "react";
import { ProductContext } from "./product.context.js";
import axios from "axios";
axios.defaults.withCredentials = true

const API_URL = `${import.meta.env.VITE_BACKEND_URL}/products`

export const ProductContextProvider = ({children}) => {
    const [products, setProducts] = useState([])
    const [productsLoading, setProductsLoading] = useState(true)
    const [product, setProduct] = useState({})
    const [productLoading, setProductLoading] = useState(true)
    const [error, setError] = useState(null)

    /* Funcion para obtener todos los productos */
    const getProducts = useCallback(async () => {
        try {
            const response = await axios.get(`${API_URL}`)
            setProducts(response.data)
        } catch (error) {
            setError(error.message || "Error al obtener los productos")
        }finally {
            setProductsLoading(false)
        }
    }, [])

    /* Funcion para obtener un producto por id */
    const getProductById = useCallback(async (id) => {
        setProductLoading(true)
        setProduct({})
        try {
            const response = await axios.get(`${API_URL}/${id}`)
            setProduct(response.data)
        } catch (error) {
            setError(error.message || "Error al obtener el producto")
        }finally {
            setProductLoading(false)
        }
    }, [])

    useEffect(() => {
        getProducts()
    }, [getProducts])
     
    const value = {
        products,
        setProducts,
        productsLoading,
        setProductsLoading,
        product,
        setProduct,
        productLoading,
        setProductLoading,
        error,
        setError,
        getProducts,
        getProductById
    }
    return (
        <ProductContext.Provider value={value}>
            {children}
        </ProductContext.Provider>
    )
}