import { createBrowserRouter } from "react-router-dom";
import HomePage from "../pages/HomePage";
import App from "../App";
import SignInPage from "../pages/SignInPage";
import SignUpPage from "../pages/SignUpPage";


const route = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                path: '/',
                element: <HomePage/>
            },
            {
                path: '/signin',
                element: <SignInPage/>
            },
            {
                path: '/signup',
                element: <SignUpPage/>
            },
        ]
    },
])

export default route