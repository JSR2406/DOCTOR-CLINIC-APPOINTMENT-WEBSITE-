import type {NextConfig} from 'next'
const config:NextConfig={reactStrictMode:true,images:{unoptimized:true},async headers(){return [{source:'/:path*',headers:[
{key:'Referrer-Policy',value:'no-referrer'},
{key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=(), payment=()'},
{key:'X-Content-Type-Options',value:'nosniff'},
{key:'X-Robots-Tag',value:'noindex, nofollow'},
{key:'Content-Security-Policy',value:"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'none'; base-uri 'self'"}
]}]}}
export default config
