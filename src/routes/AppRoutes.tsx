import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Skeleton from '../components/ui/Skeleton';

// Lazy load pages for better performance
const Home = lazy(() => import('../pages/Home'));
const Products = lazy(() => import('../pages/Products'));
const ProductDetails = lazy(() => import('../pages/ProductDetails'));
const Cart = lazy(() => import('../pages/Cart'));
const Wishlist = lazy(() => import('../pages/Wishlist'));
const Login = lazy(() => import('../pages/Login'));
const Register = lazy(() => import('../pages/Register'));
const Checkout = lazy(() => import('../pages/Checkout'));
const NotFound = lazy(() => import('../pages/NotFound'));
const Profile = lazy(() => import('../pages/Profile'));
const About = lazy(() => import('../pages/About'));
const FAQ = lazy(() => import('../pages/FAQ'));
const ShippingReturns = lazy(() => import('../pages/ShippingReturns'));
const Privacy = lazy(() => import('../pages/Privacy'));
const Terms = lazy(() => import('../pages/Terms'));
const Contact = lazy(() => import('../pages/Contact'));
const SellProduct = lazy(() => import('../pages/SellProduct'));
const CustomerService = lazy(() => import('../pages/CustomerService'));

const PageLoader = () => (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <Skeleton width="100%" height="200px" className="rounded-xl" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Skeleton className="aspect-square rounded-xl" />
            <Skeleton className="aspect-square rounded-xl" />
            <Skeleton className="aspect-square rounded-xl" />
            <Skeleton className="aspect-square rounded-xl" />
        </div>
    </div>
);

const AppRoutes = () => {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<Suspense fallback={<PageLoader />}><Home /></Suspense>} />
                <Route path="/products" element={<Suspense fallback={<PageLoader />}><Products /></Suspense>} />
                <Route path="/products/:id" element={<Suspense fallback={<PageLoader />}><ProductDetails /></Suspense>} />
                <Route path="/cart" element={<Suspense fallback={<PageLoader />}><Cart /></Suspense>} />
                <Route path="/wishlist" element={<Suspense fallback={<PageLoader />}><Wishlist /></Suspense>} />
                <Route path="/login" element={<Suspense fallback={<PageLoader />}><Login /></Suspense>} />
                <Route path="/register" element={<Suspense fallback={<PageLoader />}><Register /></Suspense>} />
                <Route path="/checkout" element={<Suspense fallback={<PageLoader />}><Checkout /></Suspense>} />
                <Route path="/profile" element={<Suspense fallback={<PageLoader />}><Profile /></Suspense>} />
                <Route path="/about" element={<Suspense fallback={<PageLoader />}><About /></Suspense>} />
                <Route path="/faq" element={<Suspense fallback={<PageLoader />}><FAQ /></Suspense>} />
                <Route path="/shipping" element={<Suspense fallback={<PageLoader />}><ShippingReturns /></Suspense>} />
                <Route path="/privacy" element={<Suspense fallback={<PageLoader />}><Privacy /></Suspense>} />
                <Route path="/terms" element={<Suspense fallback={<PageLoader />}><Terms /></Suspense>} />
                <Route path="/contact" element={<Suspense fallback={<PageLoader />}><Contact /></Suspense>} />
                <Route path="/sell" element={<Suspense fallback={<PageLoader />}><SellProduct /></Suspense>} />
                <Route path="/customer-service" element={<Suspense fallback={<PageLoader />}><CustomerService /></Suspense>} />
                <Route path="*" element={<Suspense fallback={<PageLoader />}><NotFound /></Suspense>} />
            </Route>
        </Routes>
    );
};

export default AppRoutes;
