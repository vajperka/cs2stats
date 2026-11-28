import Link from 'next/link';
import {Header} from './ui';
export default function NotFound(){return <><Header/><main className="premium-404"><div className="premium-404-grid" aria-hidden="true"/><div className="premium-404-content"><small>FRAG//INDEX / CONNECTION LOST</small><strong aria-hidden="true">404</strong><h1>Stránka mimo dosah</h1><p>Tato stránka neexistuje nebo byla přesunuta. Vrať se zpět do hry.</p><Link href="/">← Zpět na hlavní stránku</Link></div></main></>}
