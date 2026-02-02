import { createBrowserRouter } from "react-router-dom";
import HomePage from "../pages/HomePage";
import App from "../App";
import SignInPage from "../pages/SignInPage";
import SignUpPage from "../pages/SignUpPage";
import PrivacyPolicy from "../pages/PrivacyPolicy";
import TermsConditions from "../pages/TermsConditions";
import RefundPolicy from "../pages/RefundPolicy";
import ContactUs from "../pages/ContactUs";
import DashboardLayout from "../dashboard/DashboardLayout";
import Overview from "../dashboard/sections/Overview";
import Employees from "../dashboard/sections/Employees";
import Roles from "../dashboard/sections/Roles";
import ActivityLog from "../dashboard/sections/ActivityLog";
import Settings from "../dashboard/sections/Settings";
import AddEmployee from "../dashboard/sections/AddEmployee";


const route = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                path: '/',
                element: <HomePage />
            },
            {
                path: '/signin',
                element: <SignInPage />
            },
            {
                path: '/signup',
                element: <SignUpPage />
            },
            {
                path: '/privacy-policy',
                element: <PrivacyPolicy />
            },
            {
                path: '/terms-conditions',
                element: <TermsConditions />
            },
            {
                path: '/refund-policy',
                element: <RefundPolicy />
            },
            {
                path: '/contact-us',
                element: <ContactUs />
            }
        ]
    },
    {
        path: "dashboard",
        element: <DashboardLayout />,
        children: [
            {
                index: true,
                element: <Overview />
            },
            {
                path: 'employees',
                element: <Employees />
            },
            {
                path: 'roles',
                element: <Roles />
            },
            {
                path: 'activity',
                element: <ActivityLog />
            },
            {
                path: 'settings',
                element: <Settings />
            },
            {
                path: 'add',
                element: <AddEmployee />
            }
        ]
    }

])

export default route