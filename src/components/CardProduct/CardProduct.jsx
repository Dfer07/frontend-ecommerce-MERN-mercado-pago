import { Link } from "react-router"
// import {useUserContext} from "../../context/userContext/useUserContext.js"
import { FaShoppingCart } from "react-icons/fa"

const CardProduct = ({_id, name, price, image, description, stock}) => {
    // const {isAuthenticated} = useUserContext()
    
    return (
        <div className="card w-80 bg-base-100 shadow-lg">
            <figure><img className="aspect[9/9] object-cover rounded-3xl" src={image} alt="productos de tecnologia" /></figure>
            <div className="card-body">
                <h2 className="card-title">{name}</h2>
                <div className="badge badge-warning">{price}</div>
                <p>{description}</p>
                {/* <p>{stock}</p> */}
                <div className="card-actions justify-between mt-4">
                    <Link to={`/product/${_id}`} className="btn btn-info btn-sm md:btn-md">Ver detalles</Link>
                    <button className="btn btn-success btn-sm md:btn-md" disabled={ stock === 0}><FaShoppingCart size={16}/>{stock > 0 ? "Agregar al carrito" : "Sin stock"}</button>
                </div>
            </div>
        </div>
    )

}

export default CardProduct