import { useProductContext } from "../context/productContext/useProductContext.js"
import { useParams } from "react-router"
import { useEffect } from "react"
const DetailProduct = () => {
    const {product, productLoading, getProductById} = useProductContext()
    const {id} = useParams()
    useEffect(() => {
        getProductById(id)
    }, [getProductById, id])
    return (
        <div>
            {productLoading ? (
                <div className="loading loading-spinner">Loading...</div>
            ) : (
                <div className="mt-6 md:flex gap-8">
                    <div className="md:w-1/2">
                        <img src={product.image} alt={product.name} />
                    </div>
                    <section className="flex flex-col gap-5 pt-2 md:pt-0 md:pl-0 md:w-1/2">
                        <h1 className="text-5xl font-bold">{product.name}</h1>
                        <p className="text-xl badge badge-warning p-4 font-bold">${product.price}</p>
                        <p className="text-lg">{product.description}</p>
                        <button className="btn btn-success mt-2 md:mt-auto md:btn-lg">Agregar al carrito</button>

                    </section>

                </div>
            )}
        </div>
    )
}
export default DetailProduct