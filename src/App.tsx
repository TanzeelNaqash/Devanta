import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';
import { ThemeProvider } from '@/components/theme-provider';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { useEffect } from 'react';
// Pages
import Home from '@/pages/home';
import Showcase from '@/pages/showcase';
import Pricing from '@/pages/pricing';
import Docs from '@/pages/docs';
import Blog from '@/pages/blog';
import BlogPost from '@/pages/blog-post';
import About from '@/pages/about';
import Contact from '@/pages/contact';
import PrivacyPolicy from '@/pages/privacy-policy';
import TermsOfService from '@/pages/terms-of-service';

const queryClient = new QueryClient();
export function ScrollToTop() {
  const [location] = useLocation();

  useEffect (() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [location]);

  return null;
}
function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/showcase" component={Showcase} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/docs" component={Docs} />
      <Route path="/blog" component={Blog} />
      <Route path="/blog/:slug" component={BlogPost} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/terms-of-service" component={TermsOfService} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <HelmetProvider>
      <Helmet>
        <title>Devanta — Custom Web Development Studio</title>
        <meta
          name="description"
          content="Devanta builds fast, custom websites from scratch for businesses — no bloated templates, honest pricing, realistic timelines."
        />
      </Helmet>
      <ScrollToTop/>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
              <Router />
            </WouterRouter>
            <Toaster />
          </TooltipProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;
