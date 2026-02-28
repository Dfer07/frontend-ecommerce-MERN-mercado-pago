import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import { registerService } from '../../services/auth.service'
import { useUserContext } from '../../context/userContext/useUserContext'
import { Navigate } from 'react-router'
import toast from 'react-hot-toast'

const RegisterForm = () => {
    const [showPassword, setShowPassword] = useState(false)
    const {
        register,
        handleSubmit,
        getValues,
        formState: { errors },
        reset,
    } = useForm({ mode: 'onTouched' })
    const { userInfo, setUserInfo } = useUserContext()
    const [redirect, setRedirect] = useState(false)

    const onSubmit = async ({ name, email, password }) => {
        const data = { name, email, password }
        const response = await registerService({
            data,
            reset,
            setRedirect,
            setUserInfo,
        })
        console.log(response)
        if (response.message) {
            toast.success('Usuario registrado con éxito')
        } else {
            toast.error('Error al registrar usuario')
        }
    }

    if (redirect && userInfo.isAdmin) {
        //Logica para si es admin
    }

    if (redirect && !userInfo.isAdmin) {
        return <Navigate to="/" />
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-8 flex flex-col items-center justify-center gap-4 lg:gap-8 max-w-[381px] w-full"
        >
            <h2 className="text-4xl font-bold text-center text-primary">
                Registrarse
            </h2>
            <div className="w-full relative">
                <label htmlFor="name">Nombre*</label>
                <input
                    {...register('name', {
                        required: 'El nombre es requerido',
                        minLength: {
                            value: 3,
                            message:
                                'El nombre debe tener al menos 3 caracteres',
                        },
                        maxLength: {
                            value: 25,
                            message:
                                'El nombre debe tener menos de 25 caracteres',
                        },
                    })}
                    id="name"
                    className={`p-2 outline-2 rounded border-focus:outline-primary w-full bg-[#E8F0FE] ${errors.name ? 'border-red-500 outline-red-500 focus:outline-red-500' : ''}`}
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Escribe tu nombre"
                />
                {errors.name && (
                    <p className="text-error absolute top-full left-0 text-xs">
                        {errors.name.message}
                    </p>
                )}
            </div>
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
            <div className="w-full relative">
                <label htmlFor="confirmPassword">Confirmar contraseña*</label>
                <div className=" relative flex items-center justify-center">
                    <input
                        {...register('confirmPassword', {
                            required: 'Confirmar la contraseña es requerido',
                            validate: (value) =>
                                value === getValues('password') ||
                                'Las contraseñas no coinciden',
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
                        id="confirmPassword"
                        className={`p-2 outline-2 rounded border-focus:outline-primary w-full bg-[#E8F0FE] ${errors.confirmPassword ? 'border-red-500 outline-red-500 focus:outline-red-500' : ''}`}
                        type={showPassword ? 'text' : 'password'}
                        name="confirmPassword"
                        autoComplete="new-password"
                        placeholder="Confirma tu contraseña"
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
                {errors.confirmPassword && (
                    <p className="text-error absolute top-full left-0 text-xs">
                        {errors.confirmPassword.message}
                    </p>
                )}
            </div>
            <button className="btn btn-primary mt-6" type="submit">
                Registrarse
            </button>
        </form>
    )
}
export default RegisterForm
