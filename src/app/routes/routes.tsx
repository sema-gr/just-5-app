import { createBrowserRouter } from 'react-router';
import { MainPage } from '../../pages/home';


export const router = createBrowserRouter([
    {
        path: '/',
        element: <MainPage/>,
    },
]);
