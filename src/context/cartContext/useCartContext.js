import { useContext } from "react";
import { CartContext } from "./cart.context";

export const useCartContext = () => {
    return useContext(CartContext)
}   