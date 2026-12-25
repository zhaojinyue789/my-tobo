import hbSDK from "@heybox/hb-sdk";

const questions=[
{t:"当别人想和我进行更深层的情感交流时，我有时会本能地想把话题带开。",f:0,d:"a"},
{t:"即使关系很亲近，我也倾向于把真正困扰自己的事留给自己处理。",f:1,d:"a"},
{t:"当一段关系变得非常亲密时，我会下意识地拉开一点距离。",f:2,d:"a"},
{t:"我能比较自然地向信任的人表达脆弱，不太担心因此被看轻。",f:0,d:"a",r:1},
{t:"遇到困难时，我通常不太愿意向亲近的人求助，即使对方愿意帮忙。",f:1,d:"a"},
{t:"发生矛盾后，我更倾向于暂时切断交流，而不是一起把感受说清楚。",f:2,d:"a"},
{t:"我愿意让重要的人知道真实的我，包括不够体面的一面。",f:0,d:"a",r:1},
{t:"比起依靠别人，我更习惯凡事靠自己，并且对依赖他人感到不自在。",f:1,d:"a"},
{t:"当别人对我表现出很多需要和依赖时，我容易感到压力。",f:2,d:"a"},
{t:"即使我和某个人意见不同，也能在保持亲近的同时表达不同看法。",f:0,d:"a",r:1},
{t:"我很少主动向亲近的人透露自己内心深处的担忧或不安。",f:0,d:"a"},
{t:"我会因为不想显得需要别人，而刻意压下求助或靠近的冲动。",f:1,d:"a"},
{t:"当重要的人回复变慢或态度变淡时，我容易担心自己不再重要。",f:3,d:"x"},
{t:"关系中出现一点不确定，我就可能反复琢磨对方是不是想疏远我。",f:4,d:"x"},
{t:"我常担心自己投入的感情比对方更多。",f:3,d:"x"},
{t:"即使对方一段时间没有联系我，我通常也能安心做自己的事。",f:4,d:"x",r:1},
{t:"我需要从重要的人那里得到比较明确的回应，才能确定关系没有问题。",f:4,d:"x"},
{t:"想到被亲近的人抛下或替代，我会感到明显的不安。",f:3,d:"x"},
{t:"当对方情绪低落或不太热情时，我容易把原因归结为自己做错了什么。",f:4,d:"x"},
{t:"我能接受亲近的人有自己的生活，不会因为联系减少就立刻怀疑关系。",f:3,d:"x",r:1},
{t:"我有时会通过反复确认、试探或追问，来缓解关系中的不确定感。",f:4,d:"x"},
{t:"即使一段关系总体稳定，我仍可能担心它会突然结束。",f:3,d:"x"},
{t:"我可以直接表达自己需要陪伴，而不必先担心对方会嫌我麻烦。",f:4,d:"x",r:1},
{t:"当关系出现距离时，我会很难集中注意力，直到重新得到对方的回应。",f:3,d:"x"},
{t:"我能在亲密关系中保留自己的空间，也允许对方拥有独立空间。",f:2,d:"a",r:1},
{t:"当别人试图安慰我时，我常常觉得不自在，甚至想尽快结束谈话。",f:0,d:"a"},
{t:"我有时会故意表现得不在乎，以免让别人看出我其实很在意这段关系。",f:2,d:"a"},
{t:"当我表达需求后没有立刻得到回应，我会提醒自己不需要任何人的安慰，尽量独自处理。",f:1,d:"a"},
{t:"当关系让我感到不安时，我有时会刻意减少联系，让自己重新获得掌控感。",f:2,d:"a"},
{t:"关系紧张时，我会倾向于独自消化情绪，等自己完全平静后才考虑沟通。",f:2,d:"a"}
];
const facets=[{name:"情感开放与亲密",desc:"表达真实感受、允许他人看见脆弱",ids:[0,3,6,9,10,25],d:"a"},{name:"自我依赖与求助",desc:"接受支持、在关系中适度依靠他人",ids:[1,4,7,11,24,27],d:"a"},{name:"关系中的退缩",desc:"面对亲密、冲突或需求时的抽离倾向",ids:[2,5,8,26,28,29],d:"a"},{name:"被抛弃与拒绝担忧",desc:"对关系失去、被替代或不被重视的担心",ids:[12,14,17,19,21,23],d:"x"},{name:"确认需求与不确定敏感",desc:"对回应、关系信号和安抚的需要",ids:[13,15,16,18,20,22],d:"x"}];
const labels=["非常不同意","比较不同意","说不清 / 一般","比较同意","非常同意"];
let answers=Array(30).fill(0),idx=0;const $=id=>document.getElementById(id);
function refreshSaveButton(state=hbSDK.getHandshakeState()){const button=$("saveImage");if(!button)return;const ready=state?.status==="ready";button.disabled=!ready;button.textContent=ready?"保存图片":state?.status==="failed"?"小黑盒连接失败":"等待小黑盒连接…"}
refreshSaveButton();
hbSDK.onHandshakeStateChange(refreshSaveButton);
function show(id){["home","quiz","results"].forEach(x=>$(x).classList.toggle("hidden",x!==id));window.scrollTo({top:0,behavior:"smooth"})}
function renderQ(){let q=questions[idx];$("counter").textContent=String(idx+1).padStart(2,"0")+" / 30";$("pct").textContent=Math.round((idx+1)/30*100)+"%";$("progress").style.width=(idx+1)/30*100+"%";$("facetname").textContent=facets[q.f].name;$("question").textContent=q.t;$("choices").innerHTML=labels.map((l,i)=>'<button class="choice '+(answers[idx]===i+1?"selected":"")+'" data-v="'+(i+1)+'"><strong>'+(i+1)+'</strong>'+l+'</button>').join("");document.querySelectorAll(".choice").forEach(b=>b.onclick=()=>{answers[idx]=+b.dataset.v;renderQ();$("hint").textContent="已选择："+labels[answers[idx]-1]});$("prev").disabled=idx===0;$("next").textContent=idx===29?"查看我的结果 →":"下一题 →";$("hint").textContent=answers[idx]?"已选择："+labels[answers[idx]-1]:"选择最符合你通常状态的一项"}
function score(ids){return ids.reduce((s,i)=>s+(questions[i].r?6-answers[i]:answers[i]),0)/ids.length}
function norm(x){return Math.round((x-1)/4*100)}
function result(){let av=norm(score(questions.map((q,i)=>q.d==="a"?i:-1).filter(i=>i>=0))),an=norm(score(questions.map((q,i)=>q.d==="x"?i:-1).filter(i=>i>=0)));let highA=av>=50,highX=an>=50;let title=highA?(highX?"恐惧回避倾向":"疏离回避倾向"):(highX?"焦虑倾向":"相对安全型倾向");let desc=highA?(highX?"你可能同时渴望亲近、又对亲密感到警惕。当关系变得重要时，靠近与后退可能交替出现。":"你可能更习惯依靠自己，并在情感压力或亲密需求升高时拉开距离。独立本身不是问题，值得留意的是这种距离是否让你难以获得想要的支持。"):(highX?"你通常愿意亲近他人，但对关系中的不确定比较敏感，容易担心失去连接或需要更多确认。":"你在亲密和独立之间可能相对灵活，通常能够信任关系，也保有自己的空间。");$("profile").textContent=title;$("summary").textContent=desc;$("avoidScore").textContent=av;$("anxScore").textContent=an;$("avoidBar").style.width=av+"%";$("anxBar").style.width=an+"%";$("avoidLevel").textContent=av>=65?"回避倾向较明显":av>=50?"回避倾向偏高":"回避倾向较低";$("anxLevel").textContent=an>=65?"焦虑倾向较明显":an>=50?"焦虑倾向偏高":"焦虑倾向较低";$("point").style.left=av+"%";$("point").style.bottom=an+"%";
let facetScores=facets.map(f=>({name:f.name,desc:f.desc,value:norm(score(f.ids))}));$("facets").innerHTML=facetScores.map(f=>'<div class="facet-row"><div class="facet-head"><span>'+f.name+' <small style="color:#9a9d96">· '+f.desc+'</small></span><span>'+f.value+'</span></div><div class="meter"><i style="width:'+f.value+'%"></i></div></div>').join("");
let meaning=highA?(highX?"你可能在关系里经历一种拉扯：很在意对方，却又担心暴露需要会带来受伤。退缩有时是保护自己的方式，但它也可能让对方难以理解你真正的期待。":"你可能更重视自主、个人空间和情绪自理。需要留意的是：你是在主动选择独处，还是在不安时自动切断连接？"):(highX?"你可能很重视关系，也比较容易捕捉细微变化。敏感让你在意他人，但当不确定感变强时，也可能让你过度解读信号。":"你可能较能在亲近与自主之间切换。安全感不是从不焦虑，而是即使出现波动，也有能力沟通和修复。");$("meaning").innerHTML='<p>'+meaning+'</p><p>这不是固定人格。依恋模式可能因关系对象、关系阶段和生活压力而变化。同一个人在家人、朋友和伴侣关系里，也可能呈现不同状态。</p>';
let practice=highA?(highX?["在想要撤退或反复确认时，先给情绪命名：我现在是害怕被拒绝，还是害怕失去控制？","尝试用一句具体请求代替试探，例如：我有点不安，今晚能聊十分钟吗？","从低风险的小事开始练习表达需要，不必一次性袒露所有脆弱。"]:["区分边界与防御：我是真的需要空间，还是担心依赖别人会让我受伤？","练习在安全的人面前提出一个小请求，观察对方是否能回应。","冲突后约定一个重新沟通的时间，避免沉默变成长期断联。"]):(highX?["把观察到的事实与脑中的推测分开写下来，避免把延迟回复直接等同于拒绝。","直接表达需要，而不是通过冷淡、试探或连续追问来获得确认。","建立关系之外的稳定支点：朋友、兴趣、日常安排和自我安抚。"]:["继续保持清晰表达和相互尊重的边界。","关系出现波动时，允许自己有情绪，不必要求自己永远冷静。","定期检查：这段关系是否也在回应我的需求？安全感应该是双向的。"]);$("practice").innerHTML='<ul>'+practice.map(x=>"<li>"+x+"</li>").join("")+"</ul>";window.resultData={title,desc,av,an,facets:facetScores,meaning,practice};}
$("start").onclick=()=>{idx=0;answers=Array(30).fill(0);show("quiz");renderQ()};$("prev").onclick=()=>{if(idx>0){idx--;renderQ()}};$("next").onclick=()=>{if(!answers[idx]){$("hint").textContent="请先选择一个答案";return}if(idx<29){idx++;renderQ()}else{result();show("results")}};$("again").onclick=()=>show("home");
function wrapCanvasText(ctx,text,x,y,maxWidth,lineHeight,maxLines){let line="",lines=[];for(const ch of text){if(ctx.measureText(line+ch).width>maxWidth&&line){lines.push(line);line=ch}else line+=ch}if(line)lines.push(line);lines.slice(0,maxLines).forEach((s,i)=>ctx.fillText(s,x,y+i*lineHeight));return y+Math.min(lines.length,maxLines)*lineHeight}
let analysisImageBlob=null,analysisImageUrl=null;
async function makeAnalysisImage(){const d=window.resultData;if(!d)return;const button=$("copy");button.disabled=true;button.textContent="正在生成…";const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d");canvas.width=1080;canvas.height=1440;ctx.fillStyle="#f5f2ec";ctx.fillRect(0,0,1080,1440);
ctx.fillStyle="#536c5c";ctx.font="700 24px sans-serif";ctx.fillText("CLOSENESS / 靠近的方式",76,82);ctx.fillStyle="#a17c62";ctx.font="600 17px sans-serif";ctx.fillText("ADULT ATTACHMENT SELF-REFLECTION",76,132);ctx.fillStyle="#252c2a";ctx.font="500 62px sans-serif";ctx.fillText("你的关系模式",76,218);
ctx.fillStyle="#536c5c";ctx.beginPath();ctx.roundRect(76,260,928,118,22);ctx.fill();ctx.fillStyle="#fffefa";ctx.font="600 42px sans-serif";ctx.fillText(d.title,112,333);
ctx.fillStyle="#5f6961";ctx.font="25px sans-serif";wrapCanvasText(ctx,d.desc,80,430,900,43,3);
function card(x,label,val,color){ctx.fillStyle="#fffefa";ctx.beginPath();ctx.roundRect(x,570,444,180,22);ctx.fill();ctx.fillStyle="#707970";ctx.font="22px sans-serif";ctx.fillText(label,x+30,615);ctx.fillStyle="#252c2a";ctx.font="700 58px sans-serif";ctx.fillText(val+"/100",x+30,688);ctx.fillStyle="#e9e7df";ctx.beginPath();ctx.roundRect(x+30,710,384,12,8);ctx.fill();ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x+30,710,384*val/100,12,8);ctx.fill()}
card(76,"依恋回避 · AVOIDANCE",d.av,"#536c5c");card(560,"依恋焦虑 · ANXIETY",d.an,"#c27d5c");
ctx.fillStyle="#252c2a";ctx.font="500 32px sans-serif";ctx.fillText("五个关系维度",76,825);let y=880;d.facets.forEach(f=>{ctx.fillStyle="#4b554d";ctx.font="23px sans-serif";ctx.fillText(f.name,80,y);ctx.fillStyle="#536c5c";ctx.font="700 22px sans-serif";ctx.textAlign="right";ctx.fillText(f.value+"/100",1000,y);ctx.textAlign="left";ctx.fillStyle="#e6e3db";ctx.beginPath();ctx.roundRect(80,y+18,920,9,6);ctx.fill();ctx.fillStyle="#7e9582";ctx.beginPath();ctx.roundRect(80,y+18,920*f.value/100,9,6);ctx.fill();y+=76});
ctx.fillStyle="#252c2a";ctx.font="500 30px sans-serif";ctx.fillText("给自己的一个提醒",76,1305);ctx.fillStyle="#626b63";ctx.font="21px sans-serif";wrapCanvasText(ctx,d.practice[0],80,1350,910,31,2);ctx.fillStyle="#8b9088";ctx.font="16px sans-serif";ctx.fillText("自我探索工具 · 非临床诊断 · 未经独立信效度验证",76,1410);
const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/png"));if(!blob){button.textContent="生成失败，请重试";button.disabled=false;return}
analysisImageBlob=blob;if(analysisImageUrl)URL.revokeObjectURL(analysisImageUrl);analysisImageUrl=URL.createObjectURL(blob);$("analysisImage").src=analysisImageUrl;$("imagePreview").classList.remove("hidden");$("saveImage").textContent="保存图片";refreshSaveButton();button.textContent="重新生成图片";button.disabled=false;$("imagePreview").scrollIntoView({behavior:"smooth",block:"start"});}
$("saveImage").onclick=async()=>{if(!analysisImageBlob)return;const button=$("saveImage");if(hbSDK.getHandshakeState()?.status!=="ready"){refreshSaveButton();return}button.disabled=true;button.textContent="正在保存…";try{const stamp=new Date().toISOString().replace(/[-:TZ.]/g,"").slice(0,14);const file=await hbSDK.files.saveFile({suggestedName:`我的依恋风格分析-${stamp}.png`});await file.writeBytes(new Uint8Array(await analysisImageBlob.arrayBuffer()));button.textContent="保存成功";}catch(e){console.error(e);if(e?.code==="FILE_PICKER_CANCELLED")button.textContent="已取消保存";else if(e?.code==="METHOD_FORBIDDEN"||e?.code==="METHOD_NOT_FOUND")button.textContent="请更新小黑盒客户端";else if(e?.code==="PERMISSION_NOT_IN_SNAPSHOT"||e?.code==="PERMISSION_DENIED")button.textContent="文件权限不可用";else if(e?.code==="FILE_ALREADY_EXISTS")button.textContent="文件已存在，请重新生成";else button.textContent="保存失败，请重试";}finally{setTimeout(()=>refreshSaveButton(),2600)}};
$("copy").onclick=makeAnalysisImage;
