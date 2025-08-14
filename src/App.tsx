import {
    createBrowserRouter,
    Outlet,
    type RouteObject,
    RouterProvider,
    useLocation,
    useNavigate,
    useParams
} from "react-router";

export const settingsRoute = '/settings'

const myRoutes: RouteObject[] = [
    {
        path: '/',
        element: <Home />
    },
    {
        path: settingsRoute,
        element: <div>hi this is settings
        <Outlet />
        </div>,
        children: [
            {
                path: 'privacy',
                element: <div>this is the privacy settings</div>
            },
            {
                path: 'search/:whatToSearchForm',
                element: <Search />
            }
        ]
    }
]

type MyParams = {
    whatToSearchForm: string;
}

function Search() {
    
    const params = useParams<MyParams>()
    const location = useLocation();
    
    return <div>{
        JSON.stringify(params.whatToSearchForm)
    }

    <h1>This is the current location: {
        JSON.stringify(location.pathname)
    }</h1>    
    
    </div>
}

function Home() {
    
    const navigate = useNavigate()
    
    return (
        <button onClick={() => {
            navigate(
                settingsRoute+'/search/abc'
            )
        }} >go to search for abc</button>
    );
}


export default function App() {
    
    
    return <RouterProvider router={createBrowserRouter(myRoutes)} />
}

