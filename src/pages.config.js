import Landing from './pages/Landing';
import Discover from './pages/Discover';
import PostEvent from './pages/PostEvent';
import MyEvents from './pages/MyEvents';
import Pricing from './pages/Pricing';
import AdminDashboard from './pages/AdminDashboard';
import __Layout from './Layout.jsx';


export const PAGES = {
    "Landing": Landing,
    "Discover": Discover,
    "PostEvent": PostEvent,
    "MyEvents": MyEvents,
    "Pricing": Pricing,
    "AdminDashboard": AdminDashboard,
}

export const pagesConfig = {
    mainPage: "Landing",
    Pages: PAGES,
    Layout: __Layout,
};