import*as f from"fs";
let n=f.readdirSync("/input")[0],r=(f.readFileSync("/input/"+n)+"").split("\n");
r.pop();
f.writeFileSync("/output/"+n.replace(/in$/,"out"),r.map((s,i)=>s.split("\t")[1].replace(/\d+/g,m=>(m=m.replace(/^0+/,""),(m.length+"").padStart(2,0)+m))+"\t"+(i+1e5)).sort().map(s=>r[+s.slice(-5)]).join("\n")+"\n");
