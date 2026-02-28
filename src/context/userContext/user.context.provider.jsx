import { useState, useEffect } from 'react'
import { UserContext } from './user.context'
import { getProfileService } from '../../services/auth.service'

export const UserContextProvider = ({ children }) => {
    const [userInfo, setUserInfo] = useState({})
    const [loading, setLoading] = useState(true)

    /* funcion para verificar si hay session del usuario */
    const checkSession = async () => {
        try {
            setLoading(true)
            const response = await getProfileService()
            setUserInfo(response)
        } catch (error) {
            console.log(error.message)
            setUserInfo({})
        } finally {
            setLoading(false)
        }
    }
    /* Obtiene el id del usuario autenticado */
    const getUserId = () => {
        return userInfo?._id || null
    }

    /* Verificar si el usuario esta autenticado */
    const isAuthenticated = () => {
        return !!userInfo?._id
    }

    useEffect(() => {
        checkSession()
    }, [])

    return (
        <UserContext.Provider
            value={{
                userInfo,
                setUserInfo,
                loading,
                setLoading,
                checkSession,
                getUserId,
                isAuthenticated,
            }}
        >
            {children}
        </UserContext.Provider>
    )
}
