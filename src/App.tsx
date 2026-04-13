import { Switch, Route, Router as WouterRouter } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BottomNav } from "@/components/BottomNav";
import { LanguageProvider } from "@/lib/LanguageContext";
import CalendarPage from "@/pages/CalendarPage";
import TransactionsPage from "@/pages/TransactionsPage";
import InsightsPage from "@/pages/InsightsPage";
import SavingsPage from "@/pages/SavingsPage";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <>
      <Switch>
        <Route path="/" component={CalendarPage} />
        <Route path="/transactions" component={TransactionsPage} />
        <Route path="/insights" component={InsightsPage} />
        <Route path="/savings" component={SavingsPage} />
        <Route component={NotFound} />
      </Switch>
      <BottomNav />
    </>
  );
}

function App() {
  return (
    <TooltipProvider>
      <LanguageProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </LanguageProvider>
    </TooltipProvider>
  );
}

export default App;
