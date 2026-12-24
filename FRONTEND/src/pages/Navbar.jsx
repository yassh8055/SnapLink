import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from '@tanstack/react-router'
import { logoutUser } from '../api/user.api'
import { logout } from '../store/slice/authSlice'

const linkClassName =
    'rounded-xl px-4 py-2.5 text-sm font-medium text-[#626b60] transition-colors hover:bg-[#f2f6ef] hover:text-[#315c45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527b56]'

const Navbar = () => {
    const isAuthenticated = useSelector(
        (state) => state.auth.isAuthenticated
    )
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [logoutError, setLogoutError] = useState('')
    const [isLoggingOut, setIsLoggingOut] = useState(false)

    const closeMenu = () => setIsMenuOpen(false)

    const handleLogout = async () => {
        if (isLoggingOut) return

        setIsLoggingOut(true)
        setLogoutError('')

        try {
            await logoutUser()
            dispatch(logout())
            closeMenu()
            navigate({ to: '/' })
        } catch (error) {
            setLogoutError(
                error instanceof Error ? error.message : 'Unable to log out. Please try again.'
            )
        } finally {
            setIsLoggingOut(false)
        }
    }

    return (
        <header className="sticky top-0 z-30 border-b border-[#e8e5dc]/80 bg-[#f7f5ef]/90 shadow-[0_8px_24px_-22px_rgba(47,65,48,0.5)] backdrop-blur-xl">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
                <Link to="/" className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#315c45] text-lg text-white">↗</span>
                    <span className="text-lg font-bold tracking-tight text-[#20251f]">snap.link</span>
                </Link>

                <nav aria-label="Main navigation" className="hidden items-center gap-1 rounded-2xl border border-[#e8e5dc] bg-white/75 p-1 md:flex">
                    <Link to="/" className={linkClassName}>Home</Link>
                    <Link to="/dashboard" className={linkClassName}>Dashboard</Link>
                </nav>

                {!isAuthenticated && (
                    <div className="hidden md:block">
                        <Link
                            to="/auth"
                            className="inline-flex items-center gap-2 rounded-xl bg-[#315c45] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#244a36] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315c45]"
                        >
                            Get started <span aria-hidden="true">→</span>
                        </Link>
                    </div>
                )}

                {isAuthenticated && (
                    <div className="hidden md:block">
                        <button
                            disabled={isLoggingOut}
                            type="button"
                            onClick={handleLogout}
                            className="inline-flex items-center gap-2 rounded-xl bg-[#315c45] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#244a36] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315c45]"
                        >
                            {isLoggingOut ? 'Logging out…' : 'Logout'}
                        </button>
                    </div>
                )}

                <button
                    type="button"
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-primary-navigation"
                    aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#e2e4dd] bg-white/80 text-[#315c45] transition hover:bg-[#f2f6ef] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527b56] md:hidden"
                >
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                        {isMenuOpen ? (
                            <path d="M6 6l12 12M18 6L6 18" />
                        ) : (
                            <path d="M4 7h16M4 12h16M4 17h16" />
                        )}
                    </svg>
                </button>
            </div>

            {isMenuOpen && (
                <nav
                    id="mobile-primary-navigation"
                    aria-label="Mobile navigation"
                    className="absolute left-4 right-4 top-full mt-2 flex flex-col gap-1 rounded-2xl border border-[#e8e5dc] bg-[#fffefa] p-3 shadow-[0_16px_50px_-25px_rgba(47,65,48,0.28)] md:hidden"
                >
                    <Link to="/" onClick={closeMenu} className={linkClassName}>Home</Link>
                    <Link to="/dashboard" onClick={closeMenu} className={linkClassName}>Dashboard</Link>

                    {!isAuthenticated && (
                        <Link
                            to="/auth"
                            onClick={closeMenu}
                            className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#315c45] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#244a36]"
                        >
                            Get started <span aria-hidden="true">→</span>
                        </Link>
                    )}

                    {isAuthenticated && (
                        <button
                            disabled={isLoggingOut}
                            type="button"
                            onClick={handleLogout}
                            className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#315c45] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#244a36]"
                        >
                            {isLoggingOut ? 'Logging out…' : 'Logout'}
                        </button>
                    )}

                    {logoutError && (
                        <p role="alert" className="px-2 text-sm text-red-600">
                            {logoutError}
                        </p>
                    )}
                </nav>
            )}
        </header>
    )
}

export default Navbar