import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import Home from "@/pages/Home";
import Courses from "@/pages/Courses";
import CourseCreate from "@/pages/CourseCreate";
import Dashboard from "@/pages/Dashboard";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import CourseCreateAdvanced from "./pages/CourseCreateAdvanced";
import Credentials from "./pages/Credentials";
import CredentialDemo from "./pages/CredentialDemo";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import CookieConsent from "./components/CookieConsent";
import InstitutionDashboard from "./pages/InstitutionDashboard";
import ReviewerDashboard from "./pages/ReviewerDashboard";
import LearnerProgress from "./pages/LearnerProgress";
import EmployerVerification from "./pages/EmployerVerification";
import UserProfile from "./pages/UserProfile";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/courses"} component={Courses} />
      <Route path={"/courses/create"} component={CourseCreate} />
      <Route path={"/courses/create-advanced"} component={CourseCreateAdvanced} />
      <Route path={"/credentials"} component={Credentials} />
      <Route path={"/verify/:hash"} component={Credentials} />
      <Route path={"/dashboard"} component={Dashboard} />
      <Route path={"/dashboard/learner"} component={Dashboard} />
      <Route path={"/dashboard/creator"} component={Dashboard} />
      <Route path={"/dashboard/institution"} component={Dashboard} />
      <Route path={"dashboard/reviewer"} component={Dashboard} />
      <Route path={"/credential-demo"} component={CredentialDemo} />
      <Route path={"/privacy"} component={Privacy} />
      <Route path={"/terms"} component={Terms} />
      <Route path={"/institution-dashboard"} component={InstitutionDashboard} />
      <Route path={"/reviewer-dashboard"} component={ReviewerDashboard} />
      <Route path={"/learner-progress"} component={LearnerProgress} />
      <Route path={"/employer-verification"} component={EmployerVerification} />
      <Route path={"/profile"} component={UserProfile} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
          <CookieConsent />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
