import { Link } from "react-router"
const AuthButtons = () => {
    return (
        <div className="py-4 flex justify-center items-center gap-4 flex-wrap">
            <Link to="/login" className="btn btn-bg-neutral btn-outline" >Iniciar Sesión</Link>
            <div className="hidden lg:block">|</div>
            <Link to="/register" className="btn btn-bg-neutral btn-outline">Crear Cuenta</Link>
        </div>
    )
}
export default AuthButtons