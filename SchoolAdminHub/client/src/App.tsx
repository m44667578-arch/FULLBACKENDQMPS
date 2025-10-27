import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

// Public Pages
import Home from "@/pages/Home";
import AboutUs from "@/pages/AboutUs";
import Contact from "@/pages/Contact";
import Gallery from "@/pages/Gallery";
import Events from "@/pages/Events";
import Admission from "@/pages/Admission";
import Testimonials from "@/pages/Testimonials";

// Auth Pages
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";

// Dashboard Pages
import PrincipalDashboard from "@/pages/dashboards/PrincipalDashboard";
import StudentDashboard from "@/pages/dashboards/StudentDashboard";
import ParentDashboard from "@/pages/dashboards/ParentDashboard";
import TeacherDashboard from "@/pages/dashboards/TeacherDashboard";

function Router() {
  return (
    <Switch>
      {/* Public Pages */}
      <Route path="/" component={Home} />
      <Route path="/about" component={AboutUs} />
      <Route path="/contact" component={Contact} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/events" component={Events} />
      <Route path="/admission" component={Admission} />
      <Route path="/testimonials" component={Testimonials} />

      {/* Auth Pages */}
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />

      {/* Dashboard Pages */}
      <Route path="/dashboard/principal" component={PrincipalDashboard} />
      <Route path="/dashboard/student" component={StudentDashboard} />
      <Route path="/dashboard/parent" component={ParentDashboard} />
      <Route path="/dashboard/teacher" component={TeacherDashboard} />

      {/* 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
