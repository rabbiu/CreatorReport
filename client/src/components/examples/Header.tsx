import Header from '../Header';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function HeaderExample() {
  return (
    <ThemeProvider>
      <Header title="Dashboard" showBack={false} />
    </ThemeProvider>
  );
}
