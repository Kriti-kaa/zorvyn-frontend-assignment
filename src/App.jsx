import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout           from './components/layout/Layout';
import DashboardPage    from './pages/DashboardPage';
import TransactionsPage from './pages/TransactionsPage';
import InsightsPage     from './pages/InsightsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/"              element={<DashboardPage />}    />
          <Route path="/transactions"  element={<TransactionsPage />} />
          <Route path="/insights"      element={<InsightsPage />}     />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
