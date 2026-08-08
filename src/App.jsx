import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import StandardPage from './pages/StandardPage';

const pages = ['villas', 'experiences', 'dining', 'wellness', 'gallery', 'about', 'contact'];

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        {pages.map((page) => (
          <Route key={page} path={`/${page}`} element={<StandardPage type={page} />} />
        ))}
        <Route path="*" element={<StandardPage type="about" />} />
      </Routes>
    </Layout>
  );
}
