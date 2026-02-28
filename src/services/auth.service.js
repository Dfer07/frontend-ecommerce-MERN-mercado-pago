import axios from "axios"
axios.defaults.withCredentials = true

const API_URL = `${import.meta.env.VITE_BACKEND_URL}/auth`


export const getProfileService = async () => {
    try {
        const response = await axios.get(`${API_URL}/profile`)
        return response.data
    } catch {
        throw new Error("Error al obtener el perfil")
    }
}

export const loginService = async ({ data, reset, setRedirect, setUserInfo }) => {
    try {
        const response = await axios.post(`${API_URL}/login`, data, { headers: { 'Content-Type': 'application/json' } })
        if (response.status === 200) {
            setUserInfo(response.data.user)
            reset()
            setRedirect(true)
        }
        return { message: true }
    } catch (error) {
        console.log(error)
        return { message: false }
    }
}

export const registerService = async ({ data, reset, setRedirect, setUserInfo }) => {
    try {
        const response = await axios.post(`${API_URL}/register`, data, { headers: { 'Content-Type': 'application/json' } })
        console.log(response.data.user)
        if (response.status === 201) {
            setUserInfo(response.data.user)
            reset()
            setRedirect(true)
        }
        return { message: true }
    } catch (error) {
        console.log(error)
        return { message: false }
    }
}

export const logoutService = async () => {
    try {
        const response = await axios.post(`${API_URL}/logout`)
        return response.data.message
    } catch (error) {
        throw new Error(error.response?.data?.message || "Error al cerrar sesión")
    }

 }
