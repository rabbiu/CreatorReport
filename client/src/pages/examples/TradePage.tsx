import TradePage from '../TradePage';
import { AuthProvider } from '@/contexts/AuthContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { Router } from 'wouter';

export default function TradePageExample() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <TradePage />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}
