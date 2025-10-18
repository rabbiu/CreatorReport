import OrdersPage from '../OrdersPage';
import { AuthProvider } from '@/contexts/AuthContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { Router } from 'wouter';

export default function OrdersPageExample() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <OrdersPage />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}
