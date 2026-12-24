import React, { useState } from 'react'
import LoginForm from '../components/loginForm'
import RegisterForm from '../components/registerForm'

const AuthPage = () => {
    const [loginState, setLoginState] = useState(false)
    return (
        loginState
            ? <LoginForm onSwitchToRegister={() => setLoginState(false)} />
            : <RegisterForm onSwitchToLogin={() => setLoginState(true)} />

    )
}

export default AuthPage