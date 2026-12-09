const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),file=path.join(root,'brief/index.html');
const html=fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n');
if(html.includes('https://benohanlon.md/benohanlon.md'))throw Error('Public recruiter copy and AI prompts must use https://benohanlon.md/ only. Do not reuse the internal profile-file URL from older drafts.');
const decode=s=>s.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'");
const inline=s=>decode(s.replace(/<strong>(.*?)<\/strong>/gs,'**$1**').replace(/<a\b[^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/gs,(_,href,text)=>'['+text.replace(/<[^>]*>/g,'')+']('+new URL(decode(href),'https://benohanlon.md/brief/').href+')').replace(/<[^>]*>/g,'')).trim();
const article=html.match(/<article>([\s\S]*?)<\/article>/)?.[1];
if(!article)throw Error('Brief article not found');
const blocks=[...article.matchAll(/<(h2|h3|p|blockquote|li)\b[^>]*>([\s\S]*?)<\/\1>/g)].map(([,tag,content])=>{const text=inline(tag==='li'?content.replace(/<\/p>\s*<p\b[^>]*>/g,'\n\n  '):content);return text?({h2:'## ',h3:'### ',blockquote:'> ',li:'- '}[tag]||'')+text:'';}).filter(Boolean);
const title=inline(html.match(/<h1[^>]*>(.*?)<\/h1>/s)[1]);
const dek=inline(html.match(/<p class="dek">(.*?)<\/p>/s)[1]);
const label=inline(html.match(/<p class="kicker">(.*?)<\/p>/s)[1]);
const markdown='# '+title+'\n\n'+dek+'\n\n'+label+'\n\n'+blocks.join('\n\n')+'\n';
const output=path.join(root,'brief/brief.md');
if(process.argv.includes('--check')){if(!fs.existsSync(output)||fs.readFileSync(output,'utf8').replace(/\r\n/g,'\n')!==markdown)throw Error('brief/brief.md is out of sync; run node scripts/build-brief.cjs');console.log('Brief HTML/Markdown parity passed.');}
else{fs.writeFileSync(output,markdown);console.log('Generated brief/brief.md from brief/index.html.');}

