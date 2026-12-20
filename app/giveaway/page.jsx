import Campaign from "./Campaign"
export const metadata={title:"BluePeek Client Giveaway 2027",robots:{index:false,follow:false},alternates:{canonical:"/giveaway"}}
export const dynamic="force-dynamic"
export default function Page(){
 return <Campaign enabled={!!process.env.GIVEAWAY_2027_KEY && !!process.env.GIVEAWAY_TERMS_URL} terms={process.env.GIVEAWAY_TERMS_URL} video={process.env.GIVEAWAY_VIDEO_URL}/>
}