const KEY='tokenflow';
const CAS="local c=redis.call('GET',KEYS[1]) local r=0 if c then r=cjson.decode(c).rev end if r~=tonumber(ARGV[1]) then return 0 end redis.call('SET',KEYS[1],ARGV[2]) return 1";
async function redis(cmd){
 const url=process.env.KV_REST_API_URL||process.env.UPSTASH_REDIS_REST_URL,token=process.env.KV_REST_API_TOKEN||process.env.UPSTASH_REDIS_REST_TOKEN;
 const r=await fetch(url,{method:'POST',headers:{Authorization:'Bearer '+token},body:JSON.stringify(cmd)});
 const j=await r.json();if(j.error)throw new Error(j.error);return j.result}
const hide=p=>p&&{...p,name:undefined};
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 const staff=!!process.env.STAFF_PIN&&req.headers['x-pin']===process.env.STAFF_PIN;
 try{
  if(req.method==='GET'){const raw=await redis(['GET',KEY]);let s=raw?JSON.parse(raw):null;
   if(s&&!staff)s={...s,current:hide(s.current),queue:s.queue.map(hide)};
   return res.status(200).json({staff,state:s})}
  if(req.method!=='POST')return res.status(405).end();
  if(!staff)return res.status(401).json({error:'Wrong PIN'});
  const s=req.body;if(!s||!Array.isArray(s.queue)||!Number.isInteger(s.rev))return res.status(400).end();
  const saved=await redis(['EVAL',CAS,1,KEY,s.rev,JSON.stringify({...s,rev:s.rev+1})]);
  return saved?res.status(200).json({rev:s.rev+1}):res.status(409).json({error:'Conflict'})
 }catch(e){return res.status(500).json({error:'Database not available'})}}
