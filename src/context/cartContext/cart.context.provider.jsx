import { CartContext } from "./cart.context.js";
import { useState, useEffect } from "react";
import { useUserContext } from "../userContext/useUserContext.js";
import { getCartService, addToCartService, updateCartService, deleteCartService, deleteAllCartService, getTotalCartService } from "../services/cart.service.js";
import toast from "react-hot-toast";

export const CartContextProvider = ({ children }) => {
    const [cart, setCart] = useState([])
    const [total, setTotal] = useState(0)
    const [itemsQuantity, setItemsQuantity] = useState(0)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const {getUserId, isAuthenticated} = useUserContext()


    /* cargar el carrito desde local storage */
    const loadCartFromLocalStorage = () => {
        try {
            const storedCart = localStorage.getItem("cart")
            return storedCart ? JSON.parse(storedCart) : []
        } catch (error) {
            console.error("Error al cargar el carrito desde local storage: ", error)
            return []
        }
    }

    /* funcion para cargar el carrito en el local storage */
    const saveCartToLocalStorage = (cart) => {
        try {
            localStorage.setItem("cart", JSON.stringify(cart))
        } catch (error) {
            console.error("Error al guardar el carrito en local storage: ", error)
        }
    }

    /* funcion para cargar el carrito (backend o local storage) */
    const loadCart = async () => {
        if(isAuthenticated) {
            try {
                setLoading(true)
                const userId = getUserId()
                const response = await getCartService(userId)
                const carItems = response.cart?.products?.map((item) => ({
                    _id: item.productId._id,
                    name: item.productId.name,
                    price: item.productId.price,
                    imageUrl: item.productId.imageUrl,
                    description: item.productId.description,
                    stock: item.productId.stock,
                    quantity: item.quantity,
                })) || []
                setCart(carItems)
            } catch (error) {
                console.error("Error al cargar el carrito desde local storage: ", error)
            } finally {
                setLoading(false)
            }
        }else{
            const cartData = loadCartFromLocalStorage()
            setCart(cartData)
            setLoading(false)
        }
    }

    return (
        <CartContext.Provider value={{}}>
            {children}
        </CartContext.Provider>
    )
}
