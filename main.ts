import*as fs from'fs'
let f=fs.readdirSync('/input')[0]
let r=fs.readFileSync('/input/'+f,'utf8').split('\n')
r.pop()
let k=s=>s.split('\t')[1].replace(/\d+/g,m=>m.padStart(99,'0'))
r=r.map(s=>[k(s),s]).sort((a,b)=>(a[0]>b[0])-(a[0]<b[0])).map(x=>x[1])
fs.writeFileSync('/output/'+f.slice(0,-2)+'out',r.join('\n')+'\n')
