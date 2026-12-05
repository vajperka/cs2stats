import MaintenanceGate from './maintenance-gate';
import VisitTracker from './visit-tracker';
import Premium from './premium';
import Enhancements from './enhancements';
import './style.css';
import './mobile178.css';
import './admin180.css';
import './preview185.css';
import './legacy186.css';
import './overview190.css';
import './visual193.css';
import './nav194.css';
const description='Česká CS2 analytická platforma. FACEIT statistiky, ELO historie, zápasy a analýza hráčů.';
export const metadata={metadataBase:new URL('https://cs2stats-cz.vercel.app'),title:'FRAG//INDEX | FACEIT statistiky',description,icons:{icon:'/favicon-v81.png',apple:'/favicon-v81.png'},openGraph:{type:'website',locale:'cs_CZ',siteName:'FRAG//INDEX',title:'FRAG//INDEX | FACEIT statistiky',description,images:[{url:'/og-v81.jpg',width:1200,height:630,alt:'FRAG//INDEX – CS2 FACEIT Analytics'}]},twitter:{card:'summary_large_image',title:'FRAG//INDEX | FACEIT statistiky',description,images:['/og-v81.jpg']}};
export default function Layout({children}){return <html lang="cs"><body><MaintenanceGate>{children}<VisitTracker/></MaintenanceGate><Enhancements/><Premium/></body></html>}
