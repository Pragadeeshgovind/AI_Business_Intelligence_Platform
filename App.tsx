import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import DashboardLayout from "@/components/DashboardLayout";
import Admin from "@/pages/Admin";
import Alerts from "@/pages/Alerts";
import Explorer from "@/pages/Explorer";
import Home from "@/pages/Home";
import Insights from "@/pages/Insights";
import Login from "@/pages/Login";
import NotFound from "@/pages/NotFound";
import Reports from "@/pages/Reports";
import Scenario from "@/pages/Scenario";
import Settings from "@/pages/Settings";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

function Router() {
  return (
    <Switch>
      <Route path="/login" component={Login} />
      <Route component={ProtectedRoutes} />
    </Switch>
  );
}

function ProtectedRoutes() {
  return (
    <DashboardLayout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/explorer" component={Explorer} />
        <Route path="/insights" component={Insights} />
        <Route path="/scenario" component={Scenario} />
        <Route path="/alerts" component={Alerts} />
        <Route path="/reports" component={Reports} />
        <Route path="/settings" component={Settings} />
        <Route path="/admin" component={Admin} />
        <Route component={NotFound} />
      </Switch>
    </DashboardLayout>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider><Toaster theme="dark" richColors /><Router /></TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
