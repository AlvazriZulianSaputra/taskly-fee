import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // ← perbaiki import
import RoutePath from './RoutePath'; // atau langsung RoutePath kalau mau
import './index.css';
import { Toaster } from 'sonner';

createRoot(document.getElementById('root')!).render(
  // <React.StrictMode>  // optional, bisa dihapus kalau tidak perlu
    <BrowserRouter>
     <RoutePath /> 
     <Toaster />
    </BrowserRouter>
  // </React.StrictMode>
);