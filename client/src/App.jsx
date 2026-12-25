import { Routes, Route } from 'react-router';
import Home from './pages/home.jsx';
import Register from './pages/auth/register.jsx';
import Login from './pages/auth/login.jsx';
import CompanyOverview from './pages/company/overview.jsx';
import JobSeekerOverview from './pages/job-seeker/overview.jsx';
import PublicLayout from './layout/PublicLayout.jsx';
import CompanyLayout from './layout/CompanyLayout.jsx';
import JobSeekerLayout from './layout/JobSeekerLayout.jsx';

function App() {
    return (
        <Routes>
            <Route path="" element={<PublicLayout />}>
                <Route index element={<Home />} />
                <Route path="register" element={<Register />} />
                <Route path="login" element={<Login />} />
            </Route>

            <Route path="company" element={<CompanyLayout />}>
                <Route index element={<CompanyOverview />} />
            </Route>

            <Route path="user" element={<JobSeekerLayout />}>
                <Route index element={<JobSeekerOverview />} />
            </Route>
        </Routes>
    );
}

export default App;
