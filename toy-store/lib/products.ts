import { adminDb } from "@/lib/supabase";
import type { Product } from "@/lib/types";
export async function getProducts():Promise<Product[]> {
 try { const {data,error}=await adminDb().from("products").select("*").eq("active",true).order("created_at",{ascending:false}); if(error) throw error; return (data||[]) as Product[]; }
 catch { return demoProducts; }
}
export const demoProducts:Product[]=[
{id:"demo-1",name:"Rainbow Building Blocks",slug:"rainbow-building-blocks",description:"A colorful, creative building set made for hours of imaginative play.",price_cents:2499,compare_at_cents:2999,image_url:"https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=900",category:"Building & STEM",stock:24,featured:true,active:true},
{id:"demo-2",name:"Plush Teddy Bear",slug:"plush-teddy-bear",description:"A soft, cuddly companion for little adventures and bedtime stories.",price_cents:1899,compare_at_cents:null,image_url:"https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=900",category:"Plush & Dolls",stock:18,featured:true,active:true},
{id:"demo-3",name:"Creative Art Kit",slug:"creative-art-kit",description:"Everything young creators need to draw, color and make something wonderful.",price_cents:3299,compare_at_cents:3799,image_url:"https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=900",category:"Arts & Crafts",stock:12,featured:true,active:true},
{id:"demo-4",name:"Racing Car Set",slug:"racing-car-set",description:"Fast-paced pretend racing fun with a bright, durable toy car.",price_cents:1599,compare_at_cents:null,image_url:"https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=900",category:"Vehicles",stock:31,featured:false,active:true},
{id:"demo-5",name:"Junior Science Lab",slug:"junior-science-lab",description:"Hands-on experiments that make curiosity and discovery exciting.",price_cents:3999,compare_at_cents:null,image_url:"https://images.unsplash.com/photo-1560785496-3c9d27877182?w=900",category:"Building & STEM",stock:9,featured:false,active:true},
{id:"demo-6",name:"Dinosaur Adventure Figure",slug:"dinosaur-adventure-figure",description:"Bring prehistoric adventures to life with this detailed dinosaur figure.",price_cents:1299,compare_at_cents:null,image_url:"https://images.unsplash.com/photo-1606206873764-fd15e242df52?w=900",category:"Figures & Playsets",stock:40,featured:false,active:true}
];