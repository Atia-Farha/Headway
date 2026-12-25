import { Outlet } from 'react-router';
import PublicNavbar from '../components/layout/PublicNavbar.jsx';
import PublicFooter from '../components/layout/PublicFooter.jsx';

export default function PublicLayout() {
    return (
        <div className="flex flex-col min-h-screen">
            <PublicNavbar />
            <Outlet />
            <PublicFooter />
        </div>
    );
}
