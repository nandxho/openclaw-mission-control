import './globals.css';
import { AppShell } from '@/components/app-shell';
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang='en'><body className='bg-zinc-950 text-zinc-100'><AppShell>{children}</AppShell></body></html>}
