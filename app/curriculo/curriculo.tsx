"use client";
import { useEffect, useRef, useState } from "react";
import jobs from "./career.json";

const root = "/curriculo/";
const cv = root + "Lucas_Oliveira_Curriculo.pdf";
const printCv = root + "Lucas_Oliveira_Curriculo_Impressao.pdf";
const studio = "https://gabi-lash-santa-isabel.vercel.app";
const z = "https://zoinho-santa-isabel.vercel.app/";
const linked = "https://br.linkedin.com/in/lucas-oliveira-790508310";
const assets = root + "img/";
const josucas = "https://josucas-eletronicos-guarulhos.vercel.app/celulares?pagamento=boleto#escolher";
const metro = "https://metrocase-catalogo.vercel.app/celulares";
const systems = [
  { id:"josucas", logo:"josucas.svg", name:"Josucas Eletrônicos", title:"Celulares no boleto",
    text:"Criei um catálogo em que o cliente filtra os aparelhos por preço e marca e leva a seleção para o atendimento no WhatsApp.",
    action:"Ver celulares no boleto", url:josucas },
  { id:"metro", logo:"metro-logo.png", name:"Metro Case", title:"Comparador de celulares",
    text:"Desenvolvi um catálogo para comparar até três celulares lado a lado. O cliente vê as diferenças de preço, memória e câmera antes de escolher.",
    action:"Comparar celulares", url:metro },
  { id:"zoinho", logo:"zoinho.svg", name:"Pizzaria do Zoinho", title:"Delivery interativo 3D",
    text:"Criei uma demonstração em que o cliente monta a pizza, vê o pedido em 3D e acompanha uma entrega simulada em Santa Isabel.",
    action:"Montar uma pizza", url:z },
  { id:"gabi", logo:studio+"/marca.svg", name:"Studio Gabi Lash", title:"Agendamento de cílios",
    text:"Criei uma agenda em que a cliente compara efeitos de cílios, como fio a fio e volume brasileiro. Na demonstração, você pode escolher um horário, remarcar ou cancelar sem fazer uma reserva real.",
    action:"Testar a agenda", url:studio+"/demo/cliente" }
];
const effects = [
  ["Fio a fio","natural"], ["Volume brasileiro","brasileiro"], ["Fox","fox"]
];
const phones = [
  ["Moto G06","moto-g06"], ["POCO X8 Pro","poco-x8-pro"], ["Redmi Note 15 Pro","redmi-note-15-pro-5g"]
];
const sites: Record<string,string> = {
  "rico-games": "https://www.ricogames.com.br/",
  "metro-case": metro,
  "divertida-geek": "https://divertida-geek-experience.vercel.app/",
};
const steps = [
  { name:"Montar o pedido", url:z, intro:"Organizei o cardápio com 114 opções de pizza grande e 24 bordas. Combine até quatro sabores, escolha a bebida e veja sua pizza em 3D, do forno à caixa.", cta:"Montar uma pizza" },
  { name:"Simular o atendimento", url:z+"atendimento/", intro:"Modelei uma conversa de WhatsApp em que o cliente escreve do jeito que fala. Toque em enviar para pedir o cardápio, alterar o pedido e conferir a comanda que chega à cozinha.", cta:"Testar a conversa" },
  { name:"Acompanhar a entrega", url:z+"entrega/?bairro=monte-negro", intro:"Desenhei o acompanhamento por bairro em Santa Isabel. Veja o trajeto até Monte Negro, abra o mapa e inclua uma parada para comparar as rotas. O entregador é simulado.", cta:"Ver a rota de entrega" },
];
const leadership = [
  ["Escuta e persuasão","Quando o cliente diz “está caro”, procuro entender se a dúvida está no orçamento, na forma de pagamento ou no próprio produto. É assim que ensino o vendedor a responder à objeção e oferecer uma alternativa que faça sentido."],
  ["Clima e conflitos","Quando duas pessoas discordam, ouço as versões, separo o que aconteceu do que cada uma interpretou e combino com elas o próximo passo. Procuro ser alguém a quem a equipe possa recorrer antes que o problema cresça."],
  ["Comunicação entre lojas","Uma meta pode ser a mesma para duas lojas, mas as equipes e o estoque podem ser diferentes. Ajusto a orientação a cada unidade, explico o motivo das decisões e verifico se o time tem o que precisa para executar."],
];
const other = [
  {title:"Josucas Eletrônicos",topic:"Atendimento e sistemas",intro:"Propus a venda de celulares no boleto via PayJoy. Para a assistência técnica, criei um protótipo que registra a entrada do aparelho e permite ao cliente consultar a ordem de serviço por QR Code.",action:"Conhecer a proposta de venda no boleto",url:"https://josucas-eletronicos-guarulhos.vercel.app/boleto"},
  {title:"Manifesto Bar",topic:"Marketing de eventos",intro:"Analisei as atrações e a programação da casa para planejar a divulgação de cada show. Organizei o calendário, automatizei tarefas de comunicação e produzi peças, vídeos e campanhas de mídia paga.",action:"Conhecer o projeto",url:"/cases/manifesto-bar/"},
  {id:"supermercado-familia",title:"Supermercado Família",topic:"Comunicação de varejo",intro:"Criei um grupo de ofertas no WhatsApp com publicação restrita aos administradores. Organizei a semana por setor e defini como divulgar produtos, preços e prazos, da terça da padaria às ofertas de fim de semana."},
  {title:"Revista Sauá",topic:"Direção editorial",intro:"Na Reserva Ibirapitanga, trabalhei na comunicação institucional e na produção da revista. Organizei os conteúdos, anúncios e a diagramação da edição para orientar a leitura dos moradores.",action:"Abrir a edição digital",url:"https://revista-saua.vercel.app/"},
];
const demos = [
 ["Amora","Floricultura","https://frc-amora.vercel.app/"],
 ["Charme","Agendamento em barbearia","https://charme-barbershop-demo.vercel.app/"],
 ["Fábrica dos Salgados","Catálogo e entrega","https://frc-salgados.vercel.app/"]
];
const paths = {arrow:"M5 12h14m-6-6 6 6-6 6",outside:"M5 19 19 5M6 5h13v13",down:"M12 3v17m-7-7 7 7 7-7",download:"M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",plus:"M5 12h14m-7-7v14",close:"M5 5l14 14M5 19 19 5",menu:"M3 8h18M3 16h18",expand:"M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6",back:"M19 12H5m6-6-6 6 6 6"};
function Icon({name="outside"}:{name?:keyof typeof paths}){
  return <svg aria-hidden="true" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d={paths[name]}/></svg>;
}
function Out({url,children,kind="cv-link"}:{url:string,children:React.ReactNode,kind?:string}){
  return <a className={kind} href={url} target="_blank" rel="noopener noreferrer">{children}<Icon/></a>;
}
function count(n:number){return String(n).padStart(2,"0")}
function Kicker({children}:{children:React.ReactNode}){return <p className="cv-label">{children}</p>}
function Showcase(){
 const [index,select]=useState(0);
 const [mix,change]=useState(1);
 const [model,choose]=useState(0);
 const [effect,selectEffect]=useState(0);
 const item=systems[index];
 const lashes=item.id==="gabi";
 const pizza=item.id==="zoinho";
 const options=pizza ? ["Eldorado","Meio a meio","Marguerita"] : (lashes ? effects : phones).map(p=>p[0]);
 const active=pizza ? mix : lashes ? effect : model;
 const update=pizza ? change : lashes ? selectEffect : choose;
 const optionLabel=pizza ? "Trocar o sabor" : lashes ? "Trocar o efeito de cílios" : "Trocar o aparelho";
 const move=(dir:number)=>{
   const target=(index+dir+systems.length)%systems.length;
   select(target);
   if(target<phones.length) choose(target);
 };
 return <div className="cv-poster" data-project={item.id} role="region" aria-label="Prévia dos sistemas desenvolvidos">
   <div className="cv-posttop">
     <img alt={item.name} src={lashes?item.logo:assets+item.logo} referrerPolicy="no-referrer"/>
     <div className="cv-pager">
       <button type="button" onClick={()=>move(-1)} aria-label="Projeto anterior"><Icon name="back"/></button>
       <span>{count(index+1)} / {count(systems.length)}</span>
       <button type="button" onClick={()=>move(1)} aria-label="Próximo projeto"><Icon name="arrow"/></button>
     </div>
   </div>
   {pizza ? <div className="cv-food" data-mix={mix}>
     <div className="cv-pie"><img className="cv-tomato" src={assets+"marguerita.webp"} alt=""/><img className="cv-sausage" src={assets+"pizza.webp"} alt=""/></div>
   </div> : lashes ? <div className="cv-device cv-lash">
     <img key={effects[effect][1]} src={studio+"/img/"+effects[effect][1]+".webp"} alt={"Prévia do efeito "+effects[effect][0]} referrerPolicy="no-referrer"/>
   </div> : <div className="cv-device"><img key={item.id+model} src={assets+phones[model][1]+".webp"} alt={phones[model][0]}/></div>}
   <div className="cv-options" role="group" aria-label={optionLabel+" na prévia"}>
     {options.map((s,i)=><button key={s} type="button" aria-pressed={active===i} onClick={()=>update(i)}>{s}</button>)}
   </div>
   <div className="cv-posterfoot"><div aria-live="polite" aria-atomic="true"><span>{item.name}</span><h2>{item.title}</h2></div>
   <a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={item.action+" • "+item.name}><Icon/></a></div>
 </div>
}
function Systems(){
 const detail=useRef<HTMLDetailsElement>(null);
 useEffect(()=>{
   const openDetail=()=>{
     if(location.hash!=="#zoinho" || !detail.current) return;
     detail.current.open=true;
     detail.current.scrollIntoView({block:"start"});
   };
   openDetail();
   window.addEventListener("hashchange",openDetail);
   return ()=>window.removeEventListener("hashchange",openDetail);
 },[]);
 return <section className="cv-z" id="sistemas">
   <div className="cv-wrap cv-section">
     <Kicker>Desenvolvimento de produtos</Kicker>
     <h2>Sistemas que desenvolvi<span>.</span></h2>
     <div className="cv-systems">{systems.map(item=><article key={item.id}>
       <h3>{item.name}</h3>
       <p>{item.text}</p>
       <Out url={item.url}>{item.action}</Out>
     </article>)}</div>
     <details ref={detail} id="zoinho" className="cv-case">
       <summary>Como funciona o delivery do Zoinho <Icon name="plus"/></summary>
       <div className="cv-zlead"><p>Na demonstração, a pizza que o cliente monta é a mesma que aparece no forno e na caixa. Cada etapa pode ser testada separadamente.</p>
       <Out url={z+"apresentacao/"} kind="cv-btn">Assistir aos filmes</Out></div>
       <div className="cv-test"><div className="cv-shots"><img src={assets+"pedido.webp"} loading="lazy" alt="Telas do pedido, da pizza no forno e da entrega em 3D"/></div>
       <div className="cv-sections">{steps.map((s,i)=><article key={s.url}><span>{count(i+1)}</span><div><h3>{s.name}</h3><p>{s.intro}</p><Out url={s.url}>{s.cta}</Out></div></article>)}</div></div>
       <p className="cv-demo">Os pedidos, o pagamento e a localização do entregador são simulados.</p>
     </details>
   </div>
 </section>
}
function Timeline(){
 const [open,set]=useState(0);
 const change=(i:number,move=false)=>{
   set(i);
   if(move) requestAnimationFrame(()=>document.getElementById(jobs[i].id)?.scrollIntoView({block:"start"}));
 };
 useEffect(()=>{
   function show(){const i=jobs.findIndex(j=>j.id===location.hash.slice(1));if(i>=0)change(i,true)}
   show(); window.addEventListener("hashchange",show);
   return ()=>window.removeEventListener("hashchange",show);
 },[]);
 return <section className="cv-wrap cv-section" id="trajetoria">
   <div className="cv-heading"><div><Kicker>Experiência profissional</Kicker><h2>Minha trajetória<span>.</span></h2></div><p>Selecione uma empresa para ver como organizei as vendas, preparei a equipe ou lancei um produto.</p></div>
   <div className="cv-jobs">{jobs.map((job,i)=><article className="cv-job" id={job.id} key={job.id}>
     <h3><button aria-expanded={open===i} aria-controls={"body-"+job.id} onClick={()=>change(open===i?-1:i,open!==i)}><span>{job.period}</span><strong>{job.company}</strong><span>{job.role}</span><i><Icon name="plus"/></i></button></h3>
     <div className="cv-details" id={"body-"+job.id} hidden={open!==i}>
       <p className="cv-hook">{job.hook}</p>
       <ol>{job.steps.map((s,k)=><li key={s.title}><span>{count(k+1)}</span><h4>{s.title}</h4><p>{s.body}</p></li>)}</ol>
       <div className="cv-jobfoot">{sites[job.id]?<Out url={sites[job.id]}>{job.id==="metro-case"?"Abrir catálogo da Metro Case":"Abrir site da "+job.company}</Out>:<span/>}
       {i<jobs.length-1?<button className="cv-link" onClick={()=>{change(i+1,true);document.querySelector<HTMLButtonElement>("#"+jobs[i+1].id+" h3 button")?.focus({preventScroll:true})}}>Próxima experiência <Icon name="arrow"/></button>:<a className="cv-link" href="#sistemas">Explorar projetos <Icon name="down"/></a>}</div>
     </div>
   </article>)}</div>
 </section>
}
function Gallery(){
 const [pick,choose]=useState(0);
 const active=useRef<HTMLDialogElement>(null);
 const images=[
 ["podpah","Irmãos Piologo no Podpah","Menção a Lucas, da Rico Games, durante o programa."],
 ["rico-wide","Rico Games","Direção de arte para a retrospectiva PlayStation."],
 ["metro","Metro Case","Os dois mil seguidores da marca viraram um painel de estação."],
 ["josucas-chip","Josucas Eletrônicos","Apresentação da oferta de chip GRU Mobile."],
 ];
 const next=(n:number)=>choose(x=>(x+n+images.length)%images.length);
 return <div className="cv-midia">
 <div className="cv-gallery">{images.map(([file,title,note],i)=><button key={file} onClick={()=>{choose(i);active.current?.showModal()}} aria-label={"Ampliar imagem de "+title}><img src={assets+file+".webp"} alt={note} loading="lazy"/><span><Icon name="expand"/></span><strong>{title}</strong></button>)}</div>
 <dialog className="cv-view" ref={active} aria-label="Galeria de trabalhos" onClick={e=>{if(e.target===active.current)active.current.close()}} onKeyDown={e=>{if(e.key==="ArrowRight")next(1);if(e.key==="ArrowLeft")next(-1)}}>
 <div><button aria-label="Fechar galeria" className="cv-close" onClick={()=>active.current?.close()}><Icon name="close"/></button>
 <img alt={images[pick][2]} src={assets+images[pick][0]+".webp"} loading="lazy"/>
 <div className="cv-legend"><button aria-label="Imagem anterior" onClick={()=>next(-1)}><Icon name="back"/></button><p aria-live="polite">{images[pick][2]}</p><button aria-label="Próxima imagem" onClick={()=>next(1)}><Icon name="arrow"/></button></div></div></dialog>
 </div>
}
export default function Curriculo(){
 const [menu,toggle]=useState(false);
 return <div className="cv" id="topo">
   <a className="cv-skip" href="#conteudo">Pular para o conteúdo</a>
   <header className="cv-nav" onKeyDown={e=>{if(e.key==="Escape")toggle(false)}}>
     <div className="cv-wrap cv-bar">
       <a className="cv-id" href="#topo" onClick={()=>toggle(false)}><img src="/lucas-linkedin.jpg" width="46" height="46" alt=""/>Lucas Oliveira</a>
       <nav aria-label="Navegação do currículo" id="cv-links" className={menu?"cv-on":""} onClick={()=>toggle(false)}>
        <a href="#trajetoria">Experiências</a><a href="#sistemas">Sistemas</a><a href="#lideranca">Liderança</a><a href="#contato">Contato</a>
       </nav>
       <a className="cv-save" href={cv} download aria-label="Baixar currículo digital em PDF">Baixar CV <Icon name="download"/></a>
       <button className="cv-mobile" aria-label={menu?"Fechar menu":"Abrir menu"} aria-expanded={menu} aria-controls="cv-links" onClick={()=>toggle(!menu)}><Icon name={menu?"close":"menu"}/></button>
     </div>
   </header>
   <main id="conteudo" onClick={()=>toggle(false)}>
     <section className="cv-wrap cv-hero" aria-label="Apresentação">
      <div className="cv-intro"><Kicker>Guarulhos, São Paulo</Kicker>
       <h1>Lucas<br/>Oliveira<span>.</span></h1>
       <p className="cv-role">Gerente de Operações e Marketing</p>
       <p className="cv-lead"><strong>Crio a campanha que atrai o cliente e preparo a equipe para fechar a venda.</strong> Mantenho a OLI Marketing em atividade e busco uma posição de gerência para aplicar minha experiência em liderança, vendas, marketing e tecnologia no dia a dia de uma empresa.</p>
       <div className="cv-actions"><a href="#sistemas" className="cv-btn">Ver sistemas <Icon name="down"/></a><a href={printCv} download className="cv-link">Para imprimir <Icon name="download"/></a></div>
      </div>
      <Showcase/>
     </section>
     <dl className="cv-wrap cv-nums">{[["15","anos de experiência no varejo"],["20","pessoas sob minha liderança, em média"],["30+","clientes atendidos pela OLI Marketing"]].map(([n,t])=><div key={n}><dt>{t}</dt><dd>{n}</dd></div>)}</dl>
     <Timeline/>
     <Systems/>
     <section className="cv-wrap cv-section" id="projetos">
       <div className="cv-heading"><div><Kicker>Marketing e comunicação</Kicker><h2>Trabalhos selecionados<span>.</span></h2></div>
       <p>Também atuo como <strong>apresentador de vídeos publicitários</strong>. Levo para a câmera as dúvidas que ouço no balcão e apresento produtos, ofertas e lançamentos na linguagem de cada marca.</p></div>
       <Gallery/>
       <p className="cv-partners">Firmei parceria com o Flow, participei de ações com Yas Yassine e os Irmãos Piologo e tive projetos em destaque no Podpah.</p>
       <div className="cv-other">{other.map(s=><article id={s.id} key={s.title}><Kicker>{s.topic}</Kicker><h3>{s.title}</h3><p>{s.intro}</p>{s.url&&<Out url={s.url}>{s.action}</Out>}</article>)}</div>
       <aside className="cv-ai"><h3>Inteligência artificial</h3><p>Uso ferramentas atuais de IA para criar campanhas, automatizar processos e desenvolver sistemas. <strong>Custeio as assinaturas que utilizo, sem repassar esse custo à empresa.</strong></p></aside>
       <div className="cv-extra"><h3>Outras demonstrações interativas</h3>{demos.map(([name,service,url])=><Out url={url} key={name} kind="cv-demo-link"><span>{name}</span><small>{service}</small></Out>)}</div>
     </section>
     <section className="cv-leadership" id="lideranca"><div className="cv-wrap cv-section">
       <Kicker>Gestão de pessoas</Kicker><h2>Como eu lidero<span>.</span></h2>
       <div className="cv-columns">{leadership.map(([t,p])=><article key={t}><h3>{t}</h3><p>{p}</p></article>)}</div>
       <div className="cv-languages"><h3>Idiomas</h3><ul><li><strong>Inglês</strong> fluente</li><li><strong>Espanhol</strong> intermediário</li><li><strong>Russo</strong> iniciante</li></ul></div>
     </div></section>
   </main>
   <footer id="contato" className="cv-wrap cv-section"><Kicker>Contato</Kicker><h2>Vamos conversar<span>?</span></h2>
   <div className="cv-address"><a href="mailto:unleashlucas@gmail.com">unleashlucas@gmail.com</a><a href="tel:+5511992977590">(11) 99297-7590</a><Out url={linked}>LinkedIn</Out></div>
   <div className="cv-bottom"><a href={cv} download className="cv-link">PDF digital <Icon name="download"/></a><a href={printCv} download className="cv-link">PDF para impressão <Icon name="download"/></a><a className="cv-link" href="#topo">Voltar ao topo <Icon name="down"/></a></div></footer>
 </div>
}
