// Contest: tiny RLE solver, file or stdin mode (Node 22)
import{readFileSync,readdirSync,mkdirSync,writeFileSync,existsSync}from'node:fs';
const r=s=>s.replace(/(.)\1*/g,m=>m.length+m[0]);
const f=t=>{let[a,...b]=t.trim().split(/\s+/);return b.slice(0,+a).map(r).join('\n')+'\n'};
if(existsSync('/input')&&readdirSync('/input').some(x=>x.endsWith('.in'))){mkdirSync('/output',{recursive:true});for(let x of readdirSync('/input'))if(x.endsWith('.in'))writeFileSync('/output/'+x.replace(/\.in$/,'.out'),f(readFileSync('/input/'+x,'utf8')))}else process.stdout.write(f(readFileSync(0,'utf8')));
