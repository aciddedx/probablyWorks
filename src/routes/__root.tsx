import { Outlet, createRootRoute } from '@tanstack/react-router'

export const Route = createRootRoute({
    component: RootComponent,
})

function RootComponent() {
    return (
        <>
            <header>
                <h1>probablyWorks</h1>
            </header>
            <main>
                <Outlet />
            </main>
        </>
    )
}
