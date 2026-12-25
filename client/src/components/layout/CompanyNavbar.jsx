import { NavLink } from 'react-router';
import { Button } from '@/components/ui/button';

function CompanyNavbar() {
    return (
        <header>
            <h1>Headway</h1>

            <nav>
                <NavLink to="/login">
                    <Button variant="outline">Login</Button>
                </NavLink>
                <NavLink to="/register">
                    <Button>Register</Button>
                </NavLink>
            </nav>
        </header>
    );
}

export default CompanyNavbar;
