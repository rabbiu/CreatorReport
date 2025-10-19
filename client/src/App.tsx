import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import AnimatedBackground from "@/components/AnimatedBackground";
import BottomNavigation from "@/components/BottomNavigation";
import HomePage from "@/pages/HomePage";
import TradePage from "@/pages/TradePage";
import DepositPage from "@/pages/DepositPage";
import OrdersPage from "@/pages/OrdersPage";
import TeamPage from "@/pages/TeamPage";
import ProfilePage from "@/pages/ProfilePage";
import AuthPage from "@/pages/AuthPage";
import AccountSettingsPage from "@/pages/AccountSettingsPage";
import MPINSetupPage from "@/pages/MPINSetupPage";
import PaymentMethodsPage from "@/pages/PaymentMethodsPage";
import CustomerSupportPage from "@/pages/CustomerSupportPage";
import AdminLoginPage from "@/pages/AdminLoginPage";
import AdminDashboardPage from "@/pages/AdminDashboardPage";
import AdminRatesPage from "@/pages/AdminRatesPage";
import AdminUsersPage from "@/pages/AdminUsersPage";
import AdminOrdersPage from "@/pages/AdminOrdersPage";
import AdminSettingsPage from "@/pages/AdminSettingsPage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/trade" component={TradePage} />
      <Route path="/deposit" component={DepositPage} />
      <Route path="/orders" component={OrdersPage} />
      <Route path="/team" component={TeamPage} />
      <Route path="/profile" component={ProfilePage} />
      <Route path="/auth" component={AuthPage} />
      <Route path="/profile/settings" component={AccountSettingsPage} />
      <Route path="/profile/mpin" component={MPINSetupPage} />
      <Route path="/profile/payment" component={PaymentMethodsPage} />
      <Route path="/profile/support" component={CustomerSupportPage} />
      <Route path="/admin/login" component={AdminLoginPage} />
      <Route path="/admin/dashboard" component={AdminDashboardPage} />
      <Route path="/admin/rates" component={AdminRatesPage} />
      <Route path="/admin/users" component={AdminUsersPage} />
      <Route path="/admin/orders" component={AdminOrdersPage} />
      <Route path="/admin/settings" component={AdminSettingsPage} />
    </Switch>
  );
}

function AppContent() {
  const [location] = useLocation();
  const isAdminPage = location.startsWith('/admin');

  return (
    <>
      <AnimatedBackground />
      <Router />
      {!isAdminPage && <BottomNavigation />}
      <Toaster />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <TooltipProvider>
            <AppContent />
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
