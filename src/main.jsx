import { ViteReactSSG } from 'vite-react-ssg';
import { routes } from './App';
import './styles/tokens.css';
import './styles/global.css';
import './styles/pages.css';
import './styles/mobile.css';

// AuthProvider + ToastProvider are wrapped around every route via the
// pathless root route in App.jsx (RootProviders), not here — that's the
// standard react-router v6.4+ data-router way to wrap context providers
// around the whole tree, and it keeps them available during SSG render
// too (AuthProvider itself no-ops without a browser `window`).
export const createRoot = ViteReactSSG({ routes });
