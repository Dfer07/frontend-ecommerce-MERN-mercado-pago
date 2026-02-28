import { Routes, Route } from 'react-router'
import Layout from './layout/Layout'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'
import { UserContextProvider } from './context/userContext/user.context.provider.jsx'
import { ProductContextProvider } from './context/productContext/product.context.provider.jsx'
import { Toaster } from 'react-hot-toast'
import DetailProduct from './pages/DetailProduct.jsx'

function App() {
    return (
        <UserContextProvider>
            <ProductContextProvider>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/product/:id" element={<DetailProduct />} />   
                </Route>
            </Routes>
            </ProductContextProvider>
            <Toaster
                position="top-center"
                reverseOrder={false}
                gutter={8}
                toastOptions={{
                    duration: 2000,
                    style: {
                        background: 'rgba(255, 255, 255, 0.8)',
                        backdropFilter: 'blur(8px)',
                        color: '#1f2937',
                        borderRadius: '12px',
                        padding: '16px 24px',
                        fontWeight: '500',
                        fontSize: '0.95rem',
                        border: '1px solid rgba(0, 0, 0, 0.1)',
                        boxShadow:
                            '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
                    },
                    success: {
                        iconTheme: {
                            primary: '#10b981',
                            secondary: '#fff',
                        },
                        style: {
                            background: 'rgba(236, 253, 245, 0.9)',
                            color: '#065f46',
                            border: '1px solid rgba(16, 185, 129, 0.2)',
                        },
                    },
                    error: {
                        iconTheme: {
                            primary: '#ef4444',
                            secondary: '#fff',
                        },
                        style: {
                            background: 'rgba(254, 242, 242, 0.9)',
                            color: '#991b1b',
                            border: '1px solid rgba(239, 68, 68, 0.2)',
                        },
                    },
                    loading: {
                        iconTheme: {
                            primary: '#3b82f6',
                            secondary: '#fff',
                        },
                        style: {
                            background: 'rgba(239, 246, 255, 0.9)',
                            color: '#1e3a8a',
                            border: '1px solid rgba(59, 130, 246, 0.2)',
                        },
                    },
                }}
            />
        </UserContextProvider>
    )
}

export default App
