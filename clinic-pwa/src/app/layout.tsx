import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'
export const metadata:Metadata={title:'Clinic scheduling reviewer',description:'Fictional scheduling exercise only',robots:{index:false,follow:false}}
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body><header><Link href="/">Clinic scheduling lab</Link><nav><Link href="/book">Practice selection</Link><Link href="/contact">Contact status</Link></nav></header><main><aside role="note"><strong>Offline fictional reviewer only.</strong> Not a real clinic or booking service. Do not enter personal or medical information. No medical advice, patient records, booking, messaging, payments or live availability.</aside>{children}</main><footer>Training prototype. Real clinic authorization and production controls have not been established.</footer></body></html>
}
