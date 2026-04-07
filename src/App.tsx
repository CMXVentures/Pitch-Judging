import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PeopleProvider } from "@/contexts/PeopleContext";
import { AppLayout } from "@/components/AppLayout";
import Dashboard from "@/pages/Dashboard";
import PeoplePage from "@/pages/PeoplePage";
import TeamGrid from "@/pages/TeamGrid";
import Frequency from "@/pages/Frequency";
import DomainSpark from "@/pages/DomainSpark";
import TeamSummary from "@/pages/TeamSummary";
import PersonalInsights from "@/pages/PersonalInsights";
import BringAndNeed from "@/pages/BringAndNeed";
import My34 from "@/pages/My34";
import PowerOf2 from "@/pages/PowerOf2";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <PeopleProvider>
          <AppLayout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/people" element={<PeoplePage />} />
              <Route path="/team-grid" element={<TeamGrid />} />
              <Route path="/frequency" element={<Frequency />} />
              <Route path="/domain-spark" element={<DomainSpark />} />
              <Route path="/team-summary" element={<TeamSummary />} />
              <Route path="/personal-insights" element={<PersonalInsights />} />
              <Route path="/bring-and-need" element={<BringAndNeed />} />
              <Route path="/my-34" element={<My34 />} />
              <Route path="/power-of-2" element={<PowerOf2 />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AppLayout>
        </PeopleProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
