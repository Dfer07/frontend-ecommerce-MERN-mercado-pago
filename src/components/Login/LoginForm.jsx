import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import { loginService } from '../../services/auth.service'

import { useUserContext } from '../../context/userContext/useUserContext'
import { Navigate } from 'react-router'
import toast from 'react-hot-toast'

const LoginForm = () => {
    const [showPassword, setShowPassword] = useState(false)
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm({ mode: 'onTouched' })
    const { userInfo, setUserInfo } = useUserContext()
    const [redirect, setRedirect] = useState(false)
    const [loading, setLoading] = useState(false)

    const onSubmit = async ({ email, password }) => {
        setLoading(true)
        const data = { email, password }
        const toastId = toast.loading('Iniciando sesión...')
        const response = await loginService({
            data,
            reset,
            setRedirect,
            setUserInfo,
        })

        if (response.message) {
            toast.success('Sesión iniciada correctamente', {
                id: toastId,
            })
        } else {
            toast.error('Credenciales incorrectas', {
                id: toastId,
            })
        }
        setLoading(false)
    }

    if (redirect && userInfo?.isAdmin) {
        //Logica admin
    }

    if (redirect && !userInfo?.isAdmin) {
        return <Navigate to="/" />
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-8 flex flex-col items-center justify-center gap-4 lg:gap-8 max-w-[381px] w-full"
        >
            <h2 className="text-4xl font-bold text-center text-primary">
                Iniciar Sesión
            </h2>
            <div className="relative w-full">
                <label htmlFor="email">Email*</label>
                <input
                    {...register('email', {
                        required: 'El email es requerido',
                        pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i /* Valida el 99% de los emails*/,
                            message: 'El email no es valido',
                        },
                        maxLength: {
                            value: 254,
                            message:
                                'El email debe tener menos de 254 caracteres',
                        },
                    })}
                    id="email"
                    className={`p-2 outline-2 rounded border-focus:outline-primary w-full bg-[#E8F0FE] ${errors.email ? 'border-red-500 outline-red-500 focus:outline-red-500' : ''}`}
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="Escribe tu email"
                />
                {errors.email && (
                    <p className="text-error absolute top-full left-0 text-xs">
                        {errors.email.message}
                    </p>
                )}
            </div>
            <div className="w-full relative">
                <label htmlFor="password">Contraseña*</label>
                <div className=" relative flex items-center justify-center">
                    <input
                        {...register('password', {
                            required: 'La contraseña es requerida',
                            minLength: {
                                value: 8,
                                message:
                                    'La contraseña debe tener al menos 8 caracteres',
                            },
                            maxLength: {
                                value: 254,
                                message:
                                    'La contraseña debe tener menos de 254 caracteres',
                            },
                            pattern: {
                                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&.]{8,}$/,
                                message:
                                    'La contraseña debe tener al menos una mayúscula, una minúscula, un número y un carácter especial',
                            },
                        })}
                        id="password"
                        className={`p-2 outline-2 rounded border-focus:outline-primary w-full bg-[#E8F0FE] ${errors.password ? 'border-red-500 outline-red-500 focus:outline-red-500' : ''}`}
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        autoComplete="current-password"
                        placeholder="Escribe tu contraseña"
                    />
                    <button
                        className="cursor-pointer absolute right-4 top-[20px] transform -translate-y-1/2 text-gray-600"
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={
                            showPassword
                                ? 'Ocultar contraseña'
                                : 'Mostrar contraseña'
                        }
                        tabIndex={-1}
                    >
                        {showPassword ? (
                            <FaEyeSlash title="Ocultar contraseña" />
                        ) : (
                            <FaEye title="Mostrar contraseña" />
                        )}
                    </button>
                </div>
                {errors.password && (
                    <p className="text-error absolute top-full left-0 text-xs">
                        {errors.password.message}
                    </p>
                )}
            </div>
            <button
                className="btn btn-primary mt-6"
                type="submit"
                disabled={loading}
            >
                Iniciar Sesión
            </button>
        </form>
    )
}
export default LoginForm
