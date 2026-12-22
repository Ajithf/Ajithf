import type {Metadata} from 'next';
import './globals.css';
const origin = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : 'http://localhost:3000');
export const metadata: Metadata = {
 metadataBase:new URL(origin),
 title:'Ajith Francis Santhiyagu — Beyond Intelligence',
 description:'Explore Ajith Francis Santhiyagu’s portfolio across artificial intelligence, software development and financial intelligence. Two documented machine-learning projects and an interactive 3D experience.',
 keywords:['Ajith Francis Santhiyagu','Applied AI','Machine learning','Financial intelligence','Data analysis','Portfolio'],
 openGraph:{title:'Ajith — Beyond Intelligence',description:'Applied AI × Financial Intelligence. Explore the interactive portfolio.',type:'website'},
 robots:{index:true,follow:true},
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body>{children}</body></html>;
}
