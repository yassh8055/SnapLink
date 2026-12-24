import { createRootRoute } from '@tanstack/react-router'
import App from '../App.jsx'
import { authRoute } from './auth.route.js'
import { homePageRoute } from './homepage.js'
import { dashboardRoute } from './dashboard.js'

export const rootRoute = createRootRoute({
    component: App,
    pendingComponent: () => (
        <div role="status" className="min-h-screen grid place-items-center">
            Checking authentication…
        </div>
    ),
})

export const routeTree = rootRoute.addChildren([
    homePageRoute,
    authRoute,
    dashboardRoute
])