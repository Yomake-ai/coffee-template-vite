import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Fragment } from 'react';
import Preloader from '@/src/layouts/Preloader.jsx';

// Import all pages
import Index from '@/pages/index.jsx';
import Index2 from '@/pages/index-2.jsx';
import About from '@/pages/about.jsx';
import Services from '@/pages/services.jsx';
import Team from '@/pages/team.jsx';
import History from '@/pages/history.jsx';
import MenuRestaurant from '@/pages/menu-restaurant.jsx';
import MenuCoffee from '@/pages/menu-coffee.jsx';
import Reservation from '@/pages/reservation.jsx';
import Gallery from '@/pages/gallery.jsx';
import Blog from '@/pages/blog.jsx';
import BlogGrid from '@/pages/blog-grid.jsx';
import BlogSingle from '@/pages/blog-single.jsx';
import Faq from '@/pages/faq.jsx';
import Contacts from '@/pages/contacts.jsx';

function App() {
  return (
    <Fragment>
      <Preloader />
      <Router>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/index-2" element={<Index2 />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/team" element={<Team />} />
          <Route path="/history" element={<History />} />
          <Route path="/menu-restaurant" element={<MenuRestaurant />} />
          <Route path="/menu-coffee" element={<MenuCoffee />} />
          <Route path="/reservation" element={<Reservation />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog-grid" element={<BlogGrid />} />
          <Route path="/blog-single" element={<BlogSingle />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/contacts" element={<Contacts />} />
        </Routes>
      </Router>
    </Fragment>
  );
}

export default App;
