import { Toaster } from "@/components/ui/sonner";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Redirect, Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { CookieConsent } from "./components/CookieConsent";
import { EzoicConsentDisclosure } from "./components/EzoicConsentDisclosure";
import Home from "./pages/Home";
import EditorApp from "./pages/EditorApp";
import Files from "./pages/Files";
import Documentation from "./pages/Documentation";
import Tutorials from "./pages/Tutorials";
import Blog from "./pages/Blog";
import Support from "./pages/Support";
import Sponsor from "./pages/Sponsor";
import Pricing from "./pages/Pricing";
import Templates from "./pages/Templates";
import Collaboration from "./pages/Collaboration";
import Deployment from "./pages/Deployment";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CompleteRegistration from "./pages/CompleteRegistration";
import AccessLink from "./pages/AccessLink";
import { PrivacyPolicy, TermsOfService, CookiePolicy, ContactPage } from "./pages/LegalPages";
import ProfilePage from "./pages/ProfilePage";
import TemplateMarketplace from "./pages/TemplateMarketplace";
import DeveloperMarketplace from "./pages/DeveloperMarketplace";
import PortalExplorer from "./pages/PortalExplorer";
import RemoteSensing from "./pages/RemoteSensing";
import MlStudio from "./pages/MlStudio";
import DataReality, {
  PersonalDataCity,
  PoliticalDataCityExample,
} from "./pages/DataReality";
import LogicGames from "./pages/LogicGames";
import AdvancedLogicGame from "./pages/AdvancedLogicGame";
import ChessGame from "./pages/ChessGame";
import SchoolProgram from "./pages/SchoolProgram";
import YoungProfessionalsPath from "./pages/YoungProfessionalsPath";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { httpBatchLink } from "@trpc/client";
import { trpc } from "./lib/trpc";
import { useState, useEffect } from "react";
import superjson from 'superjson';
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ProjectProvider } from "@/contexts/ProjectContext";
import { GlobalNavbar } from "@/components/GlobalNavbar";
import { AppFooter } from "@/components/AppFooter";
import { PromoBox } from '@/components/PromoBox';
import { useLocation } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import { publicHomeCopy } from '@/lib/publicHomeCopy';
import { siteShellCopy } from '@/lib/siteShellCopy';
import { translations } from '@/lib/i18n';
import { BetaNotice } from '@/components/BetaNotice';
import { PUBLIC_SEO, Seo } from "@/components/Seo";
import { AffiliatePartnerStrip } from "@/components/AffiliatePartnerStrip";

// Initialize i18n
import './lib/i18n';

function Router() {
  const [location] = useLocation();
  const { language } = useLanguage();
  const seoKey = location.startsWith("/pricing/") ? "/pricing" : location;
  const seo = PUBLIC_SEO[seoKey];
  const homeCopy = publicHomeCopy[language] ?? publicHomeCopy.en;
  const isPrivate = ["/editor", "/dashboard", "/profile", "/files", "/login", "/register", "/access", "/complete-registration", "/marketplace/developer", "/marketplace/demo"].some(path => location === path || location.startsWith(`${path}/`));
  const currentTranslations = translations[language] ?? translations.en;
  const currentShellCopy = siteShellCopy[language] ?? siteShellCopy.en;
  const routeTitle = location.startsWith("/editor") ? currentTranslations.editor
    : location.startsWith("/dashboard") ? currentTranslations.dashboard
      : location.startsWith("/profile") ? currentTranslations.profile
        : location.startsWith("/files") ? currentTranslations.files
          : location.startsWith("/login") || location.startsWith("/access") ? currentTranslations.login
            : location.startsWith("/register") || location.startsWith("/complete-registration") ? currentTranslations.register
              : location.startsWith("/marketplace/developer") || location.startsWith("/marketplace/demo") ? currentTranslations.templateMarketplace
                : location === "/analysis/portals" ? (language === "it" ? "Analisi dati" : "Data analysis")
                  : location === "/analysis/remote-sensing" ? (language === "it" ? "Telerilevamento e Machine Learning" : "Remote sensing & Machine Learning")
                    : location === "/analysis/ml-studio" ? (language === "it" ? "ML Studio" : "ML Studio")
                      : location === "/pausa-mentale" || location === "/giochi-logica" ? (language === "it" ? "Pausa mentale" : "Mind break")
                        : location === "/sfida-logica-avanzata" ? (language === "it" ? "Enigma: sfida avanzata" : "Enigma: advanced challenge")
                          : location === "/scacchi" ? (language === "it" ? "Scacchi contro IA" : "Chess vs AI")
                            : location === "/risorse/percorso-giovani" ? (language === "it" ? "Percorso per giovani · Tatik.space" : "Learning path for young people · Tatik.space")
                      : location === "/analysis/data-city-3d" ? "Data City 3D"
                        : location === "/analysis/data-reality/parties" ? (language === "it" ? "Gruppi parlamentari · esempio Data City 3D" : "Parliamentary groups · Data City 3D example")
                          : location === "/analysis/data-reality" ? (language === "it" ? "Violenza domestica · esempio Data City 3D" : "Domestic violence · Data City 3D example")
                : currentShellCopy.notFoundTitle;
  const fallbackSeo = {
    title: `${routeTitle} | Tatik.space`,
    description: isPrivate ? currentTranslations.mustBeAuthenticatedToAccess : currentShellCopy.notFoundMessage,
    noIndex: true,
  };
  const shouldNoIndex = isPrivate || location === "/analysis/data-city-3d" || location === "/analysis/data-reality/parties" || !seo || Boolean(seo.noIndex);
  return (
    <>
      <Seo
        {...(seo ?? fallbackSeo)}
        {...(seoKey === "/" ? { title: homeCopy.seoTitle, description: homeCopy.seoDescription } : {})}
        path={location}
        language={language}
        noIndex={shouldNoIndex}
      />
      <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/editor"} component={EditorApp} />
      <Route path={"/dashboard"} component={EditorApp} />
      <Route path={"/login"} component={Login} />
      <Route path={"/register"} component={Register} />
      <Route path={"/complete-registration"} component={CompleteRegistration} />
      <Route path={"/access"} component={AccessLink} />
      <Route path={"/profile"} component={ProfilePage} />
      <Route path={"/marketplace"} component={TemplateMarketplace} />
      <Route path={"/schools"} component={SchoolProgram} />
      <Route path={"/pausa-mentale"} component={LogicGames} />
      <Route path={"/risorse/percorso-giovani"} component={YoungProfessionalsPath} />
      <Route path={"/pausa-mentale/percorso"}>
        <Redirect to="/risorse/percorso-giovani" />
      </Route>
      <Route path={"/marketplace/developer"} component={DeveloperMarketplace} />
      <Route path={"/analysis/portals"} component={PortalExplorer} />
      <Route path={"/analysis/remote-sensing"} component={RemoteSensing} />
      <Route path={"/analysis/ml-studio"} component={MlStudio} />
      <Route path={"/analysis/data-city-3d"} component={PersonalDataCity} />
      <Route path={"/analysis/data-reality/parties"} component={PoliticalDataCityExample} />
      <Route path={"/analysis/data-reality"} component={DataReality} />
      <Route path={"/pausa-mentale"} component={LogicGames} />
      <Route path={"/giochi-logica"} component={LogicGames} />
      <Route path={"/sfida-logica-avanzata"} component={AdvancedLogicGame} />
      <Route path={"/scacchi"} component={ChessGame} />
      <Route path={"/files"} component={Files} />
      <Route path={"/templates"} component={Templates} />
      <Route path={"/collaboration"} component={Collaboration} />
      <Route path={"/deployment"} component={Deployment} />
      <Route path={"/documentation"} component={Documentation} />
      <Route path={"/tutorials"} component={Tutorials} />
      <Route path={"/blog"} component={Blog} />
      <Route path={"/support"} component={Support} />
      <Route path={"/sponsor"} component={Sponsor} />
      <Route path={"/pricing"} component={Pricing} />
      <Route path={"/pricing/free"} component={Pricing} />
      <Route path={"/pricing/pro"} component={Pricing} />
      <Route path={"/pricing/enterprise"} component={Pricing} />
      <Route path={"/privacy"} component={PrivacyPolicy} />
      <Route path={"/terms"} component={TermsOfService} />
      <Route path={"/cookies"} component={CookiePolicy} />
      <Route path={"/contact"} component={ContactPage} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
      </Switch>
    </>
  );
}

function BetaNoticeWrapper() {
  const [location] = useLocation();
  if (location.startsWith('/editor') || location.startsWith('/dashboard')) {
    return null;
  }
  return <BetaNotice />;
}

function PromoPlacement() {
  const [location] = useLocation();
  const targets = ['/documentation', '/tutorials', '/blog', '/support'];

  if (!targets.includes(location)) return null;

  return (
    <div className="w-full">
      <PromoBox trialDaysLeft={60} />
    </div>
  );
}

function App() {
  const [queryClient] = useState(() => new QueryClient());
  const [trpcClient] = useState(() => {
    // Determine primary API URL based on environment
    let primaryUrl: string;
    let fallbackUrl: string = '/api/trpc'; // Always have fallback to relative path

    if (typeof window !== 'undefined') {
      // Use relative path for all production deployments (Vercel, etc.)
      // In development/localhost, use relative path for Vite proxy
      if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        primaryUrl = '/api/trpc'; // Vite dev server proxy
        fallbackUrl = primaryUrl;
      } else {
        // Production: use relative path (works with Vercel, custom domains, etc.)
        primaryUrl = '/api/trpc';
        fallbackUrl = primaryUrl;
      }
    } else {
      primaryUrl = '/api/trpc';
      fallbackUrl = primaryUrl;
    }

    // Custom fetch handler
    const customFetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
      const url = typeof input === 'string' ? input : input.toString();

      if (!url) {
        throw new Error('[tRPC] No URL provided to fetch');
      }

      console.log('[tRPC] Fetching:', url);

      const response = await fetch(input, {
        ...init,
        credentials: 'include',
      });

      console.log('[tRPC] Response:', url, response.status);

      const errorResponse = (message: string) => {
        const batchPath = new URL(url, window.location.origin).pathname.split('/').pop() || '';
        const procedurePaths = batchPath.split(',').filter(Boolean);
        const paths = procedurePaths.length > 0 ? procedurePaths : [undefined];
        const result = paths.map((path) => ({
          error: superjson.serialize({
            message,
            code: -32603,
            data: {
              code: 'INTERNAL_SERVER_ERROR',
              httpStatus: response.status,
              ...(path ? { path } : {}),
            },
          }),
        }));
        return new Response(JSON.stringify(result), {
          status: response.status,
          statusText: response.statusText,
          headers: { 'content-type': 'application/json' },
        });
      };
      const contentType = response.headers.get('content-type') || '';
      if (!contentType.toLowerCase().includes('json')) {
        const message = response.status >= 500
          ? 'Il server non è al momento disponibile. Riprova tra poco.'
          : `Risposta non valida dal server (HTTP ${response.status}).`;
        console.error('[tRPC] Il server ha restituito una risposta non JSON.');
        return errorResponse(message);
      }

      try {
        await response.clone().json();
      } catch {
        const message = response.status >= 500
          ? 'Il server non è al momento disponibile. Riprova tra poco.'
          : `Risposta JSON non valida dal server (HTTP ${response.status}).`;
        console.error('[tRPC] Il server ha restituito JSON non valido.');
        return errorResponse(message);
      }

      return response;
    };

    const batchOptions: any = {
      url: primaryUrl,
      transformer: superjson,
      fetch: customFetch,
      // Ensure queries use GET so the server treats them as read-only queries
      // and doesn't reject POST requests for query procedures.
      useGETForQueries: true,
    };

    return trpc.createClient({
      links: [httpBatchLink(batchOptions as any)],
    });
  });

  // Load theme preference from localStorage on app mount
  useEffect(() => {
    const storedTheme = localStorage.getItem('theme') as 'light' | 'dark' | 'system' | null;
    const html = document.documentElement;

    console.log('[App Mount] storedTheme from localStorage:', storedTheme);

    if (storedTheme === 'light') {
      html.classList.remove('dark');
      console.log('[App Mount] Applied light theme');
    } else if (storedTheme === 'dark') {
      html.classList.add('dark');
      console.log('[App Mount] Applied dark theme');
    } else {
      // Default to dark if no preference stored
      html.classList.add('dark');
      console.log('[App Mount] Applied default dark theme');
    }
  }, []);

  return (
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>
        <ErrorBoundary>
          <ThemeProvider
            defaultTheme="dark"
          >
            <LanguageProvider>
              <ProjectProvider>
                <TooltipProvider>
                  <Toaster />
                  <GlobalNavbar />
                  <div className="site-content pt-16 min-h-screen">
                    <Router />
                    {/* show beta banner on all pages except editor/dashboard */}
                    <BetaNoticeWrapper />
                  </div>

                  {/* Promo banner placed above the global footer for selected pages */}
                  <PromoPlacement />

                  <AffiliatePartnerStrip />
                  <AppFooter />
                  <EzoicConsentDisclosure />
                  <CookieConsent />
                  <GoogleAnalytics />
                </TooltipProvider>
              </ProjectProvider>
            </LanguageProvider>
          </ThemeProvider>
        </ErrorBoundary>
      </QueryClientProvider>
    </trpc.Provider>
  );
}

export default App;
