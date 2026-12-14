import type {Metadata} from "next";
export const base = "https://creperie-rozell.bzh";
export const booking = process.env.NEXT_PUBLIC_ZENCHEF_URL || "https://bookings.zenchef.com/results?rid=rpid_V5BTW9TE&pid=1001";
export const privateEvents = process.env.NEXT_PUBLIC_ZENCHEF_PRIVATE_URL || "https://bookings.zenchef.com/privatisation?rid=rpid_V5BTW9TE&pid=1001";
export function seo(title:string,description:string,path:string,legal=false):Metadata {return {title,description,alternates:{canonical:path},openGraph:{title,description,url:path,siteName:"Rozell",locale:"fr_FR",type:"website",images:[{url:"/terrasse.webp",alt:"Terrasse de Rozell au Coz-Pors"}]},...(legal?{robots:{index:false,follow:true}}:{})};}
