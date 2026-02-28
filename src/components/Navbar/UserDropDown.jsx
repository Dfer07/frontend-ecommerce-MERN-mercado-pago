import toast from 'react-hot-toast'
import { logoutService } from '../../services/auth.service'
import { useUserContext } from '../../context/userContext/useUserContext'

const UserDropDown = () => {
    const { setUserInfo } = useUserContext()

    const handleLogout = async () => {
        try {
            await logoutService()
            setUserInfo({})
            toast.success('Sesión cerrada correctamente')
        } catch (error) {
            console.log(error)
            toast.error('Error al cerrar sesión')
        }
    }

    return (
        <div className="dropdown dropdown-end">
            <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar"
            >
                <div className="w-10 rounded-full">
                    <img
                        alt="avatart"
                        src="https://avatars.githubusercontent.com/u/114686451?v=4&size=64"
                    />
                </div>
            </div>
            <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content z-1 p-2 shadow bg-base-100 rounded-box w-52 mt-2"
            >
                <li>
                    <a className="justify-between">
                        Perfil
                        <span className="badge">New</span>
                    </a>
                </li>
                <li>
                    <a className="justify-between">Configuración</a>
                </li>
                <li>
                    <a onClick={handleLogout} className="justify-between">
                        Cerrar Sesión
                    </a>
                </li>
            </ul>
        </div>
    )
}

export default UserDropDown
