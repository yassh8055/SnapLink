import { useState } from 'react'
import { loginUser } from '../api/user.api'
import { useDispatch } from 'react-redux'
import { login } from '../store/slice/authSlice.js'
import { useNavigate } from '@tanstack/react-router'

const LoginForm = ({ onSwitchToRegister }) => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleSubmit = async (event) => {
        event.preventDefault()
        if (isLoading) return

        setIsLoading(true)
        setError('')
        setSuccess('')

        try {
            const response = await loginUser(password, email)
            navigate({ to: '/dashboard' })
            setSuccess(response?.message || 'You are signed in successfully.')
            dispatch(login(response?.user))


        } catch (loginError) {
            setError(loginError instanceof Error ? loginError.message : 'Unable to sign in. Please try again.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f5ef] px-5 py-12 text-[#20251f]">
            <div
                aria-hidden="true"
                className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#d9e9d2] sm:h-96 sm:w-96"
            />
            <div
                aria-hidden="true"
                className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#f4dfb8] sm:h-96 sm:w-96"
            />

            <section className="relative w-full max-w-md">
                <a href="/" className="mb-8 flex items-center justify-center gap-3">
                    <span
                        aria-hidden="true"
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#315c45] text-xl text-white"
                    >
                        ↗
                    </span>
                    <span className="text-lg font-bold tracking-tight">snip.link</span>
                </a>

                <div className="rounded-2xl border border-[#e8e5dc] bg-white p-6 shadow-[0_16px_50px_-25px_rgba(47,65,48,0.28)] sm:p-9">
                    <div className="mb-8 text-center">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#d6dfd1] bg-[#f7faf5] px-3 py-1.5 text-xs font-medium text-[#42634c]">
                            <span className="h-2 w-2 rounded-full bg-[#77a66f]" />
                            Welcome back
                        </span>
                        <h1 className="mt-5 text-3xl font-bold tracking-tight">
                            Sign in to <span className="font-serif font-medium italic text-[#527b56]">snip.link</span>
                        </h1>
                        <p className="mt-2 text-sm leading-6 text-[#6b7068]">
                            Pick up right where you left off.
                        </p>
                    </div>

                    <div className="space-y-5" aria-busy={isLoading}>
                        <div>
                            <label htmlFor="login-email" className="mb-2 block text-sm font-semibold text-[#41483f]">
                                Email address
                            </label>
                            <input
                                id="login-email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                disabled={isLoading}
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                placeholder="you@example.com"
                                className="w-full rounded-xl border border-[#e2e4dd] bg-[#fbfbf8] px-4 py-3.5 text-sm outline-none transition placeholder:text-[#a2a69d] focus:border-[#739477] focus:ring-4 focus:ring-[#739477]/15"
                            />
                        </div>

                        <div>
                            <label htmlFor="login-password" className="mb-2 block text-sm font-semibold text-[#41483f]">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    id="login-password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete="current-password"
                                    required
                                    disabled={isLoading}
                                    value={password}
                                    onChange={(event) => setPassword(event.target.value)}
                                    placeholder="Enter your password"
                                    className="w-full rounded-xl border border-[#e2e4dd] bg-[#fbfbf8] px-4 py-3.5 pr-16 text-sm outline-none transition placeholder:text-[#a2a69d] focus:border-[#739477] focus:ring-4 focus:ring-[#739477]/15"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((visible) => !visible)}
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                    disabled={isLoading}
                                    className="absolute inset-y-0 right-3 my-auto h-fit rounded px-1 py-1 text-xs font-semibold text-[#527b56] hover:text-[#315c45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527b56]"
                                >
                                    {showPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            onClick={handleSubmit}
                            className="w-full rounded-xl bg-[#315c45] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#244a36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315c45] disabled:cursor-not-allowed disabled:opacity-70"
                        >
                            {isLoading ? 'Signing in…' : <>Sign in <span aria-hidden="true">→</span></>}
                        </button>
                    </div>

                    {error && (
                        <p role="alert" className="mt-4 rounded-lg bg-[#fff1ef] px-3 py-2.5 text-sm text-[#a33d32]">
                            {error}
                        </p>
                    )}
                    {success && (
                        <p role="status" className="mt-4 rounded-lg bg-[#f2f6ef] px-3 py-2.5 text-sm text-[#315c45]">
                            {success}
                        </p>
                    )}

                    <p className="mt-6 text-center text-xs text-[#858a80]">
                        A little link tidy-up.
                    </p>
                    <p className="mt-3 text-center text-sm text-[#6b7068]">
                        Don&apos;t have an account?{' '}
                        <button
                            type="button"
                            onClick={onSwitchToRegister}
                            className="font-semibold text-[#315c45] underline decoration-[#adc4a6] underline-offset-4 hover:text-[#244a36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527b56]"
                        >
                            Create one
                        </button>
                    </p>
                </div>
            </section>
        </main>
    )
}

export default LoginForm