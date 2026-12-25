import { Outlet } from 'react-router';
import CompanyNavbar from '../components/layout/CompanyNavbar.jsx';

export default function CompanyLayout() {
    return (
        <>
            <CompanyNavbar />
            <Outlet />
        </>
    );
}
