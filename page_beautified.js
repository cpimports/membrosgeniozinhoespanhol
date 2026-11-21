(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[974],{
1730:(e,a,t)=>{
"use strict";
t.r(a),t.d(a,{
default:()=>ep
}
);
var s=t(5155),r=t(2115),i=t(6766),o=t(9434);
let l=r.forwardRef((e,a)=>{
let{
className:t,...r
}
=e;
return(0,s.jsx)("div",{
ref:a,className:(0,o.cn)("rounded-lg border bg-card text-card-foreground shadow-sm",t),...r
}
)
}
);
l.displayName="Card";
let d=r.forwardRef((e,a)=>{
let{
className:t,...r
}
=e;
return(0,s.jsx)("div",{
ref:a,className:(0,o.cn)("flex flex-col space-y-1.5 p-6",t),...r
}
)
}
);
d.displayName="CardHeader";
let n=r.forwardRef((e,a)=>{
let{
className:t,...r
}
=e;
return(0,s.jsx)("div",{
ref:a,className:(0,o.cn)("text-2xl font-semibold leading-none tracking-tight",t),...r
}
)
}
);
n.displayName="CardTitle";
let c=r.forwardRef((e,a)=>{
let{
className:t,...r
}
=e;
return(0,s.jsx)("div",{
ref:a,className:(0,o.cn)("text-sm text-muted-foreground",t),...r
}
)
}
);
c.displayName="CardDescription";
let m=r.forwardRef((e,a)=>{
let{
className:t,...r
}
=e;
return(0,s.jsx)("div",{
ref:a,className:(0,o.cn)("p-6 pt-0",t),...r
}
)
}
);
m.displayName="CardContent";
let p=r.forwardRef((e,a)=>{
let{
className:t,...r
}
=e;
return(0,s.jsx)("div",{
ref:a,className:(0,o.cn)("flex items-center p-6 pt-0",t),...r
}
)
}
);
p.displayName="CardFooter";
let x=r.forwardRef((e,a)=>{
let{
className:t,type:r,...i
}
=e;
return(0,s.jsx)("input",{
type:r,className:(0,o.cn)("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",t),ref:a,...i
}
)
}
);
x.displayName="Input";
var u=t(9708),g=t(2085);
let h=(0,g.F)("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",{
variants:{
variant:{
default:"bg-primary text-primary-foreground hover:bg-primary/90",destructive:"bg-destructive text-destructive-foreground hover:bg-destructive/90",outline:"border border-input bg-background hover:bg-accent hover:text-accent-foreground",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",ghost:"hover:bg-accent hover:text-accent-foreground",link:"text-primary underline-offset-4 hover:underline"
}
,size:{
default:"h-10 px-4 py-2",sm:"h-9 rounded-md px-3",lg:"h-11 rounded-md px-8",icon:"h-10 w-10"
}

}
,defaultVariants:{
variant:"default",size:"default"
}

}
),f=r.forwardRef((e,a)=>{
let{
className:t,variant:r,size:i,asChild:l=!1,...d
}
=e,n=l?u.DX:"button";
return(0,s.jsx)(n,{
className:(0,o.cn)(h({
variant:r,size:i,className:t
}
)),ref:a,...d
}
)
}
);
f.displayName="Button";
let v=(0,g.F)("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",{
variants:{
variant:{
default:"border-transparent bg-primary text-primary-foreground hover:bg-primary/80",secondary:"border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",destructive:"border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",outline:"text-foreground"
}

}
,defaultVariants:{
variant:"default"
}

}
);
function b(e){
let{
className:a,variant:t,...r
}
=e;
return(0,s.jsx)("div",{
className:(0,o.cn)(v({
variant:t
}
),a),...r
}
)
}
var j=t(4261);
function N(e){
let{
activity:a,onView:t
}
=e;
return(0,s.jsxs)(l,{
className:"flex flex-col overflow-hidden bg-card border border-border/80 shadow-xs hover:shadow-lg hover:border-primary/40 transition-all duration-300 rounded-xl group",children:[(0,s.jsxs)(d,{
className:"p-0 relative aspect-video bg-muted overflow-hidden",children:[(0,s.jsx)(i.default,{
unoptimized:!0,src:a.thumbnailUrl,alt:"Thumbnail da atividade ".concat(a.title),width:400,height:250,className:"w-full h-full object-cover transition-transform duration-300 group-hover:scale-105","data-ai-hint":a.aiHint
}
),(0,s.jsx)("div",{
className:"absolute top-2 left-2 flex items-center gap-1.5 flex-wrap",children:(0,s.jsx)(b,{
variant:"secondary",className:"bg-white/95 backdrop-blur-xs text-primary font-semibold text-xs shadow-xs px-2 py-0.5",children:a.category
}
)
}
)]
}
),(0,s.jsx)(m,{
className:"p-4 flex-grow flex flex-col justify-between gap-2",children:(0,s.jsx)("div",{
children:(0,s.jsx)(n,{
className:"text-sm sm:text-base font-bold leading-snug line-clamp-2 text-foreground group-hover:text-primary transition-colors",children:a.title
}
)
}
)
}
),(0,s.jsx)(p,{
className:"p-4 pt-0",children:(0,s.jsx)(f,{
size:"sm",className:"w-full text-xs font-semibold gap-1.5 shadow-xs",asChild:!0,children:(0,s.jsxs)("a",{
href:a.pdfUrl,target:"_blank",rel:"noopener noreferrer",children:[(0,s.jsx)(j.A,{
className:"h-3.5 w-3.5"
}
)," Abrir Drive"]
}
)
}
)
}
)]
}
)
}
var w=t(3651),y=t(5318);
let U=w.bL;
w.l9;
let A=w.ZL;
w.bm;
let F=r.forwardRef((e,a)=>{
let{
className:t,...r
}
=e;
return(0,s.jsx)(w.hJ,{
ref:a,className:(0,o.cn)("fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",t),...r
}
)
}
);
F.displayName=w.hJ.displayName;
let k=r.forwardRef((e,a)=>{
let{
className:t,children:r,...i
}
=e;
return(0,s.jsxs)(A,{
children:[(0,s.jsx)(F,{

}
),(0,s.jsxs)(w.UC,{
ref:a,className:(0,o.cn)("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",t),...i,children:[r,(0,s.jsxs)(w.bm,{
className:"absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",children:[(0,s.jsx)(y.A,{
className:"h-4 w-4"
}
),(0,s.jsx)("span",{
className:"sr-only",children:"Close"
}
)]
}
)]
}
)]
}
)
}
);
k.displayName=w.UC.displayName;
let C=e=>{
let{
className:a,...t
}
=e;
return(0,s.jsx)("div",{
className:(0,o.cn)("flex flex-col space-y-1.5 text-center sm:text-left",a),...t
}
)
}
;
C.displayName="DialogHeader";
let E=e=>{
let{
className:a,...t
}
=e;
return(0,s.jsx)("div",{
className:(0,o.cn)("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",a),...t
}
)
}
;
E.displayName="DialogFooter";
let H=r.forwardRef((e,a)=>{
let{
className:t,...r
}
=e;
return(0,s.jsx)(w.hE,{
ref:a,className:(0,o.cn)("text-lg font-semibold leading-none tracking-tight",t),...r
}
)
}
);
H.displayName=w.hE.displayName;
let z=r.forwardRef((e,a)=>{
let{
className:t,...r
}
=e;
return(0,s.jsx)(w.VY,{
ref:a,className:(0,o.cn)("text-sm text-muted-foreground",t),...r
}
)
}
);
z.displayName=w.VY.displayName;
var D=t(4601),R=t(8376);
function P(e){
let{
activity:a,isOpen:t,onClose:r
}
=e;
return a?(0,s.jsx)(U,{
open:t,onOpenChange:r,children:(0,s.jsxs)(k,{
className:"sm:max-w-3xl p-0 overflow-hidden border-border bg-card",children:[(0,s.jsxs)(C,{
className:"p-5 pb-3 border-b bg-muted/20",children:[(0,s.jsx)("div",{
className:"flex items-center justify-between gap-3 pr-6",children:(0,s.jsxs)("div",{
className:"flex items-center gap-2",children:[(0,s.jsx)(b,{
variant:"secondary",className:"bg-primary/10 text-primary font-bold text-xs",children:a.category
}
),(0,s.jsx)(b,{
variant:"outline",className:"text-xs text-muted-foreground",children:"Arquivo Digital em PDF"
}
)]
}
)
}
),(0,s.jsx)(H,{
className:"text-xl sm:text-2xl font-bold text-foreground mt-2",children:a.title
}
),(0,s.jsx)(z,{
className:"text-xs sm:text-sm text-muted-foreground",children:"Material exclusivo pronto para imprimir em folha A4."
}
)]
}
),(0,s.jsxs)("div",{
className:"px-5 py-4 max-h-[60vh] overflow-y-auto space-y-4",children:[(0,s.jsx)("div",{
className:"relative aspect-video w-full rounded-xl overflow-hidden border bg-muted shadow-xs",children:(0,s.jsx)(i.default,{
unoptimized:!0,src:a.thumbnailUrl,alt:"Visualiza\xe7\xe3o da atividade ".concat(a.title),width:800,height:500,className:"w-full h-full object-contain","data-ai-hint":a.aiHint
}
)
}
),(0,s.jsxs)("div",{
className:"grid grid-cols-1 sm:grid-cols-2 gap-3 bg-sky-50/50 p-4 rounded-xl border border-sky-100",children:[(0,s.jsxs)("div",{
className:"flex items-start gap-2",children:[(0,s.jsx)(D.A,{
className:"w-4 h-4 text-primary shrink-0 mt-0.5"
}
),(0,s.jsxs)("div",{
children:[(0,s.jsx)("h4",{
className:"text-xs font-bold text-primary",children:"Objetivo Pedag\xf3gico"
}
),(0,s.jsx)("p",{
className:"text-xs text-muted-foreground",children:"Desenvolve aten\xe7\xe3o, coordena\xe7\xe3o e fixa\xe7\xe3o do aprendizado atrav\xe9s do est\xedmulo visual e l\xfadico."
}
)]
}
)]
}
),(0,s.jsxs)("div",{
className:"flex items-start gap-2",children:[(0,s.jsx)(R.A,{
className:"w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
}
),(0,s.jsxs)("div",{
children:[(0,s.jsx)("h4",{
className:"text-xs font-bold text-emerald-700",children:"Como Imprimir"
}
),(0,s.jsx)("p",{
className:"text-xs text-muted-foreground",children:"Recomendado imprimir em folha A4. Para maior durabilidade, sugerimos plastificar e aplicar velcro."
}
)]
}
)]
}
)]
}
)]
}
),(0,s.jsxs)(E,{
className:"p-4 bg-muted/30 border-t flex flex-col sm:flex-row sm:justify-between items-center gap-2",children:[(0,s.jsx)(f,{
variant:"outline",size:"sm",onClick:r,className:"w-full sm:w-auto",children:"Fechar"
}
),(0,s.jsx)(f,{
size:"sm",className:"w-full sm:w-auto gap-2 font-semibold shadow-xs",asChild:!0,children:(0,s.jsxs)("a",{
href:a.pdfUrl,target:"_blank",rel:"noopener noreferrer",children:[(0,s.jsx)(j.A,{
className:"w-4 h-4"
}
),"Acessar Arquivos no Google Drive"]
}
)
}
)]
}
)]
}
)
}
):null
}
var _=t(518),q=t(4815);
function M(e){
let{
activity:a
}
=e;
return(0,s.jsxs)(l,{
className:"flex flex-col overflow-hidden bg-card border-2 border-amber-200/80 shadow-sm hover:shadow-xl hover:border-amber-400 transition-all duration-300 rounded-xl group relative",children:[(0,s.jsx)("div",{
className:"absolute top-2.5 right-2.5 z-10",children:(0,s.jsxs)(b,{
className:"bg-amber-500 text-white font-bold text-[11px] shadow-xs px-2 py-0.5 flex items-center gap-1",children:[(0,s.jsx)(D.A,{
className:"w-3 h-3 fill-white"
}
),"Pre\xe7o Especial de Membro"]
}
)
}
),(0,s.jsx)(d,{
className:"p-0 relative aspect-video bg-muted overflow-hidden",children:(0,s.jsx)(i.default,{
unoptimized:!0,src:a.imageUrl,alt:a.title,width:400,height:250,className:(0,o.cn)("w-full h-full object-cover transition-transform duration-300 group-hover:scale-105",a.imageClassName),"data-ai-hint":a.aiHint
}
)
}
),(0,s.jsxs)(m,{
className:"p-4 sm:p-5 flex-grow flex flex-col justify-between gap-3",children:[(0,s.jsxs)("div",{
children:[(0,s.jsx)(b,{
variant:"secondary",className:"bg-amber-100 text-amber-900 border-amber-300 text-xs font-semibold mb-2",children:a.category
}
),(0,s.jsx)(n,{
className:"text-base sm:text-lg font-bold leading-tight text-foreground group-hover:text-amber-700 transition-colors",children:a.title
}
),(0,s.jsx)(c,{
className:"mt-2 text-xs sm:text-sm text-muted-foreground whitespace-pre-line line-clamp-4 leading-relaxed",children:a.description
}
)]
}
),(0,s.jsxs)("div",{
className:"pt-2 border-t border-border flex items-center gap-1.5 text-xs text-emerald-700 font-medium",children:[(0,s.jsx)(_.A,{
className:"w-4 h-4 text-emerald-600 shrink-0"
}
),(0,s.jsx)("span",{
children:"Acesso imediato no seu e-mail"
}
)]
}
)]
}
),(0,s.jsx)(p,{
className:"p-4 sm:p-5 pt-0 mt-auto",children:(0,s.jsxs)(f,{
className:"w-full text-white font-bold bg-emerald-600 hover:bg-emerald-700 shadow-md hover:shadow-lg transition-all h-10 gap-2 text-sm",onClick:()=>{
window.open(a.purchaseUrl,"_blank","noopener,noreferrer")
}
,children:[(0,s.jsx)(q.A,{
className:"h-4 w-4"
}
),"Garantir com Desconto VIP"]
}
)
}
)]
}
)
}
function O(e){
let{
totalActivities:a
}
=e;
return(0,s.jsx)("header",{
className:"w-full bg-card/95 backdrop-blur-md border border-border shadow-sm rounded-2xl sticky top-2 z-40",children:(0,s.jsx)("div",{
className:"px-4 py-3 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3",children:(0,s.jsxs)("div",{
className:"flex items-center gap-3",children:[(0,s.jsx)(i.default,{
src:"https://i.imgur.com/29Kp6BM.png",alt:"G\xeaniozinho em A\xe7\xe3o Logo",width:44,height:44,className:"w-10 h-10 object-contain",unoptimized:!0
}
),(0,s.jsxs)("div",{
children:[(0,s.jsxs)("div",{
className:"flex items-center gap-2",children:[(0,s.jsx)("span",{
className:"font-bold text-lg text-primary tracking-tight",children:"G\xeaniozinho em A\xe7\xe3o"
}
),(0,s.jsxs)(b,{
variant:"secondary",className:"bg-amber-100 text-amber-800 border-amber-300 text-xs font-semibold px-2 py-0.5 flex items-center gap-1",children:[(0,s.jsx)(D.A,{
className:"w-3 h-3 text-amber-600"
}
),"Membro VIP"]
}
)]
}
),(0,s.jsx)("p",{
className:"text-xs text-muted-foreground hidden sm:block",children:"Portal Exclusivo de Materiais Educativos"
}
)]
}
)]
}
)
}
)
}
)
}
var V=t(7799),S=t(9556);
let T=V.bL,B=r.forwardRef((e,a)=>{
let{
className:t,...r
}
=e;
return(0,s.jsx)(V.q7,{
ref:a,className:(0,o.cn)("border-b",t),...r
}
)
}
);
B.displayName="AccordionItem";
let I=r.forwardRef((e,a)=>{
let{
className:t,children:r,...i
}
=e;
return(0,s.jsx)(V.Y9,{
className:"flex",children:(0,s.jsxs)(V.l9,{
ref:a,className:(0,o.cn)("flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180",t),...i,children:[r,(0,s.jsx)(S.A,{
className:"h-4 w-4 shrink-0 transition-transform duration-200"
}
)]
}
)
}
)
}
);
I.displayName=V.l9.displayName;
let J=r.forwardRef((e,a)=>{
let{
className:t,children:r,...i
}
=e;
return(0,s.jsx)(V.UC,{
ref:a,className:"overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",...i,children:(0,s.jsx)("div",{
className:(0,o.cn)("pb-4 pt-0",t),children:r
}
)
}
)
}
);
J.displayName=V.UC.displayName;
var W=t(7270),G=t(8224);
function L(e){
return(0,s.jsxs)("svg",{
role:"img",viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",fill:"currentColor",...e,children:[(0,s.jsx)("title",{
children:"WhatsApp"
}
),(0,s.jsx)("path",{
d:"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52s-.67-.16-.917-2.207c-.247-.602-.494-.56-.669-.568-.175-.008-.371-.01-.57-.01s-.52.074-.792.372c-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.203 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.052 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.204-1.648a11.822 11.822 0 005.792 1.492h.004c6.556 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
}
)]
}
)
}
function Q(){
return(0,s.jsxs)(l,{
className:"border-border bg-card shadow-xs",children:[(0,s.jsx)(d,{
className:"p-5 sm:p-6 pb-2",children:(0,s.jsxs)("div",{
className:"flex items-center gap-2.5",children:[(0,s.jsx)("div",{
className:"p-2 bg-primary/10 text-primary rounded-lg",children:(0,s.jsx)(W.A,{
className:"w-5 h-5 text-primary"
}
)
}
),(0,s.jsxs)("div",{
children:[(0,s.jsx)(n,{
className:"text-xl font-bold text-primary",children:"Perguntas Frequentes & Central de Ajuda"
}
),(0,s.jsx)(c,{
className:"text-xs sm:text-sm text-muted-foreground mt-0.5",children:"Tire suas d\xfavidas sobre impress\xe3o, montagem e acesso aos materiais."
}
)]
}
)]
}
)
}
),(0,s.jsxs)(m,{
className:"p-5 sm:p-6 pt-2 space-y-4",children:[(0,s.jsx)(T,{
type:"single",collapsible:!0,className:"w-full",children:[{
id:"item-1",question:"Como fa\xe7o para baixar e abrir os materiais?",answer:"Basta clicar no bot\xe3o 'Abrir Drive' em qualquer card ou no bot\xe3o 'Pasta Geral Drive' no topo da p\xe1gina. Os arquivos est\xe3o organizados em pastas no Google Drive em formato PDF, prontos para download e impress\xe3o em qualquer computador, celular ou tablet."
}
,{
id:"item-2",question:"Qual o melhor papel e configura\xe7\xe3o para impress\xe3o?",answer:"Para atividades de tra\xe7ado, pintura e escrita, recomendamos papel sulfite A4 comum (75g ou 90g). Para tabuleiros, jogos de pareamento e cart\xf5es de rotina, sugerimos papel de maior gramatura (Offset 180g ou Papel Fotogr\xe1fico Fosco 180g) para proporcionar maior firmeza nas m\xe3ozinhas."
}
,{
id:"item-3",question:"Como montar os jogos com velcro para durar anos?",answer:"Voc\xea pode plastificar as folhas impressas com Polaseal (laminadora) ou aplicar papel contact transparente frente e verso. Em seguida, recorte as pe\xe7as m\xf3veis e cole pedacinhos de velcro adesivo tipo moeda (redondo). Assim, o material fica 100% reutiliz\xe1vel e muito prazeroso para a crian\xe7a!"
}
,{
id:"item-4",question:"Os materiais s\xe3o adaptados para crian\xe7as at\xedpicas (TEA / TDAH)?",answer:"Sim! Grande parte do acervo (como pareamento visual, cart\xf5es de comunica\xe7\xe3o PECS, rotinas visuais, sem\xe1foro dos alimentos e atividades sensoriais) foi desenhado com alto contraste, instru\xe7\xf5es claras e foco visual para apoiar o desenvolvimento cognitivo e emocional de crian\xe7as at\xedpicas."
}
,{
id:"item-5",question:"Como fa\xe7o para falar com o suporte?",answer:"Nossa equipe est\xe1 dispon\xedvel de segunda a sexta-feira para ajudar voc\xea com qualquer d\xfavida de acesso ou download. Basta clicar no bot\xe3o verde do WhatsApp presente no topo ou no rodap\xe9 do portal."
}
].map(e=>(0,s.jsxs)(B,{
value:e.id,className:"border-b border-border/80",children:[(0,s.jsx)(I,{
className:"text-sm font-semibold text-foreground hover:text-primary transition-colors text-left py-3",children:e.question
}
),(0,s.jsx)(J,{
className:"text-xs sm:text-sm text-muted-foreground leading-relaxed pb-3",children:e.answer
}
)]
}
,e.id))
}
),(0,s.jsxs)("div",{
className:"bg-muted/40 p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left",children:[(0,s.jsxs)("div",{
className:"flex items-center gap-2.5",children:[(0,s.jsx)(G.A,{
className:"w-5 h-5 text-primary shrink-0"
}
),(0,s.jsxs)("div",{
children:[(0,s.jsx)("p",{
className:"text-xs font-bold text-foreground",children:"Ainda tem alguma d\xfavida?"
}
),(0,s.jsx)("p",{
className:"text-[11px] text-muted-foreground",children:"Fale diretamente com nossa equipe pedag\xf3gica pelo WhatsApp."
}
)]
}
)]
}
),(0,s.jsx)(f,{
size:"sm",asChild:!0,className:"bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-semibold shrink-0 w-full sm:w-auto",children:(0,s.jsxs)("a",{
href:"https://wa.me/5514998411853",target:"_blank",rel:"noopener noreferrer",children:[(0,s.jsx)(L,{
className:"w-3.5 h-3.5 mr-1.5 fill-current"
}
),"Chamar no WhatsApp"]
}
)
}
)]
}
)]
}
)]
}
)
}
var Z=t(6570),X=t(1573);
function Y(){
return(0,s.jsx)("footer",{
className:"w-full bg-card border-t border-border mt-12 py-8 text-muted-foreground",children:(0,s.jsxs)("div",{
className:"container mx-auto px-4 space-y-6",children:[(0,s.jsxs)("div",{
className:"flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-border/60",children:[(0,s.jsxs)("div",{
className:"flex items-center gap-3 text-center md:text-left",children:[(0,s.jsx)(i.default,{
src:"https://i.imgur.com/29Kp6BM.png",alt:"G\xeaniozinho em A\xe7\xe3o Logo",width:40,height:40,className:"w-10 h-10 object-contain mx-auto md:mx-0",unoptimized:!0
}
),(0,s.jsxs)("div",{
children:[(0,s.jsx)("p",{
className:"font-bold text-foreground text-sm",children:"G\xeaniozinho em A\xe7\xe3o"
}
),(0,s.jsx)("p",{
className:"text-xs text-muted-foreground",children:"Um mundo onde brincar ensina e aprender encanta!"
}
)]
}
)]
}
),(0,s.jsxs)("div",{
className:"flex items-center gap-4 text-xs",children:[(0,s.jsxs)("div",{
className:"flex items-center gap-1 text-emerald-700 font-medium",children:[(0,s.jsx)(Z.A,{
className:"w-4 h-4 text-emerald-600"
}
),(0,s.jsx)("span",{
children:"Ambiente 100% Seguro"
}
)]
}
),(0,s.jsxs)("div",{
className:"flex items-center gap-1 text-sky-700 font-medium",children:[(0,s.jsx)(X.A,{
className:"w-4 h-4 text-sky-600"
}
),(0,s.jsx)("span",{
children:"Acesso Exclusivo para Membros"
}
)]
}
)]
}
)]
}
),(0,s.jsxs)("div",{
className:"flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-center sm:text-left",children:[(0,s.jsxs)("p",{
className:"max-w-xl text-[11px] leading-relaxed",children:["⚠️ ",(0,s.jsx)("strong",{
children:"Aviso Legal:"
}
)," Este material digital \xe9 de uso exclusivo pessoal e escolar do comprador. \xc9 expressamente proibida a reprodu\xe7\xe3o para fins comerciais, revenda ou compartilhamento p\xfablico."]
}
),(0,s.jsxs)("p",{
className:"text-[11px] shrink-0",children:["\xa9 ",new Date().getFullYear()," G\xeaniozinho em A\xe7\xe3o. Todos os direitos reservados."]
}
)]
}
)]
}
)
}
)
}
var K=t(1550),$=t(4868),ee=t(3081),ea=t(7374),et=t(8646),es=t(4913),er=t(2160);
let ei=[{
id:"alfabetizacao",name:"Alfabetiza\xe7\xe3o",icon:K.A
}
,{
id:"numeros",name:"N\xfameros",icon:$.A
}
,{
id:"sensoriais",name:"Atividades sensoriais",icon:ee.A
}
,{
id:"ensino-completo",name:"Ensino Completo",icon:ea.A
}
,{
id:"jogos-educativos",name:"Jogos Educativos",icon:et.A
}
,{
id:"novidades",name:"Novidades",icon:es.A
}
,{
id:"atividades-extras",name:"Atividades Extras",icon:er.A
}
],eo=[{
id:"extra-6",title:"Caderno de Pareamento",description:"✨ Um material l\xfadico que transforma o estudo em divers\xe3o!\nA crian\xe7a recebe pe\xe7as ilustradas e precisa observar, escolher e colar no lugar certo.\nEnquanto brinca, aprende cores, n\xfameros, letras, formas e animais, desenvolvendo aten\xe7\xe3o, mem\xf3ria, concentra\xe7\xe3o e coordena\xe7\xe3o motora.",category:"Atividade Extra",imageUrl:"https://i.imgur.com/n5HrfDT.jpeg",aiHint:"pairing book",purchaseUrl:"https://pay.cakto.com.br/5zbd3ei_593297"
}
,{
id:"extra-4",title:"Contagem das Batatas",description:"Aprender n\xfameros nunca foi t\xe3o divertido! A crian\xe7a tra\xe7a no pontilhado, conta e completa com batatinhas, desenvolvendo coordena\xe7\xe3o, aten\xe7\xe3o e no\xe7\xe3o de quantidade. S\xe3o 20 n\xfameros para brincar e aprender de forma leve e prazerosa! \uD83E\uDD54\uD83D\uDCDA",category:"Atividade Extra",imageUrl:"https://i.imgur.com/voNHcmo.png",aiHint:"potato counting",purchaseUrl:"https://pay.cakto.com.br/3ft7kjv_575833",imageClassName:"object-bottom"
}
,{
id:"extra-5",title:"Formando Palavras",description:"Um recurso interativo e superdivertido para estimular a alfabetiza\xe7\xe3o! A crian\xe7a gira as partes do jogo, combina letras e forma 30 palavras diferentes, enquanto desenvolve leitura, escrita, consci\xeancia fonol\xf3gica, aten\xe7\xe3o e criatividade.",category:"Atividade Extra",imageUrl:"https://i.imgur.com/vUAZWPi.png",aiHint:"word formation",purchaseUrl:"https://pay.cakto.com.br/ymagtik_575855"
}
,{
id:"extra-1",title:"+150 Atividades Sensoriais - Foco e calma",description:"Cole\xe7\xe3o exclusiva com +150 atividades sensoriais prontas para imprimir! Jogos, texturas e din\xe2micas que ajudam no foco, coordena\xe7\xe3o motora e autorregula\xe7\xe3o. Perfeito para manter a crian\xe7a engajada e diminuir crises em sala de aula.",category:"Atividade Extra",imageUrl:"https://i.imgur.com/pupaV5i.png",aiHint:"sensory activities calming",purchaseUrl:"https://pay.cakto.com.br/wi7akcn_468660"
}
,{
id:"extra-2",title:"Cart\xf5es de Comunica\xe7\xe3o Visual (PECS)",description:"Facilite a comunica\xe7\xe3o do aluno com +200 cart\xf5es ilustrados prontos para imprimir! Ideal para professores de autistas n\xe3o-verbais ou com dificuldade de fala. Use os cart\xf5es para pedir, expressar sentimentos e organizar a rotina sem estresse.",category:"Atividade Extra",imageUrl:"https://i.imgur.com/9AfE7fB.png",aiHint:"communication cards pecs",purchaseUrl:"https://pay.cakto.com.br/g3ufukf_468676"
}
,{
id:"extra-3",title:"Caderno Fonol\xf3gico - Fala, Leitura e Aten\xe7\xe3o",description:"Exerc\xedcios simples e eficazes para estimular a fala, leitura e reconhecimento de sons. Perfeito para crian\xe7as com autismo ou atraso na fala.",category:"Atividade Extra",imageUrl:"https://i.imgur.com/83CCFQE.png",aiHint:"phonological awareness workbook",purchaseUrl:"https://pay.cakto.com.br/3cuq9mw_538271"
}
],el=[{
id:"59",title:"Atividades de Ci\xeancias para Autistas",category:"Novidades",thumbnailUrl:"https://i.imgur.com/MVMjffR.png",pdfUrl:"https://drive.google.com/drive/u/2/folders/12A4UDyNxW7r2E_sz3s7U8Eig4Tpeqywn",isFavorite:!1,aiHint:"science activities autism"
}
,{
id:"58",title:"Painel de Lateralidade",category:"Novidades",thumbnailUrl:"https://i.imgur.com/WR1RFHQ.jpeg",pdfUrl:"https://drive.google.com/drive/u/2/folders/1vZADsjhE9rYrAOFVBObIBWgN9nJOaGZx",isFavorite:!1,aiHint:"laterality panel"
}
,{
id:"57",title:"Tabuleiro das bolinhas",category:"Novidades",thumbnailUrl:"https://i.imgur.com/jJYpAKo.jpeg",pdfUrl:"https://drive.google.com/drive/u/2/folders/12roX9g6KWe7pK2hmWXaXIm4lk3KkTVgp",isFavorite:!1,aiHint:"ball board game"
}
,{
id:"55",title:"+1000 moldes de EVA",category:"Novidades",thumbnailUrl:"https://i.imgur.com/HCOg2Af.png",pdfUrl:"https://drive.google.com/drive/u/1/folders/1iPJkg4WXNDPKxM0XfvJDmem-7o--wXUu?hl=pt_BR",isFavorite:!1,aiHint:"eva craft molds"
}
,{
id:"56",title:"Kit medalhas de incentivo",category:"Novidades",thumbnailUrl:"https://i.imgur.com/QKYazo1.png",pdfUrl:"https://drive.google.com/drive/u/1/folders/1p8UFbydJ5H2DipJ5N1wcrGq-d6OYruje?hl=pt_BR",isFavorite:!1,aiHint:"kids incentive medals"
}
,{
id:"1",title:"Sabe Ler - Autismo",category:"Alfabetiza\xe7\xe3o",thumbnailUrl:"https://i.imgur.com/SvaWc91.jpeg",pdfUrl:"https://drive.google.com/drive/u/4/folders/14qQNTkDYdEyBaJEROknqnEt0Imkg4XXr",isFavorite:!0,aiHint:"child drawing"
}
,{
id:"2",title:"N\xe3o Sabe Ler - Autismo",category:"Alfabetiza\xe7\xe3o",thumbnailUrl:"https://i.imgur.com/YmcoxnN.jpeg",pdfUrl:"https://drive.google.com/drive/u/4/folders/1b-b9IpMcNdMqDWxktQlw_As4C1gUf1V1",isFavorite:!1,aiHint:"child pointing"
}
,{
id:"18",title:"Vamos escrever",category:"Alfabetiza\xe7\xe3o",thumbnailUrl:"https://i.imgur.com/vhEaEg6.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1QpAQ6faz1eWcW2ue4e2k6f8Eeeq-iN2S",isFavorite:!1,aiHint:"writing practice"
}
,{
id:"19",title:"Uno da leitura",category:"Alfabetiza\xe7\xe3o",thumbnailUrl:"https://i.imgur.com/OKwmJd8.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1rQniGYnUN_sT9bq57wcGFiUE9yw79BWw",isFavorite:!1,aiHint:"reading game"
}
,{
id:"26",title:"Nome Pr\xf3prio",category:"Alfabetiza\xe7\xe3o",thumbnailUrl:"https://i.imgur.com/1MVMlOW.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1KnZLIrj5lVWCFzidzwKz3icIYkRObHLi",isFavorite:!1,aiHint:"name writing"
}
,{
id:"8",title:"Caligrafia",category:"Alfabetiza\xe7\xe3o",thumbnailUrl:"https://i.imgur.com/tRpQRss.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1MQJbnDiYW1w0SjrzGRYokFDwRT_DAWnU",isFavorite:!0,aiHint:"tracing lines"
}
,{
id:"34",title:"Escreva as silabas",category:"Alfabetiza\xe7\xe3o",thumbnailUrl:"https://i.imgur.com/aDFuER0.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1nkPv-pmbEC2QHDxEPl155-Pq34ex2Dkj",isFavorite:!1,aiHint:"writing syllables"
}
,{
id:"33",title:"Escrita maluca",category:"Alfabetiza\xe7\xe3o",thumbnailUrl:"https://i.imgur.com/Q71cI03.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1MRdHra0aDU04PwIfQygjmxb1XrF1dooR",isFavorite:!1,aiHint:"creative writing"
}
,{
id:"32",title:"Flu\xeancia leitora",category:"Alfabetiza\xe7\xe3o",thumbnailUrl:"https://i.imgur.com/AObZwIN.png",pdfUrl:"https://drive.google.com/drive/u/2/folders/1hbv7gmSDPlYdAJvg65ucvpQ7SHIfaioh",isFavorite:!1,aiHint:"reading fluency"
}
,{
id:"17",title:"Vogais F\xf4nicas",category:"Alfabetiza\xe7\xe3o",thumbnailUrl:"https://i.imgur.com/52IlwNO.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1Ylq98saTlody6Rse-rK67j0bh-caLR8T",isFavorite:!1,aiHint:"vowels phonics"
}
,{
id:"29",title:"Interpreta\xe7\xe3o de texto",category:"Alfabetiza\xe7\xe3o",thumbnailUrl:"https://i.imgur.com/6hpNx9P.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1mlpZtbw-bMmobRePp4ZTRavW74uZnMj3",isFavorite:!1,aiHint:"text interpretation"
}
,{
id:"25",title:"Que horas s\xe3o",category:"Alfabetiza\xe7\xe3o",thumbnailUrl:"https://i.imgur.com/GfrBAXF.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1inGZVdf16B4G0VgnjyPUy4j2PAoEMUVD",isFavorite:!1,aiHint:"telling time"
}
,{
id:"31",title:"Historias",category:"Alfabetiza\xe7\xe3o",thumbnailUrl:"https://i.imgur.com/pMrrMPw.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1uqwk0ZTh5Xe9g8fLWpeCSfKP7nGir1_d",isFavorite:!1,aiHint:"story time"
}
,{
id:"36",title:"Embaralhe as letras",category:"Alfabetiza\xe7\xe3o",thumbnailUrl:"https://i.imgur.com/fzBH8d8.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/155ka2G-Z5Qn5-0kawPdKHOB7dJZ62ZOI",isFavorite:!1,aiHint:"unscramble letters"
}
,{
id:"50",title:"Alfabeto das boquinhas",category:"Alfabetiza\xe7\xe3o",thumbnailUrl:"https://i.imgur.com/QnaQlOr.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/12JHT9ez2-C56hdZLHnx5ygMu7VIylJv7",isFavorite:!1,aiHint:"mouth alphabet"
}
,{
id:"3",title:"N\xfameros",category:"N\xfameros",thumbnailUrl:"https://i.imgur.com/bYZblCi.jpeg",pdfUrl:"https://drive.google.com/drive/u/4/folders/1l1pZ7p6-RZQoS4ozo8OwH88-T5EeF7Jo",isFavorite:!1,aiHint:"cutting shapes"
}
,{
id:"5",title:"Formas Geom\xe9tricas",category:"N\xfameros",thumbnailUrl:"https://i.imgur.com/W4FXEcV.jpeg",pdfUrl:"https://drive.google.com/drive/u/4/folders/1kWWJU3fIVzuuXNgk9hx4UKhBUup-LBwq",isFavorite:!1,aiHint:"geometric shapes"
}
,{
id:"12",title:"Matem\xe1tica",category:"N\xfameros",thumbnailUrl:"https://i.imgur.com/pv3u289.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/18l9N86Y26RChn8M16RNZe0F6npa4yWjW",isFavorite:!1,aiHint:"math"
}
,{
id:"20",title:"Sorvetinho das contagens",category:"N\xfameros",thumbnailUrl:"https://i.imgur.com/6rxsUJ2.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1i7mQLhtEMd-HkrU7helv9tODZjpBU-dx",isFavorite:!1,aiHint:"counting game"
}
,{
id:"38",title:"Domin\xf3 dos n\xfameros",category:"N\xfameros",thumbnailUrl:"https://i.imgur.com/9Y4bFSe.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1Tj9eBlp1l53k4E0zL5QPOiuTCr5-zi-3",isFavorite:!1,aiHint:"number dominoes"
}
,{
id:"42",title:"Somando com os dedinhos",category:"N\xfameros",thumbnailUrl:"https://i.imgur.com/2Pu9SEt.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1JopL1v99qFiXKOacsu0hMNs__vqSMjRT",isFavorite:!1,aiHint:"finger counting"
}
,{
id:"11",title:"Cores",category:"N\xfameros",thumbnailUrl:"https://i.imgur.com/WI1Sjgj.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1mqrM_wj2xlgUAPRgWyUrw36WFT7yXebl",isFavorite:!1,aiHint:"colors"
}
,{
id:"54",title:"Pareamento Visual e Coordena\xe7\xe3o Motora – Guarda-Chuvas Coloridos",category:"Atividades sensoriais",thumbnailUrl:"https://i.imgur.com/Y8Tg4ns.png",pdfUrl:"https://drive.google.com/drive/u/3/folders/1ZlfFJXHrBLBbhoFFI2Eyxfuo1EyCVmN_",isFavorite:!1,aiHint:"visual pairing"
}
,{
id:"53",title:"Coordena\xe7\xe3o Ritmada",category:"Atividades sensoriais",thumbnailUrl:"https://i.imgur.com/oRWVIpu.png",pdfUrl:"https://drive.google.com/drive/u/3/folders/1Parc_g0dzE9iDRWmaMa7aAoxgbe2VLun",isFavorite:!1,aiHint:"rhythmic coordination"
}
,{
id:"7",title:"Coordena\xe7\xe3o Motora",category:"Atividades sensoriais",thumbnailUrl:"https://i.imgur.com/419fs74.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1Aoe90oiFQ0f8jpowYh0DR_S_olmf0dRQ",isFavorite:!1,aiHint:"motor skills"
}
,{
id:"10",title:"Atividades Sensoriais - Volume 1",category:"Atividades sensoriais",thumbnailUrl:"https://i.imgur.com/KRm2MX1.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1oBgVLL4c6oUOSXPT3m3Vm_Oxv1v5opIi",isFavorite:!1,aiHint:"sensory activities"
}
,{
id:"23",title:"Recorte e cole",category:"Atividades sensoriais",thumbnailUrl:"https://i.imgur.com/vDYHc73.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1tDGfVvxSARJHm7ZK23lXmE8LR57CETvC",isFavorite:!1,aiHint:"cut paste"
}
,{
id:"30",title:"Imitando os animais",category:"Atividades sensoriais",thumbnailUrl:"https://i.imgur.com/pj02GHT.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/18G0TKYXblMC6F7XZwsojKlApx8dVuVPx",isFavorite:!1,aiHint:"animal imitation"
}
,{
id:"46",title:"Atividades Sensoriais - Volume 2",category:"Atividades sensoriais",thumbnailUrl:"https://i.imgur.com/ErTB6MF.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1tkNga3m9HaF-OTRa9qaleM1Agb3xSulT",isFavorite:!1,aiHint:"sensory play"
}
,{
id:"48",title:"Alinhavos",category:"Atividades sensoriais",thumbnailUrl:"https://i.imgur.com/vvB2ZPB.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1vgV_nc1pQ7VJiAGYlcqyeWh0qs5CXQLZ",isFavorite:!1,aiHint:"lacing cards"
}
,{
id:"15",title:"Ingl\xeas",category:"Ensino Completo",thumbnailUrl:"https://i.imgur.com/nvIxMfQ.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1oRZLigZYIPQPKAQZWFWGSotcmF9_q9Nn",isFavorite:!1,aiHint:"learning english"
}
,{
id:"4",title:"Os 5 Sentidos",category:"Ensino Completo",thumbnailUrl:"https://i.imgur.com/oRjjmWE.jpeg",pdfUrl:"https://drive.google.com/drive/u/4/folders/13MoFL5zqccABp1IsXaOm8LVk8N47e_Y_",isFavorite:!0,aiHint:"five senses"
}
,{
id:"6",title:"Dia da \xc1rvore",category:"Ensino Completo",thumbnailUrl:"https://i.imgur.com/O4bMEIn.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1O4K0z-tNU87n8VfZL0iZ5OulwiLf4Ovr",isFavorite:!1,aiHint:"tree day"
}
,{
id:"13",title:"Ci\xeancias",category:"Ensino Completo",thumbnailUrl:"https://i.imgur.com/ADDRu1R.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1a1TsO_sVxfOaf6jwCr_ZBk6_tgS8j5Nm",isFavorite:!1,aiHint:"science experiment"
}
,{
id:"14",title:"Geografia",category:"Ensino Completo",thumbnailUrl:"https://i.imgur.com/1PxTzcr.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1z6yTCx64YU0hapMAlvde3pjAXgKZ5dx4",isFavorite:!1,aiHint:"world map"
}
,{
id:"16",title:"Todas as disciplinas - 2\xbaano",category:"Ensino Completo",thumbnailUrl:"https://i.imgur.com/t533RG8.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/16BakFM09KQ4E-qaJcqmU-bmuuKxNyjpy",isFavorite:!1,aiHint:"school subjects"
}
,{
id:"47",title:"Atividades de sequencias",category:"Ensino Completo",thumbnailUrl:"https://i.imgur.com/OIab9X8.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1shbn3wR01vXU4e0H4HQFPg4tQxUBll7P",isFavorite:!1,aiHint:"sequence activity"
}
,{
id:"49",title:"Alimenta\xe7\xe3o saud\xe1vel",category:"Ensino Completo",thumbnailUrl:"https://i.imgur.com/f6a2O8C.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1QIbcck6E2wMimvx4Hw0ePgTAl56XCCxJ",isFavorite:!1,aiHint:"healthy food"
}
,{
id:"51",title:"+720 Atividades Escolares para Pr\xe9 escola 1\xb0, 2\xb0, 3\xb0, 4\xb0 e 5\xba ano",category:"Ensino Completo",thumbnailUrl:"https://i.imgur.com/KdeacSh.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1o55DGXm-3xeEYEDwlxZdGR-nshFX2Con",isFavorite:!1,aiHint:"school activities"
}
,{
id:"52",title:"+300 Atividades B\xedblicas Infantil",category:"Ensino Completo",thumbnailUrl:"https://i.imgur.com/MOk7GL4.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1LG6I5KHaBrWvlhMb8IL3em8sP1mZfJNC",isFavorite:!1,aiHint:"bible activities"
}
,{
id:"60",title:"Sem\xe1foro da Alimenta\xe7\xe3o",category:"Jogos Educativos",thumbnailUrl:"https://i.imgur.com/ucQ9wJh.png",pdfUrl:"https://drive.google.com/drive/u/2/folders/1nI2TFOeWvT73iay8MPMUCB9B6o3XFSMB",isFavorite:!1,aiHint:"food traffic light"
}
,{
id:"40",title:"Dado das frases",category:"Jogos Educativos",thumbnailUrl:"https://i.imgur.com/ymR2MCW.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/18d70i_VnA043TFVy8PIlE16CRBJwAcb9",isFavorite:!1,aiHint:"sentence dice"
}
,{
id:"39",title:"Dado Das Silabas",category:"Jogos Educativos",thumbnailUrl:"https://i.imgur.com/FaCXj4X.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/10ZFRqO09QFDhuTKICnBs3v1RRdUY-mxS",isFavorite:!1,aiHint:"syllable dice"
}
,{
id:"45",title:"Bingo das Palavras",category:"Jogos Educativos",thumbnailUrl:"https://i.imgur.com/RpNv5Du.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1wQoSTPOrUtNUbQqc_FjpKxge4XOBlWr3",isFavorite:!1,aiHint:"word bingo"
}
,{
id:"9",title:"Adivinhe o que \xe9",category:"Jogos Educativos",thumbnailUrl:"https://i.imgur.com/WE6PZF2.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1iMkAFLHQn7c7BvELxofO8Nt4jy6ZwM_z",isFavorite:!1,aiHint:"riddle"
}
,{
id:"21",title:"Rotina",category:"Jogos Educativos",thumbnailUrl:"https://i.imgur.com/A4pLZXf.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1_8SFh8_redUcdLhXXeukbgVbSA0EqYQu",isFavorite:!1,aiHint:"daily routine"
}
,{
id:"22",title:"Roleta das cores",category:"Jogos Educativos",thumbnailUrl:"https://i.imgur.com/RdniAvB.png",pdfUrl:"https://drive.google.com/drive/u/3/folders/1SOXWU9WErST4ujfqDhG_eqnv2KQYnvNy",isFavorite:!1,aiHint:"color wheel"
}
,{
id:"24",title:"Quebra-cabe\xe7as",category:"Jogos Educativos",thumbnailUrl:"https://i.imgur.com/hm61zu2.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1GaXxojfmBYf77wPYJIMqeP-2nHyi0GA1",isFavorite:!1,aiHint:"puzzle"
}
,{
id:"27",title:"Jogos para autista",category:"Jogos Educativos",thumbnailUrl:"https://i.imgur.com/n7aD5sE.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/14OlnLT2h3QwUCAD-kP6b-WEW0mvJYRW3",isFavorite:!1,aiHint:"autism games"
}
,{
id:"28",title:"Jogo da mem\xf3ria",category:"Jogos Educativos",thumbnailUrl:"https://i.imgur.com/FBP98VB.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1_F462SgMdKCvZXSBPDd7kUu7biRv7JmA",isFavorite:!1,aiHint:"memory game"
}
,{
id:"35",title:"Emo\xe7\xf5es",category:"Jogos Educativos",thumbnailUrl:"https://i.imgur.com/3DjF9vp.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1CdeMcf2vTJZBnsZFgdMcBSldhZcEKgCd",isFavorite:!1,aiHint:"feelings chart"
}
,{
id:"37",title:"Domin\xf3s",category:"Jogos Educativos",thumbnailUrl:"https://i.imgur.com/G2q2rHr.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1Q629gOLdWL-42ivNpdtaY5xrRjNdd2Vt",isFavorite:!1,aiHint:"dominoes game"
}
,{
id:"43",title:"Cart\xf5es de Comunica\xe7\xe3o",category:"Jogos Educativos",thumbnailUrl:"https://i.imgur.com/6HHIbdS.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1E6ThcEmkZNCOUQmOjzVRTaTCVDBRjNF_",isFavorite:!1,aiHint:"communication cards"
}
,{
id:"44",title:"Bingos",category:"Jogos Educativos",thumbnailUrl:"https://i.imgur.com/94u8Uac.png",pdfUrl:"https://drive.google.com/drive/u/4/folders/1oJTWu62uNDqF_-3k3FsK2EYeLBKzs_75",isFavorite:!1,aiHint:"bingo game"
}
];
var ed=t(2625),en=t(5074),ec=t(6655),em=t(9572);
function ep(){
let[e,a]=(0,r.useState)(""),[t,p]=(0,r.useState)("all"),[u,g]=(0,r.useState)(null),h=e=>{
g(e)
}
,v=e=>{
if("atividades-extras"===e){
let e=document.getElementById("atividades-extras-section");
e&&e.scrollIntoView({
behavior:"smooth",block:"start"
}
);
return
}
p(e)
}
,w=(0,r.useMemo)(()=>el.filter(a=>{
let s=!0;
if("all"!==t){
let e=ei.find(e=>e.id===t);
e&&(s=a.category===e.name)
}
if(!s)return!1;
if(!e.trim())return!0;
let r=e.toLowerCase().trim();
return a.title.toLowerCase().includes(r)||a.category.toLowerCase().includes(r)
}
),[e,t]);
return(0,s.jsxs)("div",{
className:"space-y-8 -mt-2",children:[(0,s.jsx)(O,{

}
),(0,s.jsxs)("div",{
className:"text-center space-y-3 pt-2",children:[(0,s.jsxs)("div",{
className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold",children:[(0,s.jsx)(D.A,{
className:"w-3.5 h-3.5"
}
),(0,s.jsx)("span",{
children:"\xc1rea Exclusiva para Membros e Educadores"
}
)]
}
),(0,s.jsx)("h1",{
className:"text-3xl sm:text-4xl font-extrabold text-primary tracking-tight",children:"Seja bem-vindo(a) ao G\xeaniozinho em A\xe7\xe3o!"
}
),(0,s.jsxs)("p",{
className:"text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed",children:["As atividades est\xe3o ",(0,s.jsx)("strong",{
children:"organizadas e separadas por categorias"
}
)," para facilitar sua rotina pedag\xf3gica, e dentro das pastas do Google Drive voc\xea tem acesso a ",(0,s.jsx)("strong",{
children:"+1.500 atividades completas"
}
)," prontas para imprimir!"]
}
)]
}
),(0,s.jsxs)("div",{
className:"rounded-3xl border border-purple-100 bg-[#fbf9fe] shadow-sm overflow-hidden mb-8",children:[(0,s.jsx)("div",{
className:"sm:hidden w-full relative border-b border-purple-100",children:(0,s.jsx)(i.default,{
src:"/comunidade-mobile.jpg",alt:"Fa\xe7a parte da nossa comunidade exclusiva",width:1080,height:810,className:"w-full h-auto object-cover",priority:!0
}
)
}
),(0,s.jsx)("div",{
className:"hidden sm:block w-full relative border-b border-purple-100",children:(0,s.jsx)(i.default,{
src:"/comunidade-desktop.png",alt:"Fa\xe7a parte da nossa comunidade exclusiva",width:1920,height:400,className:"w-full h-auto object-cover",priority:!0
}
)
}
),(0,s.jsxs)("div",{
className:"p-4 sm:p-6 lg:p-8 flex flex-col gap-6",children:[(0,s.jsxs)("div",{
className:"bg-white rounded-2xl border border-emerald-100 shadow-[0_4px_20px_-4px_rgba(16,185,129,0.1)] p-5 sm:p-6 flex flex-col lg:flex-row gap-6 lg:items-center hover:shadow-[0_8px_30px_-4px_rgba(16,185,129,0.15)] transition-all duration-300 group",children:[(0,s.jsxs)("div",{
className:"flex-1 lg:max-w-[340px]",children:[(0,s.jsxs)("div",{
className:"flex items-center gap-3 mb-3",children:[(0,s.jsx)("div",{
className:"w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform",children:(0,s.jsx)(L,{
className:"h-6 w-6 fill-[#25D366]"
}
)
}
),(0,s.jsx)("div",{
children:(0,s.jsx)("h3",{
className:"text-base font-extrabold text-emerald-950 uppercase tracking-wide leading-tight",children:"\uD83D\uDCAC Fa\xe7a parte da nossa Comunidade VIP"
}
)
}
)]
}
),(0,s.jsx)("p",{
className:"text-sm text-muted-foreground leading-relaxed",children:"Tenha um espa\xe7o exclusivo para professores que querem receber ideias novas, encontrar inspira\xe7\xe3o e ter mais praticidade no dia a dia."
}
)]
}
),(0,s.jsxs)("div",{
className:"flex-1 hidden md:flex flex-col gap-2.5 justify-center py-4 lg:py-0 border-y lg:border-y-0 lg:border-x border-border/50 lg:px-6",children:[(0,s.jsxs)("div",{
className:"flex items-center gap-2",children:[(0,s.jsx)(R.A,{
className:"h-4 w-4 text-[#25D366] shrink-0"
}
),(0,s.jsx)("span",{
className:"text-xs font-semibold text-foreground",children:"Atividades novas todos os dias"
}
)]
}
),(0,s.jsxs)("div",{
className:"flex items-center gap-2",children:[(0,s.jsx)(R.A,{
className:"h-4 w-4 text-[#25D366] shrink-0"
}
),(0,s.jsx)("span",{
className:"text-xs font-semibold text-foreground",children:"Ideias para deixar suas aulas mais criativas"
}
)]
}
),(0,s.jsxs)("div",{
className:"flex items-center gap-2",children:[(0,s.jsx)(R.A,{
className:"h-4 w-4 text-[#25D366] shrink-0"
}
),(0,s.jsx)("span",{
className:"text-xs font-semibold text-foreground",children:"Troca de experi\xeancias com outros professores"
}
)]
}
),(0,s.jsxs)("div",{
className:"flex items-center gap-2",children:[(0,s.jsx)(R.A,{
className:"h-4 w-4 text-[#25D366] shrink-0"
}
),(0,s.jsx)("span",{
className:"text-xs font-semibold text-foreground",children:"Apoio e ajuda sempre que precisar"
}
)]
}
)]
}
),(0,s.jsxs)("div",{
className:"md:hidden flex flex-col gap-1.5 pt-2 pb-4 border-b border-border/50",children:[(0,s.jsxs)("div",{
className:"flex items-center gap-2",children:[(0,s.jsx)(R.A,{
className:"h-3.5 w-3.5 text-[#25D366] shrink-0"
}
),(0,s.jsx)("span",{
className:"text-[11px] font-medium text-foreground",children:"Atividades novas todos os dias"
}
)]
}
),(0,s.jsxs)("div",{
className:"flex items-center gap-2",children:[(0,s.jsx)(R.A,{
className:"h-3.5 w-3.5 text-[#25D366] shrink-0"
}
),(0,s.jsx)("span",{
className:"text-[11px] font-medium text-foreground",children:"Ideias para deixar suas aulas mais criativas"
}
)]
}
),(0,s.jsxs)("div",{
className:"flex items-center gap-2",children:[(0,s.jsx)(R.A,{
className:"h-3.5 w-3.5 text-[#25D366] shrink-0"
}
),(0,s.jsx)("span",{
className:"text-[11px] font-medium text-foreground",children:"Troca de experi\xeancias com outros professores"
}
)]
}
),(0,s.jsxs)("div",{
className:"flex items-center gap-2",children:[(0,s.jsx)(R.A,{
className:"h-3.5 w-3.5 text-[#25D366] shrink-0"
}
),(0,s.jsx)("span",{
className:"text-[11px] font-medium text-foreground",children:"Apoio e ajuda sempre que precisar"
}
)]
}
)]
}
),(0,s.jsxs)("div",{
className:"flex flex-col gap-3 lg:w-[260px] shrink-0",children:[(0,s.jsx)(f,{
asChild:!0,className:"w-full h-12 text-sm font-bold bg-[#25D366] hover:bg-[#20ba5a] text-white shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 px-2 sm:px-4",children:(0,s.jsxs)("a",{
href:"https://chat.whatsapp.com/ETxeF3IfwBU9JUjsDZRSkH",target:"_blank",rel:"noopener noreferrer",children:[(0,s.jsx)(L,{
className:"h-5 w-5 mr-1.5 fill-current shrink-0"
}
),(0,s.jsx)("span",{
className:"truncate",children:"ENTRAR NO GRUPO VIP 1"
}
)]
}
)
}
),(0,s.jsx)(f,{
asChild:!0,className:"w-full h-12 text-sm font-bold bg-[#25D366] hover:bg-[#20ba5a] text-white shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 px-2 sm:px-4",children:(0,s.jsxs)("a",{
href:"https://chat.whatsapp.com/CufYIxDNV9q0liISIoiVFO?s=cl&p=i&mlu=4&ilr=4",target:"_blank",rel:"noopener noreferrer",children:[(0,s.jsx)(L,{
className:"h-5 w-5 mr-1.5 fill-current shrink-0"
}
),(0,s.jsx)("span",{
className:"truncate",children:"ENTRAR NO GRUPO VIP 2"
}
)]
}
)
}
)]
}
)]
}
),(0,s.jsxs)("div",{
className:"bg-white rounded-2xl border border-amber-100 shadow-[0_4px_20px_-4px_rgba(245,158,11,0.1)] p-5 sm:p-6 flex flex-col lg:flex-row gap-6 lg:items-center hover:shadow-[0_8px_30px_-4px_rgba(245,158,11,0.15)] transition-all duration-300 group",children:[(0,s.jsxs)("div",{
className:"flex-1 lg:max-w-[340px]",children:[(0,s.jsxs)("div",{
className:"flex items-center gap-3 mb-3",children:[(0,s.jsx)("div",{
className:"w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform",children:(0,s.jsx)(ed.A,{
className:"h-5 w-5 text-amber-500"
}
)
}
),(0,s.jsx)("div",{
children:(0,s.jsx)("h3",{
className:"text-base font-extrabold text-amber-950 uppercase tracking-wide leading-tight",children:"\uD83D\uDECD️ Achadinhos e Ofertas para Professores"
}
)
}
)]
}
),(0,s.jsx)("p",{
className:"text-sm text-muted-foreground leading-relaxed",children:"Economize tempo e dinheiro encontrando produtos, materiais e oportunidades que realmente podem facilitar sua rotina. Selecionamos ofertas, cupons e achadinhos pensando especialmente em quem vive o dia a dia da educa\xe7\xe3o."
}
)]
}
),(0,s.jsxs)("div",{
className:"flex-1 hidden md:flex flex-col gap-2.5 justify-center py-4 lg:py-0 border-y lg:border-y-0 lg:border-x border-border/50 lg:px-6",children:[(0,s.jsxs)("div",{
className:"flex items-center gap-2",children:[(0,s.jsx)(R.A,{
className:"h-4 w-4 text-amber-500 shrink-0"
}
),(0,s.jsx)("span",{
className:"text-xs font-semibold text-foreground",children:"Cupons e promo\xe7\xf5es para aproveitar"
}
)]
}
),(0,s.jsxs)("div",{
className:"flex items-center gap-2",children:[(0,s.jsx)(R.A,{
className:"h-4 w-4 text-amber-500 shrink-0"
}
),(0,s.jsx)("span",{
className:"text-xs font-semibold text-foreground",children:"Materiais e produtos selecionados"
}
)]
}
),(0,s.jsxs)("div",{
className:"flex items-center gap-2",children:[(0,s.jsx)(R.A,{
className:"h-4 w-4 text-amber-500 shrink-0"
}
),(0,s.jsx)("span",{
className:"text-xs font-semibold text-foreground",children:"Oportunidades para economizar"
}
)]
}
)]
}
),(0,s.jsxs)("div",{
className:"md:hidden flex flex-col gap-1.5 pt-2 pb-4 border-b border-border/50",children:[(0,s.jsxs)("div",{
className:"flex items-center gap-2",children:[(0,s.jsx)(R.A,{
className:"h-3.5 w-3.5 text-amber-500 shrink-0"
}
),(0,s.jsx)("span",{
className:"text-[11px] font-medium text-foreground",children:"Cupons e promo\xe7\xf5es para aproveitar"
}
)]
}
),(0,s.jsxs)("div",{
className:"flex items-center gap-2",children:[(0,s.jsx)(R.A,{
className:"h-3.5 w-3.5 text-amber-500 shrink-0"
}
),(0,s.jsx)("span",{
className:"text-[11px] font-medium text-foreground",children:"Materiais e produtos selecionados"
}
)]
}
),(0,s.jsxs)("div",{
className:"flex items-center gap-2",children:[(0,s.jsx)(R.A,{
className:"h-3.5 w-3.5 text-amber-500 shrink-0"
}
),(0,s.jsx)("span",{
className:"text-[11px] font-medium text-foreground",children:"Oportunidades para economizar"
}
)]
}
)]
}
),(0,s.jsx)("div",{
className:"flex flex-col justify-center lg:w-[260px] shrink-0",children:(0,s.jsx)(f,{
asChild:!0,className:"w-full h-12 text-sm font-bold bg-[#25D366] hover:bg-[#20ba5a] text-white shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 px-2 sm:px-4",children:(0,s.jsxs)("a",{
href:"https://chat.whatsapp.com/BlHMuCGSsndCGGiOdftWDx",target:"_blank",rel:"noopener noreferrer",children:[(0,s.jsx)(L,{
className:"h-5 w-5 mr-1.5 fill-current shrink-0"
}
),(0,s.jsx)("span",{
className:"truncate",children:"QUERO VER AS OFERTAS"
}
)]
}
)
}
)
}
)]
}
)]
}
)]
}
),(0,s.jsxs)(l,{
className:"shadow-md border-border",id:"biblioteca-section",children:[(0,s.jsx)(d,{
className:"p-5 sm:p-6 pb-4",children:(0,s.jsxs)("div",{
className:"flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3",children:[(0,s.jsxs)("div",{
className:"flex items-center gap-2.5",children:[(0,s.jsx)("div",{
className:"p-2 bg-primary/10 text-primary rounded-lg",children:(0,s.jsx)(K.A,{
className:"w-5 h-5 text-primary"
}
)
}
),(0,s.jsxs)("div",{
children:[(0,s.jsxs)("div",{
className:"flex items-center gap-2",children:[(0,s.jsx)(n,{
className:"text-xl sm:text-2xl font-bold text-primary",children:"Biblioteca de Atividades"
}
),(0,s.jsx)(b,{
variant:"secondary",className:"bg-sky-100 text-sky-800 text-xs font-semibold hidden sm:inline-flex",children:"+1.500 no Drive"
}
)]
}
),(0,s.jsx)(c,{
className:"text-xs sm:text-sm text-muted-foreground",children:"Clique nos bot\xf5es de categoria abaixo para filtrar ou digite no campo de busca."
}
)]
}
)]
}
),(0,s.jsxs)(b,{
variant:"outline",className:"text-xs bg-muted/40 font-medium self-start sm:self-center",children:[w.length," ",1===w.length?"cole\xe7\xe3o exibida":"cole\xe7\xf5es exibidas"]
}
)]
}
)
}
),(0,s.jsxs)(m,{
className:"p-5 sm:p-6 pt-0 space-y-5",children:[(0,s.jsxs)("div",{
className:"relative",children:[(0,s.jsx)(en.A,{
className:"absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
}
),(0,s.jsx)(x,{
placeholder:"Buscar atividades (ex: vogais, autismo, formas, recorte, n\xfameros)...",className:"pl-10 pr-10 h-11 bg-background border-border text-sm",value:e,onChange:e=>a(e.target.value)
}
),e&&(0,s.jsx)("button",{
type:"button",onClick:()=>a(""),className:"absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1",title:"Limpar busca",children:(0,s.jsx)(y.A,{
className:"h-4 w-4"
}
)
}
)]
}
),(0,s.jsxs)("div",{
className:"grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2 p-2 sm:p-3 bg-muted/40 border border-border/60 rounded-2xl",children:[(0,s.jsxs)("button",{
type:"button",onClick:()=>v("all"),className:(0,o.cn)("col-start-1 row-start-1 w-full sm:w-auto sm:flex-auto justify-center whitespace-nowrap px-2 sm:px-3 py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all duration-200 flex items-center gap-1.5 shadow-xs cursor-pointer","all"===t?"bg-primary text-primary-foreground shadow-md scale-102 ring-2 ring-primary/30":"bg-card hover:bg-muted text-muted-foreground hover:text-foreground border border-border/80"),children:[(0,s.jsx)(ec.A,{
className:"h-3.5 w-3.5 shrink-0"
}
),(0,s.jsx)("span",{
className:"truncate",children:"Todas"
}
),(0,s.jsx)("span",{
className:(0,o.cn)("shrink-0 text-[10px] sm:text-[11px] px-1.5 py-0.2 rounded-full font-semibold","all"===t?"bg-white/20 text-white":"bg-muted text-muted-foreground"),children:el.length
}
)]
}
),ei.map(e=>{
let a=el.filter(a=>a.category===e.name).length,r=t===e.id;
return"atividades-extras"===e.id?(0,s.jsxs)("button",{
type:"button",onClick:()=>v(e.id),className:"col-start-2 row-start-1 w-full sm:w-auto sm:flex-auto justify-center whitespace-nowrap px-2 sm:px-3 py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all duration-200 flex items-center gap-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 shadow-xs cursor-pointer hover:scale-102",children:[(0,s.jsx)(e.icon,{
className:"h-3.5 w-3.5 shrink-0 text-amber-700"
}
),(0,s.jsx)("span",{
className:"truncate",children:e.name
}
)]
}
,e.id):(0,s.jsxs)("button",{
type:"button",onClick:()=>v(e.id),className:(0,o.cn)("w-full sm:w-auto sm:flex-auto justify-center whitespace-nowrap px-2 sm:px-3 py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all duration-200 flex items-center gap-1.5 shadow-xs cursor-pointer",r?"bg-primary text-primary-foreground shadow-md scale-102 ring-2 ring-primary/30":"bg-card hover:bg-muted text-muted-foreground hover:text-foreground border border-border/80"),children:[(0,s.jsx)(e.icon,{
className:"h-3.5 w-3.5 shrink-0"
}
),(0,s.jsx)("span",{
className:"truncate",children:e.name
}
),(0,s.jsx)("span",{
className:(0,o.cn)("shrink-0 text-[10px] sm:text-[11px] px-1.5 py-0.2 rounded-full font-semibold",r?"bg-white/20 text-white":"bg-muted text-muted-foreground"),children:a
}
)]
}
,e.id)
}
)]
}
),(0,s.jsx)("div",{
className:"pt-2",children:w.length>0?(0,s.jsx)("div",{
className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",children:w.map(e=>(0,s.jsx)(N,{
activity:e,onView:h
}
,e.id))
}
):(0,s.jsxs)("div",{
className:"text-center py-12 px-4 border border-dashed rounded-xl bg-muted/20 space-y-3",children:[(0,s.jsx)("div",{
className:"p-3 bg-muted rounded-full w-fit mx-auto text-muted-foreground",children:(0,s.jsx)(em.A,{
className:"w-6 h-6"
}
)
}
),(0,s.jsx)("h3",{
className:"text-base font-bold text-foreground",children:"Nenhuma atividade encontrada"
}
),(0,s.jsxs)("p",{
className:"text-xs sm:text-sm text-muted-foreground max-w-md mx-auto",children:['N\xe3o encontramos atividades para a busca "',e,'" na categoria selecionada.']
}
),(0,s.jsx)(f,{
variant:"outline",size:"sm",onClick:()=>{
a(""),p("all")
}
,className:"text-xs",children:"Ver todas as atividades"
}
)]
}
)
}
),(0,s.jsxs)("div",{
className:"mt-8 pt-6 border-t border-border/50 flex flex-col items-center text-center gap-3",children:[(0,s.jsx)("h3",{
className:"text-sm font-bold text-foreground",children:"Prefere acessar todos os materiais de uma s\xf3 vez?"
}
),(0,s.jsx)("p",{
className:"text-xs text-muted-foreground max-w-lg mb-1",children:"Voc\xea pode entrar diretamente na nossa pasta raiz do Google Drive e explorar todas as +1.500 atividades organizadas em um s\xf3 lugar."
}
),(0,s.jsx)(f,{
asChild:!0,className:"w-full sm:w-auto h-12 px-6 sm:px-8 text-sm font-extrabold shadow-md transition-transform hover:-translate-y-0.5",children:(0,s.jsxs)("a",{
href:"https://drive.google.com/drive/u/2/folders/1gJc4ZMGqTSQuF9GMj4zc-gSaoUgFhVbp",target:"_blank",rel:"noopener noreferrer",children:[(0,s.jsx)(j.A,{
className:"w-5 h-5 mr-2"
}
),"ACESSAR PASTA GERAL NO DRIVE"]
}
)
}
)]
}
)]
}
)]
}
),(0,s.jsxs)(l,{
className:"shadow-lg border-2 border-amber-300/70 bg-gradient-to-b from-amber-50/40 via-white to-amber-50/20",id:"atividades-extras-section",children:[(0,s.jsx)(d,{
className:"p-5 sm:p-6 pb-2",children:(0,s.jsx)("div",{
className:"flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3",children:(0,s.jsxs)("div",{
className:"flex items-center gap-3",children:[(0,s.jsx)("div",{
className:"p-2.5 bg-amber-400 text-amber-950 rounded-xl shrink-0",children:(0,s.jsx)(er.A,{
className:"h-6 w-6"
}
)
}
),(0,s.jsxs)("div",{
children:[(0,s.jsxs)("div",{
className:"flex items-center gap-2 flex-wrap",children:[(0,s.jsx)(n,{
className:"text-2xl sm:text-3xl font-extrabold text-amber-900",children:"Materiais Extras & Cole\xe7\xf5es Especiais"
}
),(0,s.jsx)(b,{
className:"bg-amber-500 text-white font-bold text-xs",children:"Desconto VIP de Membro"
}
)]
}
),(0,s.jsx)(c,{
className:"text-xs sm:text-sm text-muted-foreground mt-1",children:"Recursos l\xfadicos selecionados para transformar suas aulas e atendimentos terap\xeauticos."
}
)]
}
)]
}
)
}
)
}
),(0,s.jsx)(m,{
className:"p-5 sm:p-6 pt-4",children:(0,s.jsx)("div",{
className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",children:eo.map(e=>(0,s.jsx)(M,{
activity:e
}
,e.id))
}
)
}
)]
}
),(0,s.jsx)(Q,{

}
),(0,s.jsx)(Y,{

}
),(0,s.jsx)(P,{
activity:u,isOpen:!!u,onClose:()=>g(null)
}
)]
}
)
}

}
,8972:(e,a,t)=>{
Promise.resolve().then(t.bind(t,1730))
}
,9434:(e,a,t)=>{
"use strict";
t.d(a,{
cn:()=>i
}
);
var s=t(2596),r=t(9688);
function i(){
for(var e=arguments.length,a=Array(e),t=0;
t<e;
t++)a[t]=arguments[t];
return(0,r.QP)((0,s.$)(a))
}

}

}
,e=>{
var a=a=>e(e.s=a);
e.O(0,[965,191,441,684,358],()=>a(8972)),_N_E=e.O()
}
]);
