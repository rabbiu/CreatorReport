import { Home, TrendingUp, FileText, Users, User } from 'lucide-react';
import { useLocation } from 'wouter';

const navItems = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/trade', icon: TrendingUp, label: 'Trade' },
  { path: '/orders', icon: FileText, label: 'Orders' },
  { path: '/team', icon: Users, label: 'Team' },
  { path: '/profile', icon: User, label: 'Profile' },
];

export default function BottomNavigation() {
  const [location, setLocation] = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-card/95 backdrop-blur-sm">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path;
          
          return (
            <button
              key={item.path}
              onClick={() => setLocation(item.path)}
              data-testid={`nav-${item.label.toLowerCase()}`}
              className="flex flex-col items-center justify-center flex-1 h-full gap-1 hover-elevate active-elevate-2 transition-colors"
            >
              <Icon className={`h-5 w-5 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
              <span className={`text-xs font-medium ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
