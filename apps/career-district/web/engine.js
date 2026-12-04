export const VERSION=1;
export const careers={
 consulting:{name:'Consulting',short:'CONSULTING',title:'Business Analyst',firm:'Northstar Advisory',icon:'◇',color:'#a9c7ff',desc:'Structure the problem. Find the driver. Advise the client.',manager:'Maya Chen',position:'Engagement Manager',intro:'A recommendation is only useful if the client can act on it.',units:'¥ million',labels:['Annual contribution','Break-even volume','Annual operating profit'],suffix:['¥m','units','¥m']},
 ibd:{name:'Investment Banking',short:'IBD · M&A',title:'M&A Analyst',firm:'Alder & Co.',icon:'▥',color:'#c6b8ff',desc:'Build the valuation. Challenge the assumptions. Execute the deal.',manager:'Daniel Brooks',position:'Associate, M&A',intro:'A price range is a starting point. Show me what supports it.',units:'¥ million',labels:['Normalized EBITDA','Standalone enterprise value','Standalone equity value'],suffix:['¥m','¥m','¥m']},
 gm:{name:'Global Markets',short:'GM · FX SALES',title:'FX Sales Analyst',firm:'Meridian Markets',icon:'⌁',color:'#a7e2c7',desc:'Understand the exposure. Price the hedge. Explain the trade-off.',manager:'Alex Morgan',position:'Director, Corporate FX Sales',intro:'Start with the client’s cash flow, not with a product.',units:'¥ million; USD million; JPY per USD',labels:['Fully hedged JPY payment','Unhedged stressed payment','50% hedged stressed payment'],suffix:['¥m','¥m','¥m']},
 corporate:{name:'Corporate Finance',short:'CORPORATE · FP&A',title:'FP&A Analyst',firm:'Kensei Group',icon:'▦',color:'#ffc7a7',desc:'Own the forecast. Protect cash. Help the business decide.',manager:'Sofia Tanaka',position:'Finance Director',intro:'Revenue is not cash. Walk me through the bridge.',units:'¥ million',labels:['Forecast revenue','Forecast EBIT','Simplified operating cash flow'],suffix:['¥m','¥m','¥m']}
};
export const stages=['The brief','Investigation','Analysis','Your recommendation','Debrief'];
const sectors=[
 {company:'Kensei Robotics',sector:'Industrial automation',product:'robotics controllers',customer:'manufacturers',topic:'a US software acquisition'},
 {company:'Aster Cloud',sector:'AI infrastructure',product:'cloud deployments',customer:'enterprise clients',topic:'an AI capacity expansion'},
 {company:'Lumen Interactive',sector:'Gaming & entertainment',product:'annual game subscriptions',customer:'players',topic:'an overseas studio acquisition'},
 {company:'VoltGrid Systems',sector:'Energy technology',product:'grid-monitoring systems',customer:'utilities',topic:'a North American launch'},
 {company:'Harbor HealthTech',sector:'Healthcare software',product:'hospital software licenses',customer:'hospital groups',topic:'a US distribution partnership'},
 {company:'Nami Consumer',sector:'Consumer & retail',product:'premium home appliances',customer:'retail partners',topic:'a direct-to-consumer expansion'}
];
const angles=['Management’s expansion plan','A demanding client deadline','The assumptions behind the headline'];
export function rng(seed){let x=seed>>>0;return()=>{x+=0x6D2B79F5;let t=Math.imul(x^x>>>15,x|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
export function scenario(role,seed){
 if(!careers[role])throw Error('Unknown role');
 const r=rng(seed),pick=a=>a[Math.floor(r()*a.length)];
 const co=pick(sectors),variant=pick([0,1,2]);
 const revenue=pick([8400,9600,12000,14400,18000]),margin=pick([18,20,22,24])/100;
 const reported=Math.round(revenue*margin),oneoff=pick([120,180,240,300]),cash=pick([400,600,800]),debt=pick([2000,2600,3200]);
 const multiple=pick([8,9,10,11]),synergy=pick([180,240,300]),ask=Math.round((reported-oneoff)*multiple*1.13);
 const units=pick([20000,25000,30000,40000]),price=pick([0.10,0.12,0.15,0.18]),cost=price*pick([0.55,0.60,0.65]),fixed=pick([350,450,550]);
 const fx=pick([142,145,148,152]),points=pick([-3,-2,-1]),usd=pick([8,10,12,15]),stress=fx+pick([8,10,12]),growth=pick([8,12,16,20])/100;
 const dso=pick([48,54,60]),newDso=dso+pick([10,15,20]),sga=pick([1000,1200,1400]),dep=pick([240,300,360]),capex=pick([600,800,1000]);
 const normalized=reported-oneoff,fcRev=revenue*(1+growth),ebit=fcRev*margin-sga-dep;
 const dAR=fcRev/365*newDso-revenue/365*dso;
 const targets={ibd:[normalized,normalized*multiple,normalized*multiple-debt+cash],consulting:[units*(price-cost),fixed/(price-cost),units*(price-cost)-fixed],gm:[usd*(fx+points),usd*stress,usd*.5*(fx+points)+usd*.5*stress],corporate:[fcRev,ebit,ebit*.7+dep-dAR]}[role];
 const s={role,seed:seed>>>0,...co,variant,angle:angles[variant],revenue,margin,reported,oneoff,cash,debt,multiple,synergy,ask,units,price,cost,fixed,fx,points,usd,stress,growth,dso,newDso,sga,dep,capex,dAR,targets};
 const n=x=>Number(x.toFixed(2)).toLocaleString('en-US');
 if(role==='ibd')Object.assign(s,{
  title:`Project ${['Atlas','Horizon','Keystone'][variant]}`,subtitle:`Buy-side advisory · ${co.company}`,mandate:`${co.company} is evaluating the acquisition of an overseas ${co.sector.toLowerCase()} business. Prepare a standalone valuation and a defensible bid approach. The client wants speed; your Associate wants the EBITDA bridge checked first.`,
  task:'Reconcile reported and normalized EBITDA, calculate EV and equity value, then recommend a price approach. Separate standalone value from buyer-specific synergies.',
  rows:[['Revenue',revenue,'¥m'],['Reported EBITDA',reported,'¥m'],['Non-recurring grant in EBITDA',oneoff,'¥m'],['Comparable EV / EBITDA',multiple,'×'],['Gross debt',debt,'¥m'],['Cash',cash,'¥m'],['Seller asking EV',ask,'¥m'],['Potential annual pre-tax synergies',synergy,'¥m']],
  clues:[['Quality of earnings',`Reported EBITDA includes a ¥${oneoff}m government grant. It will not recur. There are no other normalization adjustments in this case.`,'Remove the grant before applying the multiple.'],['Management interview',`The ¥${synergy}m annual synergy estimate has not been validated. Integration costs and timing are excluded from the seller’s presentation.`,'Do not give the seller all of the buyer’s uncertain synergies.'],['Trading comparables',`The peer midpoint is ${multiple}× forward EBITDA. Peers have lower customer concentration. The seller’s asking EV is ¥${ask}m.`,'A peer multiple is a reference, not proof that the ask is fair.'],['Customer diligence',`${variant===0?'The largest customer is reviewing its supplier contracts.':variant===1?'A key contract renews in six months.':'Two customers account for a material share of growth.'} No revenue loss is confirmed.`,'Identify a diligence condition rather than assume a loss.']],
  options:[['Accept the ask','Recommend signing at the seller’s price using reported EBITDA.'],['Conditional bid','Anchor to normalized standalone value; validate synergies and customer risks before increasing the bid.'],['Walk away now','Reject the transaction without further diligence.']],best:1,
  formulas:['Normalized EBITDA = reported EBITDA − non-recurring grant','Enterprise value = normalized EBITDA × comparable multiple','Equity value = EV − gross debt + cash'],
  explanation:`Normalized EBITDA is ¥${n(normalized)}m. At ${multiple}×, standalone EV is ¥${n(targets[1])}m and equity value ¥${n(targets[2])}m. The asking EV is ${(ask/targets[1]-1)*100|0}% above this reference. Synergies may justify some premium, but timing, costs and delivery risk need diligence.`,
  update:'The seller has requested a higher indicative bid by tomorrow. The client asks whether the synergy estimate is enough to justify the premium.',
  questions:['Why does normalized EBITDA differ from reported EBITDA?','What would justify paying a premium?','What needs to be confirmed before signing?'],
  memoPrompt:'Write an email to your Associate: valuation range and bridge, bid recommendation, two diligence priorities, and what would change your view.'});
 if(role==='consulting')Object.assign(s,{
  title:`The ${['growth','profitability','market-entry'][variant]} mandate`,subtitle:`Commercial strategy · ${co.company}`,mandate:`${co.company} wants to expand sales of ${co.product}. The CEO points to a large market; the CFO asks whether the launch can earn an acceptable contribution after fixed costs.`,
  task:'Build the annual unit economics, calculate the break-even volume, and recommend a launch approach. All prices and costs below are in ¥ million per unit.',
  rows:[['Annual base-case units',units,'units'],['Price per unit',price,'¥m / unit'],['Variable cost per unit',cost,'¥m / unit'],['Annual incremental fixed cost',fixed,'¥m'],['Volume downside',25,'%']],
  clues:[['Customer interviews',`${co.customer} express interest, but verbal interest is not a purchase commitment. The pilot has not yet tested retention.`,'Distinguish expressed demand from validated demand.'],['Cost workstream',`Variable cost is ¥${n(cost)}m per unit. Annual fixed cost of ¥${fixed}m is incremental; exclude it from unit contribution and include it in operating profit.`,'Separate contribution margin from fully loaded profit.'],['Commercial pipeline',`The base case assumes ${units.toLocaleString()} units. A 25% downside would mean ${n(units*.75)} units. Distribution partners have not guaranteed volumes.`,'Test whether the plan survives a demand miss.'],['Competitor response','An incumbent can offer a temporary discount. Price elasticity is unknown and the current model excludes a price response.','Design a test with a measurable stop condition.']],
  options:[['Full launch','Commit the entire rollout budget immediately based on market size.'],['Stage-gated pilot','Validate paid demand, retention and unit contribution; expand only after clear gates.'],['Cancel the category','Exit before testing customer willingness to pay.']],best:1,
  formulas:['Annual contribution = units × (price − variable cost)','Break-even units = annual fixed cost ÷ (price − variable cost)','Annual operating profit = annual contribution − incremental fixed cost'],
  explanation:`Unit contribution is ¥${n(price-cost)}m. Annual contribution is ¥${n(targets[0])}m; operating profit is ¥${n(targets[2])}m. Break-even is ${n(targets[1])} units (round up for a whole-unit decision). In the 25% volume downside, profit is ¥${n(units*.75*(price-cost)-fixed)}m. A pilot can test the unverified demand assumption.`,
  update:'The CEO wants a nationwide launch announcement next month. Your manager asks for a practical pilot design with explicit go/no-go criteria.',
  questions:['What is the difference between contribution and profit?','What is our key untested assumption?','What should the pilot measure?'],
  memoPrompt:'Write an executive recommendation: economics, the binding uncertainty, pilot design, and measurable scale-up and stop conditions.'});
 if(role==='gm')Object.assign(s,{
  title:`The dollar ${['payment','hedging','budget'][variant]} brief`,subtitle:`Corporate FX sales · ${co.company}`,mandate:`${co.company} must pay USD ${usd}m in three months. It earns JPY revenue and wants to protect its acquisition or procurement budget. Prepare a plain-English comparison of no hedge, a 50% hedge and a full forward hedge.`,
  task:'Calculate JPY payments. Quote convention: JPY per USD. The client buys USD. Forward = spot + forward points. Ignore fees and counterparty credit charges in this educational case.',
  rows:[['USD payable in three months',usd,'USD m'],['Spot USD/JPY',fx,'JPY / USD'],['Three-month forward points',points,'JPY / USD'],['Stress settlement rate',stress,'JPY / USD'],['Stronger-yen alternative',fx-8,'JPY / USD']],
  clues:[['Client mandate',`The USD ${usd}m payable is contractually committed. The CFO prioritizes budget certainty but has not yet specified a maximum JPY cost.`,'Confirm objective and certainty of exposure before choosing hedge size.'],['Forward pricing',`The outright forward is ${fx+points} JPY per USD. Forward points reflect the pricing relationship between currencies; they are not a directional forecast.`,'A forward locks a rate; it does not predict spot.'],['Risk discussion',`If USD/JPY rises to ${stress}, the unhedged payable costs more JPY. If it falls to ${fx-8}, a forward prevents benefiting on the hedged portion.`,'Explain both adverse protection and foregone favorable movement.'],['Exposure check','Treasury has no offsetting USD receivables in the same period. The board permits forwards but requires documentation of underlying exposures.','Check net exposure and policy permissions.']],
  options:[['Remain unhedged','Take a currency view and leave the committed payment fully exposed.'],['Full forward, subject to mandate','Propose a full hedge for budget certainty; confirm policy, settlement date, credit and quote validity.'],['Promise a free option','Tell the client a forward protects downside while preserving all favorable FX moves.']],best:1,
  formulas:['Full hedge payment = USD payable × outright forward','No hedge stress payment = USD payable × stressed spot','50% hedge stress payment = USD payable × (50% × forward + 50% × stressed spot)'],
  explanation:`The outright forward is ${fx+points}. Full hedge costs ¥${n(targets[0])}m; no hedge in the weak-yen stress costs ¥${n(targets[1])}m; a half hedge costs ¥${n(targets[2])}m. At ${fx-8}, no hedge costs ¥${n(usd*(fx-8))}m. Full hedging trades favorable FX participation for certainty. The final hedge ratio depends on the client’s mandate.`,
  update:`USD/JPY moves one yen higher. The CFO asks, “If the yen strengthens later, do I still get the better rate?” Explain the forward payoff before seeking an instruction.`,
  questions:['Do forward points predict the future spot rate?','What happens if the yen strengthens?','What must we confirm before execution?'],
  memoPrompt:'Draft a client email comparing the three strategies with numbers, explaining the favorable and adverse scenarios, and requesting the missing execution details.'});
 if(role==='corporate')Object.assign(s,{
  title:`The ${['cash conversion','annual planning','forecast reset'][variant]} review`,subtitle:`FP&A · ${co.company}`,mandate:`${co.company} is planning expansion. Sales expects ${(growth*100).toFixed(0)}% growth, but collection times are increasing. Build a simplified forecast and distinguish earnings from cash available for investment.`,
  task:'Forecast revenue, EBIT and simplified OCF. Assume all sales are credit sales, 365 days, a 30% cash tax rate on positive EBIT, and no inventory, payables, interest or other working-capital changes.',
  rows:[['Prior-year revenue',revenue,'¥m'],['Revenue growth',growth*100,'%'],['Gross margin',margin*100,'%'],['Forecast cash operating expenses',sga,'¥m'],['Forecast depreciation',dep,'¥m'],['Prior-year DSO',dso,'days'],['Forecast DSO',newDso,'days'],['Cash tax rate',30,'%'],['Forecast CapEx',capex,'¥m']],
  clues:[['Sales outlook',`The ${(growth*100).toFixed(0)}% growth plan assumes unchanged gross margin of ${margin*100}%. Order intake supports growth but collection timing is uncertain.`,'Revenue growth can increase the working-capital funding need.'],['Receivables aging',`DSO moves from ${dso} to ${newDso} days. AR equals annual credit sales divided by 365, multiplied by DSO. Compare ending AR between the two years.`,'Include both sales growth and DSO deterioration in the AR bridge.'],['Controller note',`Cash operating expenses of ¥${sga}m exclude depreciation of ¥${dep}m. Depreciation reduces EBIT but is added back in OCF.`,'Avoid double-counting depreciation.'],['Investment committee',`The ¥${capex}m CapEx plan is excluded from operating cash flow. Simplified post-CapEx cash equals OCF minus CapEx; financing is outside this exercise.`,'A profitable plan may still require financing.']],
  options:[['Fund everything from earnings','Approve all investment because reported profit is positive.'],['Phase investment and improve collections','Use a cash bridge; prioritize CapEx and set collection milestones before releasing the next tranche.'],['Stop selling on credit','Remove all credit terms immediately, without consulting customers.']],best:1,
  formulas:['Forecast revenue = prior revenue × (1 + growth)','EBIT = forecast revenue × gross margin − cash operating expenses − depreciation','Simplified OCF = EBIT × (1 − tax rate) + depreciation − increase in receivables'],
  explanation:`Revenue is ¥${n(fcRev)}m and EBIT ¥${n(ebit)}m. Receivables increase by ¥${n(dAR)}m. Simplified OCF is ¥${n(targets[2])}m; after ¥${capex}m CapEx, cash generation is ¥${n(targets[2]-capex)}m. This excludes financing and other working-capital movements by design.`,
  update:'The business head requests approval for the entire CapEx budget today. Your Finance Director asks how much cash is actually available and what should happen if DSO worsens.',
  questions:['Why does cash flow lag earnings?','How do you calculate the change in receivables?','What should control the release of CapEx?'],
  memoPrompt:'Write a finance review: forecast, earnings-to-cash bridge, CapEx funding implications, and a concrete action plan for collections and investment timing.'});
 const order=[0,1,2].sort(()=>r()-.5);const original=s.options;s.options=order.map(i=>original[i]);s.best=order.indexOf(s.best);
 return s;
}
export function grade(s,answers,evidence,decision,memo){
 const calculations=s.targets.map((target,i)=>{const raw=String(answers[i]??'').trim();const value=Number(raw.replaceAll(',',''));return {target,value,correct:raw!==''&&Number.isFinite(value)&&Math.abs(value-target)<=Math.max(1,Math.abs(target)*.015)};});
 const numeric=calculations.filter(x=>x.correct).length*20;
 const research=Math.min(new Set(evidence.filter(x=>Number.isInteger(x)&&x>=0&&x<4)).size,3)*5;
 const judgment=decision===s.best?15:0;
 const words=memo.trim().split(/\s+/).filter(Boolean).length;
 const submitted=words>=40?10:words>=15?5:0;
 return {calculations,numeric,research,judgment,submitted,score:numeric+research+judgment+submitted,words,max:100};
}
export function makeState(){return {version:VERSION,xp:0,completed:[],active:null,parked:{},settings:{hints:true,endpoint:''},role:'ibd'};}
export function newAssignment(role,seed){return {role,seed,stage:0,evidence:[],answers:['','',''],decision:null,memo:'',notes:'',chats:[],seconds:0,paused:false,submitted:false,result:null,aiReview:null};}
export function rank(xp){return xp<250?'Analyst I':xp<700?'Analyst II':xp<1500?'Senior Analyst':xp<3000?'Associate':'Project Lead';}
export function validateSave(v){
 const fail=()=>{throw Error('This is not a compatible Career District save.');};
 if(!v||v.version!==1||!careers[v.role]||!Number.isFinite(v.xp)||v.xp<0||!Array.isArray(v.completed)||v.completed.length>5000)fail();
 for(const c of v.completed)if(!c||!careers[c.role]||!Number.isInteger(c.seed)||!Number.isFinite(c.score)||typeof c.memo!=='string')fail();
 const a=v.active;
 if(a){if(!careers[a.role]||!Number.isInteger(a.seed)||!Number.isInteger(a.stage)||a.stage<0||a.stage>4||!Array.isArray(a.evidence)||a.evidence.length>3||!a.evidence.every(x=>Number.isInteger(x)&&x>=0&&x<4)||!Array.isArray(a.answers)||a.answers.length!==3||!a.answers.every(x=>typeof x==='string'&&x.length<100)||typeof a.memo!=='string'||a.memo.length>12000||typeof a.notes!=='string'||a.notes.length>12000||!Number.isFinite(a.seconds)||a.seconds<0||!Array.isArray(a.chats)||a.chats.length>100||!a.chats.every(x=>x&&['user','assistant'].includes(x.role)&&typeof x.content==='string'&&x.content.length<=16000))fail();
 if(a.decision!==null&&![0,1,2].includes(a.decision))fail();
 a.paused=true;
 // Recompute imported results instead of trusting executable or nested content.
 if(a.submitted)a.result=grade(scenario(a.role,a.seed),a.answers,a.evidence,a.decision,a.memo);
 a.aiReview=null;
 }
 if(v.parked&&typeof v.parked==='object')for(const [key,p] of Object.entries(v.parked)){if(!careers[key])fail();validateSave({version:1,role:key,xp:0,completed:[],active:p,settings:{}});}else v.parked={};
 v.settings={hints:v.settings?.hints!==false,endpoint:typeof v.settings?.endpoint==='string'?v.settings.endpoint:''};
 return v;
}
