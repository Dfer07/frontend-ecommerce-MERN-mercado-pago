import AuthButtons from "./AuthButtons"
import Cart from "./Cart"
import UserDropDown from "./UserDropDown"
import { Link } from "react-router" 
import { useUserContext } from "../../context/userContext/useUserContext"
const Navbar = () => {
    const {userInfo, loading} = useUserContext()
    return (
        <header>
            <AuthButtons/>
            <nav className="navbar bg-base-100 shadow-sm lg:rounded-box w-full">
                <div className="navbar-start">
                    <Link className="btn btn-ghost text-xl" to="/">Ecommerce</Link>
                </div>
                <div className="navbar-end gap-3">
                    {userInfo.isAdmin && (
                        <Link className="btn btn-primary" to="/dashboard">Dashboard</Link>
                    )}
                    <Cart/>
                    {!loading && userInfo?.name && <UserDropDown/>}
                </div>
            </nav>
        </header>
    )
}

export default Navbar