import { useState, useEffect } from "react";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, LineChart, Line, AreaChart, Area, Cell
} from "recharts";

/* ═══════════════════════════════════════════════════════
   DESIGN TOKENS
   ═══════════════════════════════════════════════════════ */
const C={bg:"#f9f8f6",ink:"#0f1419",gra:"#1a2332",chr:"#374151",stl:"#6b7280",fog:"#9ca3af",sil:"#d1d5db",cld:"#f3f4f6",wh:"#ffffff",
  gd:"#a67c00",gdL:"#faf3dc",gdS:"#c9a227",gn:"#15613a",gnL:"#ecfdf3",rd:"#991b1b",rdL:"#fef2f2",bl:"#1e40af",blL:"#eff6ff",
  bdr:"#e8e5e0",bdrL:"#f0ede8",sh:"0 1px 2px rgba(0,0,0,0.04),0 4px 16px rgba(0,0,0,0.03)",shL:"0 4px 6px rgba(0,0,0,0.04),0 12px 40px rgba(0,0,0,0.06)"};
const ff=`'Outfit','Segoe UI',system-ui,sans-serif`;
const fs=`'Playfair Display','Georgia',serif`;

/* ═══════════════════════════════════════════════════════
   i18n — FULL BILINGUAL CONTENT
   ═══════════════════════════════════════════════════════ */
const i18n = {
  fr: {
    nav:{cta:"Commander un rapport",method:"Méthode",results:"Résultats",offers:"Offres"},
    hero:{badge:"Vaultis",badgeSub:"Cabinet de Conseil Stratégique",h1a:"Des analyses stratégiques",h1b:"qui génèrent un",h1c:"impact financier réel",
      p:"Frameworks McKinsey & BCG appliqués à votre activité. Recommandations chiffrées, actionnables, à budget zéro. Pas de bullshit — que des résultats.",
      cta1:"Voir les offres →",cta2:"Notre méthode",trust:["Satisfait ou remboursé","Livraison 48-72h","Budget 0€ requis"]},
    stats:{roi:"ROI moyen constaté",del:"Délai de livraison",fw:"Frameworks stratégiques",inv:"Investissement outils"},
    method:{tag:"NOTRE APPROCHE",h:"Zéro bullshit. Que du concret mesurable.",
      cols:[
        {icon:"◈",t:"Frameworks de référence",items:["Blue Ocean Strategy (INSEAD)","Jobs-to-be-Done (Harvard)","Strategic Group Map (Porter)","SWOT Scoré quantitatif","Value Curve Analysis"]},
        {icon:"◆",t:"Données, pas d'opinions",items:["Benchmark tarifaire chiffré","Scores compétitivité /10","Projections 3 scénarios","Écarts marché quantifiés","KPIs de suivi"]},
        {icon:"★",t:"Actions concrètes à 0€",items:["Coût + temps + impact par action","Matrice priorisation effort/impact","Scripts prêts à copier","Calendriers éditoriaux","Zéro investissement requis"]}
      ]},
    roi:{tag:"IMPACT FINANCIER RÉEL",h:"L'investissement le plus rentable de votre carrière",
      items:[
        {sc:"Hausse TJM +20%",b:"4 200€/mois",a:"5 040€/mois",g:"+10 080€/an",inv:"149€",roi:"x67"},
        {sc:"2 clients premium en +",b:"4 200€/mois",a:"6 600€/mois",g:"+28 800€/an",inv:"249€",roi:"x115"},
        {sc:"Repositionnement + packs",b:"4 200€/mois",a:"7 500€/mois",g:"+39 600€/an",inv:"399€",roi:"x99"}]},
    pricing:{tag:"NOS OFFRES",h:"Choisissez votre niveau d'impact",sub:"100% personnalisé. Satisfait ou remboursé.",choose:"Choisir",
      tiers:[
        {name:"Essentiel",desc:"Audit de positionnement concurrentiel",items:["Rapport PDF 15-20 pages","Analyse de 5+ concurrents","SWOT scoré + Blue Ocean + JTBD","Plan d'action 30 jours budget 0€","Livraison sous 48h"]},
        {name:"Stratégique",desc:"Audit complet + stratégie d'acquisition",items:["Tout le contenu Essentiel","Plan d'acquisition client 90 jours","Scripts de prospection personnalisés","Calendrier éditorial complet","Call stratégique 15 min inclus","Livraison sous 48h"]},
        {name:"Premium",desc:"Pack complet + coaching stratégique",items:["Tout le contenu Stratégique","Stratégie de pricing optimisée","Étude de marché express","Rapport 30-40 pages","Call stratégique 30 min","Suivi à J+30 inclus","Livraison sous 72h"]}
      ],call:"Call {n} min inclus"},
    loyalty:{label:"Code fidélité ou parrainage ?",btn:"Appliquer",applied:"✓ -{n}% appliqué",
      codes:"FIRST20 (-20%) · COMEBACK15 (-15%) · REFERRAL25 (-25%) · VIP30 (-30%)"},
    guarantee:{h:"◈ Garantie satisfait ou remboursé",p:"Moins de 3 recommandations actionnables inédites = remboursement intégral sous 7 jours. Sans condition."},
    footer:{copy:"© 2026 Vaultis",sub:"Conseil Stratégique · Intelligence Décisionnelle · Frameworks de Référence"},
    intake:{back:"← Retour",next:"Suivant →",pay:"◈ Payer {p}€ via Stripe →",
      steps:[
        {t:"Identité",n:"01",fields:[
          {k:"name",l:"Nom complet",t:"text",r:true,p:"Marie Dupont"},
          {k:"email",l:"Email professionnel",t:"text",r:true,p:"marie@example.com"},
          {k:"activity",l:"Activité / Métier",t:"text",r:true,p:"UX Designer freelance, Coach business..."},
          {k:"experience",l:"Expérience",t:"select",r:true,o:["< 1 an","1-3 ans","3-5 ans","5-10 ans","10+ ans"]},
          {k:"website",l:"Site web (optionnel)",t:"text",p:"https://..."},
          {k:"linkedin",l:"LinkedIn (optionnel)",t:"text",p:"https://linkedin.com/in/..."}]},
        {t:"Business",n:"02",fields:[
          {k:"services",l:"Services principaux (détaillez 2-5)",t:"textarea",r:true,p:"1. Audit UX...\n2. Design Figma..."},
          {k:"target",l:"Client idéal (qui, taille, secteur)",t:"textarea",r:true,p:"Startups SaaS B2B, 10-50 salariés..."},
          {k:"pricing",l:"Tarifs actuels (TJM, forfaits...)",t:"textarea",r:true,p:"TJM 450€, forfait audit 1 200€..."},
          {k:"revenue",l:"CA mensuel moyen",t:"select",r:true,o:["< 2k€","2-4k€","4-6k€","6-10k€","> 10k€"]},
          {k:"sources",l:"Sources de clients actuelles",t:"textarea",r:true,p:"Malt (60%), bouche-à-oreille (30%)..."}]},
        {t:"Concurrence",n:"03",fields:[
          {k:"competitors",l:"Vos concurrents (min. 2 — nom, URL, forces, tarifs)",t:"textarea",r:true,p:"1. Sophie M. — bon branding, ~500€/j\n2. Studio X — 800€/j..."},
          {k:"diff",l:"Ce qui vous différencie déjà",t:"textarea",p:"Ma réactivité, expertise sectorielle..."}]},
        {t:"Objectifs",n:"04",fields:[
          {k:"goal",l:"Objectif principal à 6 mois",t:"select",r:true,o:["Augmenter mon CA","Augmenter mes tarifs","Plus de clients","Me repositionner","Lancer un service","Valider une idée"]},
          {k:"goal_num",l:"Objectif chiffré",t:"text",r:true,p:"Passer de 4 000€ à 7 000€/mois"},
          {k:"blocker",l:"Votre plus gros blocage",t:"textarea",r:true,p:"Je n'arrive pas à me différencier..."},
          {k:"tried",l:"Déjà essayé quoi ? (optionnel)",t:"textarea",p:"Publication LinkedIn sans stratégie..."},
          {k:"special",l:"Demandes spécifiques (optionnel)",t:"textarea",p:"Focus marché suisse..."}]}
      ]},
    postpay:{h:"Paiement effectué ?",p:"Après confirmation Stripe, cliquez ci-dessous pour générer votre rapport.",cta:"★ Générer mon rapport stratégique",
      note:"La génération prend environ 30 secondes. Votre rapport interactif avec tous les diagrammes et recommandations sera affiché automatiquement."},
    gen:{h:"Analyse en cours",phases:["Analyse du positionnement...","Recherche concurrentielle...","Application frameworks Blue Ocean...","Calcul scores compétitivité...","Modélisation Jobs-to-be-Done...","Projection financière...","Plan d'action 30 jours...","Synthèse finale..."],done:"Rapport terminé !",err:"Erreur",errBack:"← Retour"},
    report:{tag:"RAPPORT D'AUDIT STRATÉGIQUE",h:"Positionnement Concurrentiel",for:"Préparé pour",
      s1:"Synthèse Exécutive",s1findings:"Constats clés",
      s2:"Diagnostic Compétitivité — 7 Dimensions",s2sub:"Analyse multi-dimensionnelle des facteurs clés de succès",scoreLabel:"Score Global",
      s3:"Cartographie Concurrentielle",s3sub:"Strategic Group Mapping (M. Porter)",strengths:"Forces",weaknesses:"Faiblesses",
      s4:"Blue Ocean Strategy",s4sub:"Courbe de Valeur + Matrice ERRC",elim:"ÉLIMINER",reduce:"RÉDUIRE",raise:"AUGMENTER",create:"CRÉER",
      s5:"Jobs-to-be-Done",s5sub:"Clayton Christensen, Harvard Business School",funcJobs:"Jobs Fonctionnels",emoJobs:"Jobs Émotionnels",socJobs:"Jobs Sociaux",gains:"GAINS ATTENDUS",pains:"DOULEURS",
      s6:"SWOT Scoré",s6sub:"Chaque item noté de 1 à 5",str:"FORCES",wk:"FAIBLESSES",opp:"OPPORTUNITÉS",thr:"MENACES",
      s7:"Angles de Différenciation",why:"Pourquoi :",how:"Comment :",pitch:"PITCH",cost:"Coût:",time:"Temps:",risk:"Risque:",
      s8:"Plan d'Action 30 Jours — Budget 0€",s8w1:"Semaine 1-2 : Fondations",s8w2:"Semaine 3-4 : Accélération",
      actH:["Action","Coût","Temps","Impact","Détail"],
      s9:"Projections Financières — 3 Scénarios",
      s10:"Matrice Impact / Effort",qw:"QUICK WINS — Faire en premier",strat:"PROJETS STRATÉGIQUES",fill:"SI TEMPS DISPO",avoid:"À ÉVITER",
      loyalty:{h:"◈ Programme de fidélité",p:"Parrainez un freelance → -25% pour vous deux (REFERRAL25). Votre code fidélité : COMEBACK15 (-15%)."},
      newReport:"← Nouveau Rapport",kpis:{score:"Score",angles:"Angles",gap:"Écart prix",invest:"Invest. requis"}},
    langSwitch:"EN"
  },
  en: {
    nav:{cta:"Order a report",method:"Method",results:"Results",offers:"Pricing"},
    hero:{badge:"Vaultis",badgeSub:"Strategic Advisory Firm",h1a:"Strategic analyses",h1b:"that deliver",h1c:"real financial impact",
      p:"McKinsey & BCG frameworks applied to your freelance business. Data-driven, actionable recommendations at zero budget. No fluff — just results.",
      cta1:"See pricing →",cta2:"Our method",trust:["Money-back guarantee","48-72h delivery","Zero budget required"]},
    stats:{roi:"Average ROI observed",del:"Delivery time",fw:"Strategic frameworks",inv:"Tool investment"},
    method:{tag:"OUR APPROACH",h:"No fluff. Only measurable, concrete results.",
      cols:[
        {icon:"◈",t:"Best-in-class frameworks",items:["Blue Ocean Strategy (INSEAD)","Jobs-to-be-Done (Harvard)","Strategic Group Map (Porter)","Quantitative Scored SWOT","Value Curve Analysis"]},
        {icon:"◆",t:"Data, not opinions",items:["Price benchmarking","Competitiveness scores /10","3-scenario projections","Market gap quantification","Trackable KPIs"]},
        {icon:"★",t:"Zero-budget actions",items:["Cost + time + impact per action","Effort/impact priority matrix","Ready-to-use scripts","Full editorial calendars","Zero investment required"]}
      ]},
    roi:{tag:"REAL FINANCIAL IMPACT",h:"The most profitable investment of your career",
      items:[
        {sc:"Daily rate +20%",b:"$4,800/mo",a:"$5,760/mo",g:"+$11,520/yr",inv:"$169",roi:"x68"},
        {sc:"2 premium clients added",b:"$4,800/mo",a:"$7,200/mo",g:"+$28,800/yr",inv:"$279",roi:"x103"},
        {sc:"Full repositioning",b:"$4,800/mo",a:"$8,500/mo",g:"+$44,400/yr",inv:"$449",roi:"x98"}]},
    pricing:{tag:"PRICING",h:"Choose your level of impact",sub:"100% personalized. Money-back guarantee.",choose:"Choose",
      tiers:[
        {name:"Essential",desc:"Competitive positioning audit",items:["15-20 page PDF report","5+ competitor analysis","Scored SWOT + Blue Ocean + JTBD","30-day action plan at $0 budget","Delivery within 48h"]},
        {name:"Strategic",desc:"Full audit + acquisition strategy",items:["Everything in Essential","90-day client acquisition plan","Custom prospecting scripts","Full editorial calendar","15-min strategy call included","Delivery within 48h"]},
        {name:"Premium",desc:"Complete pack + strategic coaching",items:["Everything in Strategic","Optimized pricing strategy","Express market study","30-40 page report","30-min strategy call","J+30 follow-up included","Delivery within 72h"]}
      ],call:"{n}-min call included"},
    loyalty:{label:"Loyalty or referral code?",btn:"Apply",applied:"✓ -{n}% applied",
      codes:"FIRST20 (-20%) · COMEBACK15 (-15%) · REFERRAL25 (-25%) · VIP30 (-30%)"},
    guarantee:{h:"◈ Money-back guarantee",p:"Fewer than 3 new actionable recommendations = full refund within 7 days. No questions asked."},
    footer:{copy:"© 2026 Vaultis",sub:"Strategic Advisory · Decision Intelligence · Reference Frameworks"},
    intake:{back:"← Back",next:"Next →",pay:"◈ Pay {p}€ via Stripe →",
      steps:[
        {t:"Identity",n:"01",fields:[
          {k:"name",l:"Full name",t:"text",r:true,p:"Jane Smith"},
          {k:"email",l:"Professional email",t:"text",r:true,p:"jane@example.com"},
          {k:"activity",l:"Activity / Profession",t:"text",r:true,p:"UX Designer freelance, Business Coach..."},
          {k:"experience",l:"Experience",t:"select",r:true,o:["< 1 year","1-3 years","3-5 years","5-10 years","10+ years"]},
          {k:"website",l:"Website (optional)",t:"text",p:"https://..."},
          {k:"linkedin",l:"LinkedIn (optional)",t:"text",p:"https://linkedin.com/in/..."}]},
        {t:"Business",n:"02",fields:[
          {k:"services",l:"Main services (describe 2-5)",t:"textarea",r:true,p:"1. UX Audit...\n2. Figma Design..."},
          {k:"target",l:"Ideal client (who, size, sector)",t:"textarea",r:true,p:"B2B SaaS startups, 10-50 employees..."},
          {k:"pricing",l:"Current pricing (daily rate, packages...)",t:"textarea",r:true,p:"Daily rate $500, audit package $1,200..."},
          {k:"revenue",l:"Average monthly revenue",t:"select",r:true,o:["< $2k","$2-4k","$4-6k","$6-10k","> $10k"]},
          {k:"sources",l:"Current client sources",t:"textarea",r:true,p:"Upwork (60%), referrals (30%)..."}]},
        {t:"Competition",n:"03",fields:[
          {k:"competitors",l:"Your competitors (min. 2 — name, URL, strengths, pricing)",t:"textarea",r:true,p:"1. Sophie M. — strong branding, ~$500/day\n2. Studio X — $800/day..."},
          {k:"diff",l:"What already differentiates you",t:"textarea",p:"My speed, sector expertise..."}]},
        {t:"Goals",n:"04",fields:[
          {k:"goal",l:"Main goal in 6 months",t:"select",r:true,o:["Increase revenue","Raise pricing","More clients","Reposition","Launch a service","Validate an idea"]},
          {k:"goal_num",l:"Quantified goal",t:"text",r:true,p:"Go from $4,000 to $7,000/month"},
          {k:"blocker",l:"Your biggest blocker",t:"textarea",r:true,p:"I can't differentiate myself..."},
          {k:"tried",l:"What have you tried? (optional)",t:"textarea",p:"LinkedIn posting without strategy..."},
          {k:"special",l:"Specific requests (optional)",t:"textarea",p:"Focus on the US market..."}]}
      ]},
    postpay:{h:"Payment completed?",p:"After Stripe confirmation, click below to generate your report.",cta:"★ Generate my strategic report",
      note:"Generation takes about 30 seconds. Your interactive report with all charts and recommendations will appear automatically."},
    gen:{h:"Analysis in progress",phases:["Analyzing positioning...","Competitive research...","Applying Blue Ocean frameworks...","Computing competitiveness scores...","Modeling Jobs-to-be-Done...","Financial projection...","Building 30-day action plan...","Final synthesis..."],done:"Report complete!",err:"Error",errBack:"← Back"},
    report:{tag:"STRATEGIC AUDIT REPORT",h:"Competitive Positioning",for:"Prepared for",
      s1:"Executive Summary",s1findings:"Key findings",
      s2:"Competitiveness Diagnostic — 7 Dimensions",s2sub:"Multi-dimensional analysis of key success factors",scoreLabel:"Global Score",
      s3:"Competitive Mapping",s3sub:"Strategic Group Mapping (M. Porter)",strengths:"Strengths",weaknesses:"Weaknesses",
      s4:"Blue Ocean Strategy",s4sub:"Value Curve + ERRC Matrix",elim:"ELIMINATE",reduce:"REDUCE",raise:"RAISE",create:"CREATE",
      s5:"Jobs-to-be-Done",s5sub:"Clayton Christensen, Harvard Business School",funcJobs:"Functional Jobs",emoJobs:"Emotional Jobs",socJobs:"Social Jobs",gains:"EXPECTED GAINS",pains:"PAINS",
      s6:"Scored SWOT",s6sub:"Each item rated 1 to 5",str:"STRENGTHS",wk:"WEAKNESSES",opp:"OPPORTUNITIES",thr:"THREATS",
      s7:"Differentiation Angles",why:"Why:",how:"How:",pitch:"PITCH",cost:"Cost:",time:"Time:",risk:"Risk:",
      s8:"30-Day Action Plan — $0 Budget",s8w1:"Week 1-2: Foundations",s8w2:"Week 3-4: Acceleration",
      actH:["Action","Cost","Time","Impact","Detail"],
      s9:"Financial Projections — 3 Scenarios",
      s10:"Impact / Effort Matrix",qw:"QUICK WINS — Do first",strat:"STRATEGIC PROJECTS",fill:"IF TIME ALLOWS",avoid:"AVOID",
      loyalty:{h:"◈ Loyalty Program",p:"Refer a freelancer → both get -25% (REFERRAL25). Your loyalty code: COMEBACK15 (-15%)."},
      newReport:"← New Report",kpis:{score:"Score",angles:"Angles",gap:"Price gap",invest:"Invest. req."}},
    langSwitch:"FR"
  }
};

/* ═══════════════════════════════════════════════════════
   STRIPE + TIERS
   ═══════════════════════════════════════════════════════ */
const STRIPE={essential:"https://buy.stripe.com/test_7sY9AM8Jj3Isdlf6K02wU00",strategic:"https://buy.stripe.com/test_aFa3co7FfbaUchb7O42wU01",premium:"https://buy.stripe.com/test_8x2cMY1gR7YI1Cx9Wc2wU02"};
const TIER_META=[{id:"essential",price:149,stripe:STRIPE.essential,badge:"",call:0,clr:C.chr},{id:"strategic",price:249,stripe:STRIPE.strategic,badge:"POPULAIRE",call:15,clr:C.gd},{id:"premium",price:399,stripe:STRIPE.premium,badge:"MAX IMPACT",call:30,clr:C.gn}];

/* ═══════════════════════════════════════════════════════
   SYSTEM PROMPT (bilingual — adapts to lang)
   ═══════════════════════════════════════════════════════ */
const getSysPrompt=(lang)=>`You are a senior partner at a top-tier strategy consulting firm (McKinsey/BCG/Bain level). You produce exceptionally rigorous strategic analyses for freelancers and solopreneurs.

RULES:
1. Every claim backed by data/recognized frameworks
2. PRAGMATIC recommendations: $0 budget, 1-2h/day max
3. Frameworks: Blue Ocean (ERRC), JTBD, Strategic Group Map, Porter, Scored SWOT, Value Curve
4. Each action: cost ($0), time, estimated impact, how-to
5. Tone: direct, factual, like a $2000/day consultant
6. RESPOND IN ${lang==="fr"?"FRENCH":"ENGLISH"}

RESPOND ONLY with valid JSON (no markdown, no backticks):
{"executive_summary":{"situation":"...","key_findings":["..."],"main_recommendation":"...","projected_impact":"..."},
"competitiveness_score":{"overall":6.2,"dimensions":[{"name":"...","score":7,"benchmark":8,"analysis":"..."},{"name":"...","score":3,"benchmark":8,"analysis":"..."},{"name":"...","score":4,"benchmark":7,"analysis":"..."},{"name":"...","score":3,"benchmark":7,"analysis":"..."},{"name":"...","score":3,"benchmark":8,"analysis":"..."},{"name":"...","score":6,"benchmark":8,"analysis":"..."},{"name":"...","score":3,"benchmark":7,"analysis":"..."}]},
"competitors":[{"name":"...","positioning":"...","price":"...","score":7.5,"strengths":["..."],"weaknesses":["..."]}],
"swot":{"strengths":[{"item":"...","score":4}],"weaknesses":[{"item":"...","score":5}],"opportunities":[{"item":"...","score":5}],"threats":[{"item":"...","score":3}]},
"blue_ocean":{"eliminate":["..."],"reduce":["..."],"raise":["..."],"create":["..."],"value_curve":{"factors":["F1","F2","F3","F4","F5","F6","F7","F8"],"client_current":[7,2,3,6,1,4,2,1],"client_future":[5,9,7,7,8,8,7,9],"competitors_avg":[5,3,5,5,3,5,3,2]}},
"jtbd":{"functional_jobs":["..."],"emotional_jobs":["..."],"social_jobs":["..."],"gains":["..."],"pains":["..."]},
"differentiation_angles":[{"title":"...","why":"...","how":"...","pitch":"...","cost":"0€","time":"...","risk":"Low"}],
"action_plan":{"week_1_2":[{"action":"...","cost":"$0","time":"1h","impact":"HIGH","detail":"..."}],"week_3_4":[{"action":"...","cost":"$0","time":"30min/d","impact":"VERY HIGH","detail":"..."}]},
"financial_projections":{"current_monthly":4200,"scenarios":[{"name":"Conservative","month_3":5200,"month_6":5800,"assumptions":"..."},{"name":"Optimal","month_3":6200,"month_6":7500,"assumptions":"..."},{"name":"Ambitious","month_3":7000,"month_6":9000,"assumptions":"..."}]},
"pricing_strategy":{"current":"...","market_avg":"...","gap_pct":-22,"phases":[{"phase":"Phase 1","price":"...","increase":"+22%","script":"..."}]},
"priority_matrix":{"quick_wins":[{"action":"...","time":"1h"}],"strategic":[{"action":"...","time":"4h"}],"fillers":[{"action":"...","time":"5h+"}],"avoid":[{"action":"...","reason":"..."}]}}

ADAPT everything to the SPECIFIC client case. No generic data.`;

/* ═══════════════════════════════════════════════════════
   CHART COMPONENTS
   ═══════════════════════════════════════════════════════ */
const Gauge=({score,label,color=C.gd})=>(<div style={{textAlign:"center",padding:"14px 6px"}}>
  <div style={{position:"relative",width:88,height:88,margin:"0 auto"}}><svg viewBox="0 0 100 100" style={{transform:"rotate(-90deg)"}}><circle cx="50" cy="50" r="40" fill="none" stroke={C.bdrL} strokeWidth="7"/><circle cx="50" cy="50" r="40" fill="none" stroke={color} strokeWidth="7" strokeDasharray={`${(score/10)*251.3} 251.3`} strokeLinecap="round"/></svg>
  <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",fontFamily:fs,fontSize:23,fontWeight:700,color}}>{score}</div></div>
  <div style={{fontSize:10,color:C.stl,marginTop:5,fontWeight:600}}>{label}</div></div>);

const RadarViz=({data})=>{if(!data?.dimensions)return null;const d=data.dimensions.map(x=>({dim:x.name,you:x.score,top:x.benchmark}));
  return <div style={{width:"100%",height:350}}><ResponsiveContainer><RadarChart data={d}><PolarGrid stroke={C.bdr}/><PolarAngleAxis dataKey="dim" tick={{fontSize:9,fill:C.chr}}/><PolarRadiusAxis angle={90} domain={[0,10]} tick={{fontSize:8}}/><Radar name="You" dataKey="you" stroke={C.gd} fill={C.gd} fillOpacity={0.15} strokeWidth={2.5} dot={{r:4,fill:C.gd}}/><Radar name="Top competitor" dataKey="top" stroke={C.gn} fill={C.gn} fillOpacity={0.04} strokeWidth={1.5} strokeDasharray="4 4"/><Legend wrapperStyle={{fontSize:11}}/></RadarChart></ResponsiveContainer></div>};

const ValueCurve=({data})=>{if(!data?.value_curve)return null;const vc=data.value_curve;const d=vc.factors.map((f,i)=>({factor:f,Current:vc.client_current[i],Repositioned:vc.client_future[i],Competitors:vc.competitors_avg[i]}));
  return <div style={{width:"100%",height:310}}><ResponsiveContainer><LineChart data={d} margin={{top:8,right:24,bottom:0,left:0}}><CartesianGrid strokeDasharray="3 3" stroke={C.bdrL}/><XAxis dataKey="factor" tick={{fontSize:8}} angle={-12} textAnchor="end" height={55}/><YAxis domain={[0,10]} tick={{fontSize:9}}/><Tooltip contentStyle={{fontSize:11,borderRadius:8,border:`1px solid ${C.bdr}`}}/><Legend wrapperStyle={{fontSize:11}}/><Line type="monotone" dataKey="Competitors" stroke={C.fog} strokeWidth={1.5} strokeDasharray="5 5" dot={{r:3}}/><Line type="monotone" dataKey="Current" stroke={C.gd} strokeWidth={2} strokeDasharray="4 4" dot={{r:4}}/><Line type="monotone" dataKey="Repositioned" stroke={C.gn} strokeWidth={2.5} dot={{r:5,fill:C.gn}}/></LineChart></ResponsiveContainer></div>};

const ProjViz=({data})=>{if(!data?.scenarios)return null;const ms=["Now","M1","M2","M3","M4","M5","M6"];const d=ms.map((m,i)=>{const r={month:m,Baseline:data.current_monthly};data.scenarios.forEach(s=>{const st=data.current_monthly,md=s.month_3,en=s.month_6;r[s.name]=i===0?st:i<=3?Math.round(st+(md-st)*(i/3)):Math.round(md+(en-md)*((i-3)/3));});return r;});const cols=[C.gd+"cc",C.chr,C.gn];
  return <div style={{width:"100%",height:310}}><ResponsiveContainer><AreaChart data={d} margin={{top:8,right:24,bottom:0,left:0}}><CartesianGrid strokeDasharray="3 3" stroke={C.bdrL}/><XAxis dataKey="month" tick={{fontSize:10}}/><YAxis tick={{fontSize:9}} tickFormatter={v=>`${(v/1000).toFixed(1)}k`}/><Tooltip contentStyle={{fontSize:11,borderRadius:8}} formatter={v=>`${v.toLocaleString()}€`}/><Legend wrapperStyle={{fontSize:11}}/><Area type="monotone" dataKey="Baseline" stroke={C.fog} fill={C.fog} fillOpacity={0.04} strokeDasharray="5 5"/>{data.scenarios.map((s,i)=><Area key={s.name} type="monotone" dataKey={s.name} stroke={cols[i]} fill={cols[i]} fillOpacity={0.06} strokeWidth={2}/>)}</AreaChart></ResponsiveContainer></div>};

const CompBars=({comps,you})=>{if(!comps?.length)return null;const d=[...comps.map(c=>({n:c.name,s:c.score,f:C.chr})),{n:you||"You",s:Math.min(...comps.map(c=>c.score))-0.5,f:C.gd}].sort((a,b)=>a.s-b.s);
  return <div style={{width:"100%",height:Math.max(170,d.length*40)}}><ResponsiveContainer><BarChart data={d} layout="vertical" margin={{left:8,right:24}}><CartesianGrid strokeDasharray="3 3" stroke={C.bdrL} horizontal={false}/><XAxis type="number" domain={[0,10]} tick={{fontSize:9}}/><YAxis type="category" dataKey="n" tick={{fontSize:10}} width={95}/><Tooltip contentStyle={{fontSize:11,borderRadius:8}}/><Bar dataKey="s" radius={[0,4,4,0]} barSize={17}>{d.map((x,i)=><Cell key={i} fill={x.f}/>)}</Bar></BarChart></ResponsiveContainer></div>};

/* ═══════════════════════════════════════════════════════
   UI HELPERS
   ═══════════════════════════════════════════════════════ */
const SH=({n,title,sub})=>(<div style={{marginTop:52,marginBottom:18,borderTop:`2px solid ${C.gd}`,paddingTop:16}}>
  <div style={{fontSize:10,color:C.gd,fontWeight:700,letterSpacing:2}}>SECTION {n}</div>
  <h2 style={{fontFamily:fs,fontSize:21,color:C.ink,margin:"3px 0 0",lineHeight:1.2}}>{title}</h2>
  {sub&&<p style={{color:C.stl,fontSize:12,margin:"3px 0 0"}}>{sub}</p>}</div>);

const Insight=({children})=>(<div style={{background:C.gnL,border:`1.5px solid ${C.gn}33`,borderRadius:10,padding:"13px 16px",margin:"12px 0"}}>
  <div style={{fontWeight:700,fontSize:10,color:C.gn,marginBottom:3,letterSpacing:0.5}}>★ KEY INSIGHT</div>
  <div style={{fontSize:12,color:C.ink,lineHeight:1.65}}>{children}</div></div>);

const Grid4=({items})=>(<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
  {items.map((c,i)=>(<div key={i} style={{background:c.bg,border:`1.5px solid ${c.color}22`,borderRadius:10,padding:"13px 15px"}}>
    <div style={{fontWeight:700,fontSize:10,color:c.color,letterSpacing:0.8,marginBottom:7}}>{c.title}</div>
    {c.items?.map((x,j)=><div key={j} style={{fontSize:11,color:C.ink,lineHeight:1.7}}>• {typeof x==="string"?x:`${x.item||x.action} ${x.score?`[${x.score}/5]`:x.time?`[${x.time}]`:""}`}</div>)}
    {c.total!==undefined&&<div style={{marginTop:5,fontWeight:700,fontSize:10.5,color:c.color}}>Total: {c.total}</div>}
  </div>))}</div>);

const ActTable=({actions,title,headers})=>(<div style={{margin:"13px 0"}}>
  <h3 style={{fontFamily:fs,fontSize:14.5,color:C.ink,marginBottom:9}}>{title}</h3>
  <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
    <thead><tr style={{background:C.ink}}>{headers.map(h=><th key={h} style={{color:C.wh,padding:"8px 9px",textAlign:"left",fontSize:10,fontWeight:600}}>{h}</th>)}</tr></thead>
    <tbody>{actions?.map((a,i)=>(<tr key={i} style={{background:i%2?C.cld:C.wh,borderBottom:`1px solid ${C.bdrL}`}}>
      <td style={{padding:"8px 9px",fontWeight:600,color:C.ink,minWidth:95}}>{a.action}</td>
      <td style={{padding:"8px 9px",color:C.gn,fontWeight:700}}>{a.cost}</td>
      <td style={{padding:"8px 9px",color:C.chr}}>{a.time}</td>
      <td style={{padding:"8px 9px"}}><span style={{background:a.impact?.includes("TRÈS")||a.impact?.includes("VERY")?C.gd:a.impact?.includes("ÉLEV")||a.impact?.includes("HIGH")?C.gn:C.stl,color:C.wh,padding:"2px 6px",borderRadius:4,fontSize:9,fontWeight:700}}>{a.impact}</span></td>
      <td style={{padding:"8px 9px",color:C.stl,fontSize:10.5,lineHeight:1.5,maxWidth:210}}>{a.detail}</td>
    </tr>))}</tbody></table></div></div>);

/* ═══════════════════════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════════════════════ */
export default function App(){
  const[lang,setLang]=useState("fr");
  const[view,setView]=useState("landing");
  const[tierIdx,setTierIdx]=useState(null);
  const[step,setStep]=useState(0);
  const[fd,setFd]=useState({});
  const[report,setReport]=useState(null);
  const[progress,setProgress]=useState(0);
  const[phase,setPhase]=useState("");
  const[error,setError]=useState(null);
  const[code,setCode]=useState("");
  const[disc,setDisc]=useState(0);

  const t=i18n[lang];
  const tier=tierIdx!==null?TIER_META[tierIdx]:null;
  const tierText=tierIdx!==null?t.pricing.tiers[tierIdx]:null;
  const uf=(k,v)=>setFd(p=>({...p,[k]:v}));
  const steps=t.intake.steps;
  const ok=()=>steps[step].fields.filter(f=>f.r).every(f=>fd[f.k]?.trim?.());
  const gp=(t)=>disc>0?Math.round(t.price*(1-disc/100)):t.price;
  const applyCode=()=>{const m={"FIRST20":20,"COMEBACK15":15,"REFERRAL25":25,"VIP30":30};if(m[code.toUpperCase()])setDisc(m[code.toUpperCase()]);};
  const toggleLang=()=>{setLang(l=>l==="fr"?"en":"fr");};

  const goToPayment=()=>{window.open(tier.stripe,"_blank");setView("postpay");};

  const generateReport=async()=>{
    setView("gen");setProgress(0);setError(null);
    const ph=t.gen.phases;let pi=0;
    const iv=setInterval(()=>{if(pi<ph.length){setPhase(ph[pi]);setProgress(Math.min(88,((pi+1)/ph.length)*88));pi++;}},3500);
    const prompt=`Full strategic analysis for:\nNAME: ${fd.name} | ACTIVITY: ${fd.activity} | EXP: ${fd.experience}\nSITE: ${fd.website||"N/A"} | LINKEDIN: ${fd.linkedin||"N/A"}\nSERVICES: ${fd.services}\nTARGET CLIENT: ${fd.target}\nPRICING: ${fd.pricing} | MONTHLY REV: ${fd.revenue}\nCLIENT SOURCES: ${fd.sources}\nCOMPETITORS: ${fd.competitors}\nDIFFERENTIATION: ${fd.diff||"Not identified"}\nGOAL: ${fd.goal} — ${fd.goal_num}\nBLOCKER: ${fd.blocker}\nPAST ATTEMPTS: ${fd.tried||"None"}\nSPECIFIC REQUESTS: ${fd.special||"None"}\n\nProduce the complete analysis JSON. ONLY valid JSON.`;
    try{
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:8000,system:getSysPrompt(lang),messages:[{role:"user",content:prompt}]})});
      clearInterval(iv);if(!res.ok){const e=await res.json().catch(()=>({}));throw new Error(e.error?.message||`Error ${res.status}`);}
      const d=await res.json();const txt=(d.content||[]).map(c=>c.text||"").join("").replace(/```json|```/g,"").trim();
      let parsed;try{parsed=JSON.parse(txt);}catch(e){const m=txt.match(/\{[\s\S]*\}/);if(m)parsed=JSON.parse(m[0]);else throw new Error("JSON parse error");}
      setProgress(100);setPhase(t.gen.done);setTimeout(()=>{setReport(parsed);setView("report");},800);
    }catch(err){clearInterval(iv);setError(err.message);}
  };

  const LangBtn=()=>(<button onClick={toggleLang} style={{padding:"6px 12px",borderRadius:5,border:`1px solid ${C.sil}`,background:"transparent",color:C.stl,fontSize:11,fontWeight:700,fontFamily:ff,cursor:"pointer",letterSpacing:1}}>{t.langSwitch}</button>);

  /* ═════════ LANDING ═════════ */
  if(view==="landing")return(
    <div style={{minHeight:"100vh",background:C.bg,fontFamily:ff}}>
      <nav style={{background:C.wh,borderBottom:`1px solid ${C.bdr}`,padding:"11px 0",position:"sticky",top:0,zIndex:50}}>
        <div style={{maxWidth:1060,margin:"0 auto",padding:"0 24px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{display:"flex",alignItems:"center",gap:7}}><div style={{width:25,height:25,borderRadius:5,background:C.ink,display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:C.gd,fontFamily:fs,fontWeight:800,fontSize:12}}>V</span></div><span style={{fontWeight:700,fontSize:14,color:C.ink}}>Vaultis</span></div>
          <div style={{display:"flex",gap:18,alignItems:"center"}}>{[t.nav.method,t.nav.results,t.nav.offers].map(x=><a key={x} href={`#s_${x}`} style={{fontSize:12,color:C.chr,textDecoration:"none",fontWeight:500}}>{x}</a>)}<LangBtn/>
            <button onClick={()=>document.getElementById("s_"+t.nav.offers)?.scrollIntoView({behavior:"smooth"})} style={{padding:"7px 16px",borderRadius:6,border:"none",background:C.ink,color:C.wh,fontWeight:600,fontSize:11.5,fontFamily:ff,cursor:"pointer"}}>{t.nav.cta}</button></div>
        </div></nav>

      {/* HERO */}
      <section style={{background:`linear-gradient(168deg,${C.ink},${C.gra})`,padding:"68px 0 56px",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-80,right:-60,width:360,height:360,borderRadius:"50%",background:`radial-gradient(circle,${C.gd}06,transparent 70%)`}}/>
        <div style={{maxWidth:1060,margin:"0 auto",padding:"0 24px",position:"relative",zIndex:1,display:"grid",gridTemplateColumns:"1.2fr 0.8fr",gap:44,alignItems:"center"}}>
          <div>
            <div style={{display:"inline-flex",alignItems:"center",gap:9,padding:"7px 13px",background:"rgba(166,124,0,0.12)",borderRadius:7,border:"1px solid rgba(166,124,0,0.2)",marginBottom:18}}>
              <div style={{width:30,height:30,borderRadius:"50%",background:`linear-gradient(135deg,${C.gd},${C.gdS})`,display:"flex",alignItems:"center",justifyContent:"center",color:C.wh,fontFamily:fs,fontWeight:800,fontSize:13}}>V</div>
              <div><div style={{fontSize:10,fontWeight:700,color:C.gdS}}>{t.hero.badge}</div><div style={{fontSize:8.5,color:"rgba(255,255,255,0.5)"}}>{t.hero.badgeSub}</div></div></div>
            <h1 style={{fontFamily:fs,fontSize:"clamp(25px,3.6vw,38px)",color:C.wh,margin:"0 0 13px",lineHeight:1.15}}>{t.hero.h1a}<br/>{t.hero.h1b} <span style={{color:C.gdS}}>{t.hero.h1c}</span></h1>
            <p style={{fontSize:14,color:C.sil,lineHeight:1.7,maxWidth:480,marginBottom:22}}>{t.hero.p}</p>
            <div style={{display:"flex",gap:11,flexWrap:"wrap",marginBottom:18}}>
              <button onClick={()=>document.getElementById("s_"+t.nav.offers)?.scrollIntoView({behavior:"smooth"})} style={{padding:"12px 26px",borderRadius:6,border:"none",background:C.gd,color:C.wh,fontWeight:700,fontSize:13,fontFamily:ff,cursor:"pointer",boxShadow:`0 4px 14px ${C.gd}44`}}>{t.hero.cta1}</button>
              <button onClick={()=>document.getElementById("s_"+t.nav.method)?.scrollIntoView({behavior:"smooth"})} style={{padding:"12px 26px",borderRadius:6,border:"1px solid rgba(255,255,255,0.14)",background:"transparent",color:C.sil,fontWeight:500,fontSize:13,fontFamily:ff,cursor:"pointer"}}>{t.hero.cta2}</button></div>
            <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>{t.hero.trust.map(x=><span key={x} style={{fontSize:10.5,color:"rgba(255,255,255,0.4)",display:"flex",alignItems:"center",gap:4}}><span style={{color:C.gdS}}>✓</span>{x}</span>)}</div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:11}}>
            {[{v:"x99",l:t.stats.roi,c:C.gd},{v:"48h",l:t.stats.del,c:C.wh},{v:"7+",l:t.stats.fw,c:C.gdS},{v:"0€",l:t.stats.inv,c:C.gn+"cc"}].map((s,i)=>
              <div key={i} style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:9,padding:"18px 14px",textAlign:"center"}}>
                <div style={{fontFamily:fs,fontSize:24,color:s.c}}>{s.v}</div><div style={{fontSize:10,color:"rgba(255,255,255,0.4)",marginTop:2}}>{s.l}</div></div>)}</div>
        </div></section>

      {/* METHOD */}
      <section style={{padding:"56px 0",background:C.wh}} id={"s_"+t.nav.method}>
        <div style={{maxWidth:1060,margin:"0 auto",padding:"0 24px"}}>
          <div style={{textAlign:"center",marginBottom:32}}><div style={{fontSize:10,color:C.gd,fontWeight:700,letterSpacing:2}}>{t.method.tag}</div><h2 style={{fontFamily:fs,fontSize:24,color:C.ink,margin:"5px 0"}}>{t.method.h}</h2></div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
            {t.method.cols.map((col,i)=>(<div key={i} style={{background:C.bg,borderRadius:11,padding:"22px 20px",border:`1px solid ${C.bdr}`}}>
              <div style={{fontSize:17,color:C.gd,marginBottom:9}}>{col.icon}</div><h3 style={{fontSize:13.5,fontWeight:700,color:C.ink,marginBottom:10}}>{col.t}</h3>
              {col.items.map((x,j)=><div key={j} style={{fontSize:11.5,color:C.chr,lineHeight:1.8,display:"flex",gap:6}}><span style={{color:C.gn,flexShrink:0}}>✓</span>{x}</div>)}</div>))}
          </div>

          {/* ROI */}
          <div style={{marginTop:36}} id={"s_"+t.nav.results}>
            <div style={{textAlign:"center",marginBottom:18}}><div style={{fontSize:10,color:C.gd,fontWeight:700,letterSpacing:2}}>{t.roi.tag}</div><h2 style={{fontFamily:fs,fontSize:22,color:C.ink,margin:"5px 0"}}>{t.roi.h}</h2></div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:13}}>
              {t.roi.items.map((r,i)=>(<div key={i} style={{background:C.wh,border:`1px solid ${C.bdr}`,borderRadius:10,padding:"16px",position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",top:0,right:0,background:C.gn,color:C.wh,padding:"3px 11px",borderRadius:"0 10px 0 7px",fontSize:11.5,fontWeight:800}}>{r.roi}</div>
                <div style={{fontSize:11.5,fontWeight:700,color:C.ink,marginBottom:9}}>{r.sc}</div>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:7}}>
                  <span style={{fontSize:12.5,color:C.stl}}>{r.b}</span><span style={{color:C.gd,fontWeight:800}}>→</span><span style={{fontSize:12.5,color:C.gn,fontWeight:700}}>{r.a}</span></div>
                <div style={{background:C.gnL,borderRadius:5,padding:"6px 9px",textAlign:"center"}}><span style={{fontSize:12,fontWeight:700,color:C.gn}}>{r.g}</span><span style={{fontSize:10,color:C.stl}}> / {r.inv}</span></div>
              </div>))}</div></div>
        </div></section>

      {/* PRICING */}
      <section style={{padding:"56px 0",background:C.bg}} id={"s_"+t.nav.offers}>
        <div style={{maxWidth:1060,margin:"0 auto",padding:"0 24px"}}>
          <div style={{textAlign:"center",marginBottom:32}}><div style={{fontSize:10,color:C.gd,fontWeight:700,letterSpacing:2}}>{t.pricing.tag}</div><h2 style={{fontFamily:fs,fontSize:24,color:C.ink,margin:"5px 0"}}>{t.pricing.h}</h2><p style={{color:C.stl,fontSize:12.5}}>{t.pricing.sub}</p></div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,marginBottom:18}}>
            {TIER_META.map((tm,idx)=>{const tt=t.pricing.tiers[idx];return(
              <div key={tm.id} style={{background:C.wh,borderRadius:13,padding:"26px 22px",border:tm.badge?`2px solid ${C.gd}`:`1px solid ${C.bdr}`,position:"relative",boxShadow:tm.badge?C.shL:C.sh}}>
                {tm.badge&&<div style={{position:"absolute",top:-1,left:"50%",transform:"translateX(-50%)",background:C.gd,color:C.wh,padding:"3px 13px",borderRadius:"0 0 7px 7px",fontSize:9,fontWeight:800,letterSpacing:1}}>{tm.badge}</div>}
                <div style={{fontSize:12,fontWeight:700,color:tm.clr,marginTop:tm.badge?6:0}}>{tt.name}</div>
                <div style={{display:"flex",alignItems:"baseline",gap:3,margin:"3px 0 5px"}}><span style={{fontFamily:fs,fontSize:34,color:C.ink}}>{gp(tm)}</span><span style={{fontSize:12.5,color:C.fog}}>€</span>
                  {disc>0&&<span style={{fontSize:11.5,color:C.fog,textDecoration:"line-through",marginLeft:7}}>{tm.price}€</span>}</div>
                <p style={{fontSize:11.5,color:C.stl,marginBottom:14,lineHeight:1.4}}>{tt.desc}</p>
                {tt.items.map((d,i)=><div key={i} style={{fontSize:11.5,color:C.chr,lineHeight:1.85,display:"flex",gap:6}}><span style={{color:C.gn,flexShrink:0}}>✓</span>{d}</div>)}
                {tm.call>0&&<div style={{fontSize:11.5,color:C.gd,lineHeight:1.85,display:"flex",gap:6,fontWeight:600,marginTop:2}}><span>◆</span>{t.pricing.call.replace("{n}",tm.call)}</div>}
                <button onClick={()=>{setTierIdx(idx);setView("intake");setStep(0);}} style={{width:"100%",marginTop:16,padding:"11px",borderRadius:7,border:"none",fontFamily:ff,fontWeight:700,fontSize:12,cursor:"pointer",background:tm.badge?C.gd:C.ink,color:C.wh,boxShadow:tm.badge?`0 4px 13px ${C.gd}33`:"none"}}>{t.pricing.choose} {tt.name} →</button>
              </div>);})}
          </div>
          <div style={{textAlign:"center",padding:"16px",background:C.wh,borderRadius:9,border:`1px solid ${C.bdr}`}}>
            <div style={{fontSize:11,color:C.stl,marginBottom:7}}>{t.loyalty.label}</div>
            <div style={{display:"flex",gap:7,justifyContent:"center"}}><input value={code} onChange={e=>setCode(e.target.value)} placeholder="Code" style={{padding:"8px 13px",border:`1px solid ${C.bdr}`,borderRadius:5,fontSize:12,fontFamily:ff,width:170}}/><button onClick={applyCode} style={{padding:"8px 16px",borderRadius:5,border:"none",background:C.ink,color:C.wh,fontWeight:600,fontSize:11.5,fontFamily:ff,cursor:"pointer"}}>{t.loyalty.btn}</button></div>
            {disc>0&&<div style={{fontSize:11,color:C.gn,fontWeight:700,marginTop:5}}>{t.loyalty.applied.replace("{n}",disc)}</div>}
            <div style={{fontSize:9.5,color:C.fog,marginTop:5}}>{t.loyalty.codes}</div></div>
          <div style={{textAlign:"center",padding:"20px",background:C.gnL,borderRadius:9,border:`1px solid ${C.gn}22`,marginTop:16}}>
            <div style={{fontFamily:fs,fontSize:16,color:C.ink,marginBottom:3}}>{t.guarantee.h}</div><p style={{fontSize:11.5,color:C.stl,maxWidth:420,margin:"0 auto",lineHeight:1.6}}>{t.guarantee.p}</p></div>
        </div></section>

      <footer style={{background:C.ink,padding:"26px 0",textAlign:"center"}}><div style={{fontSize:11,color:C.fog}}>{t.footer.copy}</div><div style={{fontSize:9.5,color:C.stl,marginTop:3}}>{t.footer.sub}</div></footer>
    </div>);

  /* ═════════ INTAKE ═════════ */
  if(view==="intake"){const cs=steps[step];return(
    <div style={{minHeight:"100vh",background:C.bg,fontFamily:ff}}>
      <div style={{background:C.ink,padding:"18px 0",borderBottom:`3px solid ${C.gd}`}}>
        <div style={{maxWidth:680,margin:"0 auto",padding:"0 24px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div><div style={{fontSize:9.5,color:C.gd,fontWeight:700,letterSpacing:2}}>VAULTIS</div><div style={{fontFamily:fs,fontSize:16,color:C.wh,marginTop:2}}>{tierText?.name} — {gp(tier)}€</div></div>
          <div style={{display:"flex",gap:8}}><LangBtn/><button onClick={()=>setView("landing")} style={{padding:"6px 13px",borderRadius:5,border:"1px solid rgba(255,255,255,0.12)",background:"transparent",color:C.sil,fontSize:11,fontFamily:ff,cursor:"pointer"}}>{t.intake.back}</button></div>
        </div></div>
      <div style={{maxWidth:680,margin:"0 auto",padding:"16px 24px 0"}}><div style={{display:"flex",gap:3}}>{steps.map((_,i)=><div key={i} style={{flex:1,height:3,borderRadius:2,background:i<=step?C.gd:C.bdr,transition:"0.3s"}}/>)}</div></div>
      <div style={{maxWidth:680,margin:"0 auto",padding:"14px 24px"}}>
        <div style={{background:C.wh,borderRadius:11,border:`1px solid ${C.bdr}`,overflow:"hidden"}}>
          <div style={{padding:"18px 26px 12px",borderBottom:`1px solid ${C.bdrL}`}}><span style={{fontFamily:fs,fontSize:19,color:C.gd,marginRight:9}}>{cs.n}</span><span style={{fontFamily:fs,fontSize:17,color:C.ink}}>{cs.t}</span></div>
          <div style={{padding:"18px 26px"}}>{cs.fields.map(f=>(<div key={f.k} style={{marginBottom:16}}>
            <label style={{display:"block",fontSize:11.5,fontWeight:600,color:C.ink,marginBottom:4}}>{f.l}{f.r&&<span style={{color:C.rd}}> *</span>}</label>
            {f.t==="select"?<select value={fd[f.k]||""} onChange={e=>uf(f.k,e.target.value)} style={{width:"100%",padding:"9px 11px",border:`1.5px solid ${C.bdr}`,borderRadius:6,fontSize:12,fontFamily:ff,color:C.ink,background:C.wh}}><option value="">...</option>{f.o.map(o=><option key={o} value={o}>{o}</option>)}</select>
            :f.t==="textarea"?<textarea value={fd[f.k]||""} onChange={e=>uf(f.k,e.target.value)} placeholder={f.p} rows={3} style={{width:"100%",padding:"9px 11px",border:`1.5px solid ${C.bdr}`,borderRadius:6,fontSize:12,fontFamily:ff,color:C.ink,resize:"vertical",lineHeight:1.6}}/>
            :<input type="text" value={fd[f.k]||""} onChange={e=>uf(f.k,e.target.value)} placeholder={f.p} style={{width:"100%",padding:"9px 11px",border:`1.5px solid ${C.bdr}`,borderRadius:6,fontSize:12,fontFamily:ff,color:C.ink}}/>}
          </div>))}</div>
          <div style={{display:"flex",justifyContent:"space-between",padding:"12px 26px 18px",borderTop:`1px solid ${C.bdrL}`}}>
            <button onClick={()=>step>0?setStep(step-1):setView("landing")} style={{padding:"9px 18px",borderRadius:6,border:`1px solid ${C.bdr}`,background:C.wh,color:C.stl,fontWeight:600,fontSize:11.5,fontFamily:ff,cursor:"pointer"}}>←</button>
            {step<steps.length-1?<button onClick={()=>ok()&&setStep(step+1)} disabled={!ok()} style={{padding:"9px 22px",borderRadius:6,border:"none",background:ok()?C.ink:C.bdr,color:ok()?C.wh:C.fog,fontWeight:700,fontSize:12,fontFamily:ff,cursor:ok()?"pointer":"not-allowed"}}>{t.intake.next}</button>
            :<button onClick={goToPayment} disabled={!ok()} style={{padding:"11px 26px",borderRadius:6,border:"none",background:ok()?C.gd:C.bdr,color:ok()?C.wh:C.fog,fontWeight:700,fontSize:12.5,fontFamily:ff,cursor:ok()?"pointer":"not-allowed",boxShadow:ok()?`0 4px 13px ${C.gd}33`:"none"}}>{t.intake.pay.replace("{p}",gp(tier))}</button>}
          </div></div></div></div>);}

  /* ═════════ POST PAYMENT ═════════ */
  if(view==="postpay")return(<div style={{minHeight:"100vh",background:C.bg,fontFamily:ff,display:"flex",alignItems:"center",justifyContent:"center"}}>
    <div style={{maxWidth:500,width:"100%",margin:"24px",background:C.wh,borderRadius:13,border:`1px solid ${C.bdr}`,overflow:"hidden",boxShadow:C.shL}}>
      <div style={{background:C.ink,padding:"34px 26px",textAlign:"center"}}>
        <div style={{width:52,height:52,borderRadius:"50%",background:C.gd,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px"}}><span style={{color:C.wh,fontSize:20,fontWeight:800}}>✓</span></div>
        <h2 style={{fontFamily:fs,color:C.wh,fontSize:20,margin:"0 0 5px"}}>{t.postpay.h}</h2><p style={{color:C.sil,fontSize:12.5}}>{t.postpay.p}</p></div>
      <div style={{padding:"26px"}}><button onClick={generateReport} style={{width:"100%",padding:"13px",borderRadius:7,border:"none",background:`linear-gradient(135deg,${C.gd},${C.gdS})`,color:C.wh,fontWeight:700,fontSize:13.5,fontFamily:ff,cursor:"pointer",boxShadow:`0 4px 14px ${C.gd}33`,marginBottom:12}}>{t.postpay.cta}</button>
        <p style={{fontSize:10.5,color:C.fog,textAlign:"center",lineHeight:1.6}}>{t.postpay.note}</p></div></div></div>);

  /* ═════════ GENERATING ═════════ */
  if(view==="gen")return(<div style={{minHeight:"100vh",background:C.ink,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:ff}}>
    <div style={{textAlign:"center",maxWidth:440,padding:28}}>
      <div style={{width:68,height:68,margin:"0 auto 18px",borderRadius:"50%",border:`3px solid ${C.gd}`,borderTopColor:"transparent",animation:"spin 1s linear infinite"}}/>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <h2 style={{fontFamily:fs,color:C.wh,fontSize:20,margin:"0 0 9px"}}>{t.gen.h}</h2><p style={{color:C.sil,fontSize:13,marginBottom:24}}>{phase}</p>
      <div style={{background:"rgba(255,255,255,0.08)",borderRadius:5,height:5,overflow:"hidden"}}><div style={{height:"100%",background:C.gd,borderRadius:5,width:`${progress}%`,transition:"width 0.5s"}}/></div>
      <p style={{color:C.fog,fontSize:10.5,marginTop:7}}>{Math.round(progress)}%</p>
      {error&&<div style={{background:C.rdL,border:`1.5px solid ${C.rd}`,borderRadius:9,padding:16,marginTop:18,textAlign:"left"}}>
        <div style={{fontWeight:700,color:C.rd,fontSize:11.5,marginBottom:3}}>{t.gen.err}</div><div style={{fontSize:11.5,color:C.ink}}>{error}</div>
        <button onClick={()=>{setView("intake");setStep(steps.length-1);}} style={{marginTop:9,padding:"8px 16px",borderRadius:5,border:"none",background:C.gd,color:C.wh,fontWeight:600,fontSize:11.5,fontFamily:ff,cursor:"pointer"}}>{t.gen.errBack}</button></div>}
    </div></div>);

  /* ═════════ REPORT ═════════ */
  if(view==="report"&&report){const r=report;const rp=t.report;return(
    <div style={{minHeight:"100vh",background:C.bg,fontFamily:ff}}>
      <div style={{background:C.ink,padding:"32px 0",borderBottom:`3px solid ${C.gd}`}}>
        <div style={{maxWidth:860,margin:"0 auto",padding:"0 26px",display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div><div style={{fontSize:9.5,color:C.gd,fontWeight:700,letterSpacing:2}}>{rp.tag}</div>
            <h1 style={{fontFamily:fs,color:C.wh,fontSize:24,margin:"5px 0 3px"}}>{rp.h}</h1>
            <p style={{color:C.sil,fontSize:12.5}}>{rp.for} <strong style={{color:C.wh}}>{fd.name}</strong> — {fd.activity}</p>
            <div style={{display:"flex",gap:10,marginTop:18,flexWrap:"wrap"}}>
              {[{v:`${r.competitiveness_score?.overall}/10`,l:rp.kpis.score,c:C.gd},{v:`${r.differentiation_angles?.length||3}`,l:rp.kpis.angles,c:C.gn},{v:`${r.pricing_strategy?.gap_pct}%`,l:rp.kpis.gap,c:C.rd},{v:"0€",l:rp.kpis.invest,c:C.chr}].map(k=>
                <div key={k.l} style={{background:k.c,borderRadius:7,padding:"10px 14px",minWidth:100,textAlign:"center"}}><div style={{fontFamily:fs,fontSize:17,color:C.wh}}>{k.v}</div><div style={{fontSize:9,color:"rgba(255,255,255,0.6)"}}>{k.l}</div></div>)}</div></div>
          <LangBtn/></div></div>

      <div style={{maxWidth:860,margin:"0 auto",padding:"0 26px 56px"}}>
        <SH n="01" title={rp.s1}/><div style={{background:C.wh,borderRadius:11,padding:"22px 26px",boxShadow:C.sh}}><p style={{fontSize:13,lineHeight:1.7,color:C.ink}}>{r.executive_summary?.situation}</p><h3 style={{fontFamily:fs,fontSize:14.5,color:C.ink,margin:"14px 0 9px"}}>{rp.s1findings}</h3>{r.executive_summary?.key_findings?.map((f,i)=><div key={i} style={{display:"flex",gap:7,marginBottom:5,fontSize:12,lineHeight:1.6}}><span style={{color:C.gd,fontWeight:700,flexShrink:0}}>{i+1}.</span><span style={{color:C.ink}}>{f}</span></div>)}<Insight>{r.executive_summary?.main_recommendation}</Insight></div>

        <SH n="02" title={rp.s2} sub={rp.s2sub}/><div style={{background:C.wh,borderRadius:11,padding:"18px 26px",boxShadow:C.sh}}><div style={{display:"flex",justifyContent:"center"}}><Gauge score={r.competitiveness_score?.overall||0} label={rp.scoreLabel}/></div><RadarViz data={r.competitiveness_score}/>{r.competitiveness_score?.dimensions?.map((d,i)=><div key={i} style={{display:"flex",gap:9,padding:"7px 0",borderBottom:`1px solid ${C.bdrL}`,fontSize:11.5}}><span style={{fontWeight:700,color:C.ink,minWidth:120}}>{d.name}</span><span style={{color:C.gd,fontWeight:700,minWidth:30}}>{d.score}/10</span><span style={{color:C.stl,flex:1}}>{d.analysis}</span></div>)}</div>

        <SH n="03" title={rp.s3} sub={rp.s3sub}/><div style={{background:C.wh,borderRadius:11,padding:"18px 26px",boxShadow:C.sh}}><CompBars comps={r.competitors} you={fd.name}/>{r.competitors?.map((c,i)=><div key={i} style={{padding:"12px 0",borderBottom:`1px solid ${C.bdrL}`}}><div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}><h4 style={{margin:0,color:C.ink,fontSize:12.5}}>{c.name} <span style={{color:C.fog,fontWeight:400,fontSize:11}}>— {c.positioning}</span></h4><span style={{background:C.gd,color:C.wh,padding:"1px 8px",borderRadius:9,fontSize:10,fontWeight:700}}>{c.score}/10</span></div><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9,fontSize:11}}><div><span style={{color:C.gn,fontWeight:600,fontSize:10}}>{rp.strengths}</span>{c.strengths?.map((s,j)=><div key={j} style={{color:C.ink,marginLeft:5}}>• {s}</div>)}</div><div><span style={{color:C.rd,fontWeight:600,fontSize:10}}>{rp.weaknesses}</span>{c.weaknesses?.map((w,j)=><div key={j} style={{color:C.ink,marginLeft:5}}>• {w}</div>)}</div></div></div>)}</div>

        <SH n="04" title={rp.s4} sub={rp.s4sub}/><div style={{background:C.wh,borderRadius:11,padding:"18px 26px",boxShadow:C.sh}}><ValueCurve data={r.blue_ocean}/><div style={{marginTop:14}}><Grid4 items={[{title:rp.elim,items:r.blue_ocean?.eliminate,bg:C.rdL,color:C.rd},{title:rp.reduce,items:r.blue_ocean?.reduce,bg:C.gdL,color:C.gd},{title:rp.raise,items:r.blue_ocean?.raise,bg:C.blL,color:C.bl},{title:rp.create,items:r.blue_ocean?.create,bg:C.gnL,color:C.gn}]}/></div></div>

        <SH n="05" title={rp.s5} sub={rp.s5sub}/><div style={{background:C.wh,borderRadius:11,padding:"18px 26px",boxShadow:C.sh}}><div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:9,marginBottom:10}}>{[{t:rp.funcJobs,d:r.jtbd?.functional_jobs,c:C.chr,b:C.cld},{t:rp.emoJobs,d:r.jtbd?.emotional_jobs,c:C.gd,b:C.gdL},{t:rp.socJobs,d:r.jtbd?.social_jobs,c:C.gn,b:C.gnL}].map(j=><div key={j.t} style={{background:j.b,borderRadius:8,padding:"11px 13px"}}><div style={{fontWeight:700,fontSize:10,color:j.c,marginBottom:5}}>{j.t}</div>{j.d?.map((x,i)=><div key={i} style={{fontSize:11,color:C.ink,lineHeight:1.7}}>• {x}</div>)}</div>)}</div><Grid4 items={[{title:rp.gains,items:r.jtbd?.gains,bg:C.gnL,color:C.gn},{title:rp.pains,items:r.jtbd?.pains,bg:C.rdL,color:C.rd}]}/></div>

        <SH n="06" title={rp.s6} sub={rp.s6sub}/><div style={{background:C.wh,borderRadius:11,padding:"18px 26px",boxShadow:C.sh}}><Grid4 items={[{title:rp.str,items:r.swot?.strengths,bg:C.gnL,color:C.gn,total:r.swot?.strengths?.reduce((a,b)=>a+b.score,0)+"/"+r.swot?.strengths?.length*5},{title:rp.wk,items:r.swot?.weaknesses,bg:C.rdL,color:C.rd,total:r.swot?.weaknesses?.reduce((a,b)=>a+b.score,0)+"/"+r.swot?.weaknesses?.length*5},{title:rp.opp,items:r.swot?.opportunities,bg:C.blL,color:C.bl,total:r.swot?.opportunities?.reduce((a,b)=>a+b.score,0)+"/"+r.swot?.opportunities?.length*5},{title:rp.thr,items:r.swot?.threats,bg:C.gdL,color:C.gd,total:r.swot?.threats?.reduce((a,b)=>a+b.score,0)+"/"+r.swot?.threats?.length*5}]}/></div>

        <SH n="07" title={rp.s7}/>{r.differentiation_angles?.map((a,i)=><div key={i} style={{background:C.wh,borderRadius:11,padding:"20px 26px",boxShadow:C.sh,marginBottom:12,borderLeft:`4px solid ${[C.gd,C.gn,C.chr][i%3]}`}}><h3 style={{fontFamily:fs,fontSize:16,color:C.ink,margin:"0 0 5px"}}>#{i+1} — {a.title}</h3><p style={{fontSize:12,lineHeight:1.6,color:C.ink,margin:"0 0 7px"}}><strong>{rp.why}</strong> {a.why}</p><p style={{fontSize:12,lineHeight:1.6,color:C.ink,margin:"0 0 7px"}}><strong>{rp.how}</strong> {a.how}</p><div style={{background:C.bg,borderRadius:6,padding:"9px 13px",marginBottom:7}}><div style={{fontSize:9.5,color:C.gd,fontWeight:700,marginBottom:2}}>{rp.pitch}</div><div style={{fontSize:12,color:C.ink,fontStyle:"italic"}}>"{a.pitch}"</div></div><div style={{display:"flex",gap:13,fontSize:11}}><span><strong style={{color:C.gn}}>{rp.cost}</strong> {a.cost}</span><span><strong style={{color:C.chr}}>{rp.time}</strong> {a.time}</span><span><strong style={{color:C.gd}}>{rp.risk}</strong> {a.risk}</span></div></div>)}

        <SH n="08" title={rp.s8}/><div style={{background:C.wh,borderRadius:11,padding:"18px 26px",boxShadow:C.sh}}><ActTable actions={r.action_plan?.week_1_2} title={rp.s8w1} headers={rp.actH}/><ActTable actions={r.action_plan?.week_3_4} title={rp.s8w2} headers={rp.actH}/></div>

        <SH n="09" title={rp.s9}/><div style={{background:C.wh,borderRadius:11,padding:"18px 26px",boxShadow:C.sh}}><ProjViz data={r.financial_projections}/>{r.financial_projections?.scenarios?.map((s,i)=><div key={i} style={{display:"flex",gap:12,padding:"9px 0",borderBottom:`1px solid ${C.bdrL}`,fontSize:12}}><span style={{fontWeight:700,color:[C.gd,C.chr,C.gn][i],minWidth:68}}>{s.name}</span><span style={{color:C.ink,flex:1}}>{s.assumptions}</span><span style={{fontWeight:700,color:[C.gd,C.chr,C.gn][i]}}>{s.month_6?.toLocaleString()}€/mo</span></div>)}</div>

        <SH n="10" title={rp.s10}/><div style={{background:C.wh,borderRadius:11,padding:"18px 26px",boxShadow:C.sh}}><Grid4 items={[{title:rp.qw,items:r.priority_matrix?.quick_wins,bg:C.gnL,color:C.gn},{title:rp.strat,items:r.priority_matrix?.strategic,bg:C.blL,color:C.bl},{title:rp.fill,items:r.priority_matrix?.fillers,bg:C.gdL,color:C.gd},{title:rp.avoid,items:r.priority_matrix?.avoid,bg:C.rdL,color:C.rd}]}/></div>

        <div style={{marginTop:44,padding:"24px",background:C.gdL,borderRadius:11,border:`1px solid ${C.gd}22`,textAlign:"center"}}><div style={{fontFamily:fs,fontSize:16.5,color:C.ink,marginBottom:5}}>{rp.loyalty.h}</div><p style={{fontSize:12,color:C.stl,lineHeight:1.6,maxWidth:460,margin:"0 auto"}}>{rp.loyalty.p}</p></div>

        <div style={{textAlign:"center",marginTop:24,padding:"18px 0",borderTop:`2px solid ${C.gd}`}}><div style={{fontSize:10,color:C.gd,fontWeight:700,letterSpacing:2}}>VAULTIS</div><p style={{color:C.fog,fontSize:10.5,margin:"5px 0"}}>{t.footer.sub}</p>
          <button onClick={()=>{setView("landing");setReport(null);setFd({});setStep(0);}} style={{marginTop:8,padding:"9px 22px",borderRadius:6,border:`1.5px solid ${C.gd}`,background:"transparent",color:C.gd,fontWeight:700,fontSize:11.5,fontFamily:ff,cursor:"pointer"}}>{rp.newReport}</button></div>
      </div></div>);}

  return null;
}
