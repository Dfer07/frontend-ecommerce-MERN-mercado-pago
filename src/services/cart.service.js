import axios from 'axios'
axios.defaults.withCredentials = true

const API_URL = `${import.meta.env.VITE_BACKEND_URL}/cart`

/* Agregar un producto al carrito */
export const addToCartService = async ({ userId, productId, quantity = 1 }) => {
    try {
        const response = await axios.post(
            `${API_URL}/add`,
            { userId, productId, quantity },
            { headers: { 'Content-Type': 'application/json' } },
        )
        return response.data
    } catch (error) {
        throw new Error(
            error.response?.data?.message || 'Error al agregar al carrito',
        )
    }
}

/* Obtener el carrito de un usuario */
export const getCartService = async (userId) => {
    try {
        const response = await axios.get(`${API_URL}/get/${userId}`)
        return response.data
    } catch (error) {
        throw new Error(
            error.response?.data?.message || 'Error al obtener el carrito',
        )
    }
}

/* actualizar la cantidad de un producto en el carrito */
export const updateCartService = async ({ userId, productId, quantity }) => {
    try {
        const response = await axios.put(
            `${API_URL}/update/${userId}`,
            { productId, quantity },
            { headers: { 'Content-Type': 'application/json' } },
        )
        return response.data
    } catch (error) {
        throw new Error(
            error.response?.data?.message || 'Error al actualizar el carrito',
        )
    }
}

/* eliminar un producto del carrito  */
export const deleteCartService = async ({ userId, productId }) => {
    try {
        const response = await axios.delete(
            `${API_URL}/deleteProduct/${userId}`,
            { data: { productId } },
            { headers: { 'Content-Type': 'application/json' } },
        )
        return response.data
    } catch (error) {
        throw new Error(
            error.response?.data?.message || 'Error al eliminar un producto del carrito',
        )
    }
}

/* eliminar todos los productos del carrito */
export const deleteAllCartService = async (userId) => {
    try {
        const response = await axios.delete(`${API_URL}/deleteAll/${userId}`)
        return response.data
    } catch (error) {
        throw new Error(
            error.response?.data?.message || 'Error al eliminar todos los productos del carrito',
        )
    }
}

/* servicio para obtener el total del carrito */
export const getTotalCartService = async (userId) => {
    try {
        const response = await axios.get(`${API_URL}/total/${userId}`)
        return response.data
    } catch (error) {
        throw new Error(
            error.response?.data?.message || 'Error al obtener el total del carrito',
        )
    }
}
