import { Outlet } from 'react-router';
import JobSeekerNavbar from '../components/layout/JobSeekerNavbar.jsx';

export default function JobSeekerLayout() {
    return (
        <>
            <JobSeekerNavbar />
            <Outlet />
        </>
    );
}
