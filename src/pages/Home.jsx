// import { useUserContext } from "../context/userContext/useUserContext"
import { useProductContext } from "../context/productContext/useProductContext"
import CardProduct from "../components/CardProduct/CardProduct.jsx"


const Home = () => {
    // const {userInfo} = useUserContext()
    const {products, productsLoading, error} = useProductContext()
    console.log(products)
    return (
        <div className="flex flex-col gap-4">
            <h1 className="text-4xl font-bold text-center mt-7 mb2 text-purple-500 uppercase">Home</h1>
            <p className="text-center mb-4">Elegi un producto para comprar</p>
            <div className="flex flex-wrap gap-5 justify-center">
                {productsLoading ? (<div className="loading loading-spinner"></div>) : error ? (<p>Error al obtener los productos</p>) : (
                    products.map((product) => (
                        <CardProduct key={product._id} {...product} />
                    ))
                )}
            </div>
        </div>
    )
}
export default Home
