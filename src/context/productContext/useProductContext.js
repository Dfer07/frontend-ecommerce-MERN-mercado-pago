import { useContext } from "react"
import { ProductContext } from "./product.context.js"

export const useProductContext = () => {
    return useContext(ProductContext)
}