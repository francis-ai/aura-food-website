import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import SplashScreen from './components/SplashScreen';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Dishes from './pages/Dishes';
import AboutUs from './pages/AboutUs';
import Faqs from './pages/Faqs';
import Services from './pages/Services';
import ServicesDetails from './pages/ServicesDetails';
import Contact from './pages/Contact';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Checkout from './pages/Checkout';
import Dashboard from './pages/Dashboard';
import Notification from './pages/Dashboard/notification'; 
import MyOrders from './pages/Dashboard/my-orders';
import MyDishOrders from './pages/Dashboard/my-dish-orders';
import MyAccount from './pages/Dashboard/my-account';
import ShippingAddress from './pages/Dashboard/ShippingAddress';
import Messages from './pages/Dashboard/Messages';
import Favorites from './pages/Dashboard/favorites';
import Support from './pages/Dashboard/support';
import ServiceBookings from './pages/Dashboard/ServiceBookings';
import Packages from './components/Packages';
import Offers from './pages/offers';
import AdminApp from './admin/AdminApp';
import RiderApp from './riders/RiderApp';
import PackageDetail from './pages/PackageDetail';
import PackageDetail2 from './pages/PackageDetail2';
import { AuthProvider } from './context/AuthContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import SubscribePayment from './pages/SubscribePayment';


const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};

const AppContent = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode='wait'>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<SplashScreen />} />

        <Route path="/home" element={
          <Layout>
            <Home />
            <Packages />
            <Offers />
          </Layout>
        } />

        <Route path="/dishes/:category" element={
          <Layout>
            <Dishes />
          </Layout>
        } />

        <Route path="/packages" element={
          <Layout>
            <Packages />
          </Layout>
        } />

        <Route path="/about-us" element={
          <Layout>
            <AboutUs />
          </Layout>
        } />
        <Route path="/faq" element={
          <Layout>
            <Faqs />
          </Layout>
        } />
        <Route path="/services" element={
          <Layout>
            <Services />
          </Layout>
        } />
        <Route path="/services-details" element={
          <Layout>
            <ServicesDetails />
          </Layout>
        } />

        <Route path="/package-detail/:id" element={
          <Layout>
            <PackageDetail />
          </Layout>
        } />
        <Route path="/package-detail2/:id" element={
          <Layout>
            <PackageDetail2 />
          </Layout>
        } />

        <Route path="/contact" element={
          <Layout>
            <Contact />
          </Layout>
        } />

        <Route path="/offers" element={
          <Layout>
            <Offers />
          </Layout>
        } />

        <Route path="/subscribe/:id" element={
          <Layout>
            <SubscribePayment />
          </Layout>
        } />
        
        <Route path="/login" element={
          <Layout>
            <Login />
          </Layout>
        } />

        <Route path="/register" element={
          <Layout>
            <Register />
          </Layout>
        } />

        <Route path="/checkout" element={
          <Layout>
            <Checkout />
          </Layout>
        } />

        <Route path="/dashboard" element={
          <Layout>
            <Dashboard />
          </Layout>
        } />

        <Route path="/Dashboard/my-dish-orders" element={
          <Layout>
            <MyDishOrders />
          </Layout>
        } />

        <Route path="/Dashboard/my-orders" element={
          <Layout>
            <MyOrders />
          </Layout>
        } />

        <Route path="/Dashboard/favorites" element={
          <Layout>
            <Favorites />
          </Layout>
        } />

         <Route path="/Dashboard/my-account" element={
          <Layout>
            <MyAccount />
          </Layout>
        } />
        <Route path="/Dashboard/shipping-address" element={
          <Layout>
            <ShippingAddress />
          </Layout>
        } />

        <Route path="/Dashboard/messages" element={
          <Layout>
            <Messages />
          </Layout>
        } />

        <Route path="/Dashboard/support" element={
          <Layout>
            <Support />
          </Layout>
        } />
       
        <Route path="/Dashboard/notification" element={
          <Layout>
            <Notification />
          </Layout>
        } />

        <Route path="/Dashboard/service-bookings" element={
          <Layout>
            <ServiceBookings />
          </Layout>
        } />

        <Route path="/admin/*" element={<AdminApp />} />
        <Route path="/rider/*" element={<RiderApp />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
        <ToastContainer />
      </AuthProvider>
    </Router>
  );
}


export default App;
