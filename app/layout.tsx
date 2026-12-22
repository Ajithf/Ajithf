import type {Metadata} from 'next';
import './globals.css';
const origin = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : 'http://localhost:3000');
export const metadata: Metadata = {
 metadataBase:new URL(origin),
 title:'Ajith Francis Santhiyagu — The Intelligence Universe',
 description:'Explore Ajith Francis Santhiyagu’s portfolio across artificial intelligence, software development and financial intelligence. Two documented machine-learning projects and an interactive 3D experience.',
 keywords:['Ajith Francis Santhiyagu','Applied AI','Machine learning','Financial intelligence','Data analysis','Portfolio'],
 openGraph:{title:'Ajith — The Intelligence Universe',description:'Applied AI × Financial Intelligence. Explore the interactive AI and data science research universe.',type:'website'},
 robots:{index:process.env.PUBLIC_PORTFOLIO_APPROVED==='true',follow:process.env.PUBLIC_PORTFOLIO_APPROVED==='true'},
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body>{children}</body></html>;
}
