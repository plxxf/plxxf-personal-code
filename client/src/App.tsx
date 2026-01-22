import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Links from "./pages/Links";
import Books from "./pages/Books";
import BookDetail from "./pages/BookDetail";
import Projects from "./pages/Projects";
import Photos from "./pages/Photos";
import Weeks from "./pages/Weeks";
import Now from "./pages/Now";
import StorageDemo from "./pages/StorageDemo";
function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/blog" component={Blog} />
      <Route path="/blog/:slug" component={BlogPost} />
      <Route path="/links" component={Links} />
      <Route path="/books" component={Books} />
      <Route path={"/books/:slug"} component={BookDetail} />
      <Route path="/projects" component={Projects} />
      <Route path="/photos" component={Photos} />
      <Route path="/weeks" component={Weeks} />
      <Route path="/now" component={Now} />
      <Route path="/storage-demo" component={StorageDemo} />
      
      {/* Fallback for sub-routes like /blog/:slug to just show the main page for now or 404 */}
      <Route path="/blog/:slug" component={Blog} /> 
      
      <Route path="/404" component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider defaultLanguage="en">
        <ThemeProvider defaultTheme="light" switchable>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}

export default App;
