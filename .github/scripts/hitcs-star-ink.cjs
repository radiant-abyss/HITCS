// 保留 Star History 的原始曲线与署名，按交接日期分色并补齐两行图例。
const fs = require('node:fs');
const handover = Date.parse('2026-10-21T00:00:00+08:00');
const newColor = '#005375';
const source = fs.readFileSync(process.argv[2], 'utf8');
function check(ok, message) { if (!ok) throw new Error(message); }
check(source.length<1500000 && source.startsWith('<svg ') && source.trimEnd().endsWith('</svg>'), '图表数据无效');
const tags = new Set(['svg','defs','style','filter','feTurbulence','feDisplacementMap','g','text','tspan','image','path','rect','clipPath','circle','title','desc']);
for (const m of source.matchAll(/<([^\/>\s]+)\b/g)) check(tags.has(m[1]), '请先复核上游 SVG 元素');
check(!/<!|<\?|\son\w+\s*=|@import|javascript\s*:|&#|xml:base|\\/.test(source), 'SVG 中含意外标记');
for (const m of source.matchAll(/\b(?:href|src)\s*=\s*(.)/gi))
  check(/^"data:image\/(?:png|jpeg);base64,/.test(source.slice(m.index+m[0].length-1)), '仅允许嵌入的位图');
for (const m of source.matchAll(/url\s*\(/gi))
  check(/^(?:#[\w-]+\)|data:application\/font-woff;(?:charset=utf-8;)?base64,)/i.test(source.slice(m.index+m[0].length)), '未知外部资源');

function attr(s,k) { return s.match(new RegExp('\\s'+k+'="([^"]*)"'))?.[1]; }
const axis=source.match(/<g\b[^>]*class="xaxis"[^>]*>(.*?)<\/g>/s)?.[1];
check(axis, '未找到时间轴');
const domain=axis.match(/<path\b[^>]*class="domain"[^>]*>/)?.[0];
const size=domain && attr(domain,'d')?.match(/^M(\.5|0)(?:\.5|[ ,]0)h([\d.]+)$/);
check(size, '横轴格式变化');
const offset=Number(size[1]), width=Number(size[2]);
// 时间刻度随图表的最新一天移动。减去 D3 轴线像素偏移，换算到曲线局部坐标。
const ticks=[];
for (const m of axis.matchAll(/<text\b[^>]*>(\d{4})<\/text>/g)) {
  const shift=attr(m[0],'transform')?.match(/^translate\(([\d.]+)/);
  if (shift) ticks.push({t:Date.UTC(Number(m[1]),0,1), x:Number(shift[1])-offset});
}
check(ticks.length>=2, '时间刻度不足，保留上次结果');
const a=ticks[0], b=ticks.at(-1);
const split=a.x+(b.x-a.x)*(handover-a.t)/(b.t-a.t);
check(b.t>a.t && b.x>a.x && split>0 && split<width, '交接日期超出时间轴');
const paths=source.match(/<path\b[^>]*class="xkcd-chart-xyline"[^>]*\/>/g);
check(paths?.length===1 && /(?:hitlittlezheng|radiant-abyss)\/hitcs/i.test(source), '预期为 HITCS 的单条曲线');
const path=paths[0], oldColor=attr(path,'stroke');
check(/^#[0-9a-f]{6}$/i.test(oldColor) && !source.includes('handoverInk'), '未知曲线样式');
// 只接受原站同名仓库的完整折线，拒绝错误页、空图或异常渲染。
const curve=attr(path,'d');
check(curve?.startsWith('M0 ') && curve.length>100 && /^[MmLlHhVvCcSsQqTtZz0-9.e ,+-]+$/.test(curve), '上游缺少完整走势');
const boundary=split.toFixed(5);
const paint='<clipPath id="handoverInkBefore"><rect x="-8" y="-8" width="'+(split+8).toFixed(5)+'" height="120%"/></clipPath>'
  +'<clipPath id="handoverInkAfter"><rect x="'+boundary+'" y="-8" width="'+(width-split+8).toFixed(5)+'" height="120%"/></clipPath>';
const after=path.replace('stroke="'+oldColor+'"','stroke="'+newColor+'"');
const series='<g clip-path="url(#handoverInkBefore)">'+path+'</g><g clip-path="url(#handoverInkAfter)">'+after+'</g>';
// 复用旧图例的字体、色块与手绘边框。在同一个框内把第二行留给现任维护者。
const legend = source.match(/(<rect\b[^>]*\/>)\s*(<g\b[^>]*>)\s*(<rect\b[^>]*\/>)\s*(<text\b[^>]*>(?:hitlittlezheng|radiant-abyss)\/hitcs<\/text>)\s*<\/g>/i);
check(legend && attr(legend[1],'transform')===attr(legend[2],'transform'), '未找到原图图例');
const [,frame,group,key,label]=legend;
const rowGap=23;
const h=Number(attr(frame,'height')), w=Number(attr(frame,'width'));
check(h>20 && h<55 && w>90 && key.includes('fill:'+oldColor), '图例结构已变更');
const box=frame.replace('height="'+h+'"','height="'+(h+rowGap)+'"')
    .replace('width="'+w+'"','width="'+Math.max(w,158)+'"');
const secondKey=key.replace('fill:'+oldColor,'fill:'+newColor);
const firstLabel=label.replace(/(?:hitlittlezheng|radiant-abyss)\/hitcs/i,'hitlittlezheng/hitcs');
const secondLabel=label.replace(/(?:hitlittlezheng|radiant-abyss)\/hitcs/i,'radiant-abyss/hitcs');
const rows=box+group+key+firstLabel+'<g transform="translate(0 '+rowGap+')">'+secondKey+secondLabel+'</g></g>';
const output=source.replace('</defs>',()=>paint+'</defs>').replace(path,()=>series).replace(legend[0],()=>rows);
check(output.includes(paint) && output.includes(series) && output.includes(rows) && output.includes('hitlittlezheng/hitcs') && output.includes('radiant-abyss/hitcs'), '曲线或图例更新失败');
fs.writeFileSync(process.argv[3],output,'utf8');
console.log('2026-10-21 CST',split.toFixed(3),'of',width,oldColor,'->',newColor);
