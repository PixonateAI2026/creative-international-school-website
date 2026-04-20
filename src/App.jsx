import Layout from './components/layout/Layout.jsx';
import AppRoutes from './routes/AppRoutes.jsx';
import ScrollToTop from './components/common/ScrollToTop.jsx';
import BackToTop from './components/common/BackToTop.jsx';

export default function App() {
  return (
    <Layout>
      <ScrollToTop />
      <AppRoutes />
      <BackToTop />
    </Layout>
  );
}
