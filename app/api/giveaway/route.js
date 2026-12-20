export async function POST(req){
 const key=process.env.GIVEAWAY_2027_KEY
 const fail=(error,status)=>Response.json({error},{status})
 if(!key || !process.env.GIVEAWAY_TERMS_URL || Date.now()>=Date.parse("2027-01-01T00:00:00+10:00")) return fail("Entries are closed.",403)
 if(!req.headers.get("content-type")?.startsWith("application/json") || Number(req.headers.get("content-length"))>4096) return fail("Invalid request.",400)
 try{
   const {business,email,code,consent}=await req.json()
   const ip=req.headers.get("x-vercel-forwarded-for") || req.headers.get("x-forwarded-for")?.split(",")[0] || "unknown"
   const r=await fetch("https://bluepeekdashboard.com.au/api/referrals/giveaway-2027",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+key},body:JSON.stringify({business,email,code,consent,ip}),signal:AbortSignal.timeout(10000),redirect:"error"})
   return Response.json(await r.json(),{status:r.status})
 }catch{return fail("Could not connect. Please try again.",503)}
}