import { NavLink } from 'react-router';
import { Button } from '@/components/ui/button';

function PublicNavbar() {
    return (
        <header className="flex items-center justify-between px-8 py-4 border-b-1">
            <NavLink to="/">
                <h1 className="text-xl font-bold">Headway</h1>
            </NavLink>

            <nav className="space-x-2">
                <NavLink to="/login">
                    <Button variant="ghost">Sign in</Button>
                </NavLink>
                <NavLink to="/register">
                    <Button>Sign up</Button>
                </NavLink>
            </nav>
        </header>
    );
}

export default PublicNavbar;
