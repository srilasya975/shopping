import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div className="p-4 text-center">
            <h1 className="text-4xl font-bold">404</h1>
            <p className="mt-2">Page not found.</p>
            <Link to="/" className="text-blue-500 hover:underline mt-4 block">Go back home</Link>
        </div>
    );
};

export default NotFound;
