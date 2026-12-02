const cuts=[["Degradê (Fade)","degrade","Transição suave nas laterais e acabamento preciso.","photo-1621605815971-fbc98d665033","R$ 45,00"],["Low Fade","degrade","Degradê baixo, discreto e elegante.","photo-1599351431202-1e0f0137899a","R$ 45,00"],["Mid Fade","degrade","Equilíbrio entre clássico e moderno.","photo-1503951914875-452162b0f3f1","R$ 45,00"],["High Fade","degrade","Laterais mais altas para um visual marcante.","photo-1622286342621-4bd786c2447c","R$ 45,00"],["Taper Fade","degrade","Acabamento gradual nas costeletas e nuca.","photo-1621605815971-fbc98d665033","R$ 45,00"],["Corte Americano","moderno","Topo texturizado e laterais alinhadas.","photo-1599351431202-1e0f0137899a","R$ 45,00"],["Corte Social","classico","Visual alinhado para todas as ocasiões.","photo-1503327431567-3ab5e6e79140","R$ 45,00"],["Corte Militar","classico","Prático, baixo e cheio de personalidade.","photo-1503951914875-452162b0f3f1","R$ 40,00"],["Corte na Tesoura","classico","Caimento natural e acabamento personalizado.","photo-1599351431202-1e0f0137899a","R$ 50,00"],["Buzz Cut","moderno","Corte curto e uniforme, de baixa manutenção.","photo-1622286342621-4bd786c2447c","R$ 40,00"],["Mullet","moderno","Um clássico repaginado e cheio de atitude.","photo-1503327431567-3ab5e6e79140","R$ 50,00"],["Moicano","moderno","Laterais marcadas e destaque no topo.","photo-1621605815971-fbc98d665033","R$ 50,00"],["Freestyle","moderno","Riscos e desenhos personalizados no corte.","photo-1599351431202-1e0f0137899a","A partir de R$ 55,00"],["Corte infantil","infantil","Estilo e cuidado para os pequenos.","photo-1503951914875-452162b0f3f1","R$ 35,00"]];
const grid=document.getElementById("cutGrid");
function renderCuts(filter="todos"){grid.replaceChildren();cuts.filter(c=>filter==="todos"||c[1]===filter).forEach(c=>{const card=document.createElement("article");card.className="cut-card";const img=document.createElement("img");img.loading="lazy";img.alt="Foto de referência: "+c[0];img.src=`https://images.unsplash.com/${c[3]}?auto=format&fit=crop&w=700&q=80`;img.onerror=()=>{img.src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=700&q=80"};const info=document.createElement("div");info.className="cut-info";const tag=document.createElement("small");tag.textContent="NOIR BARBER / CORTE";const title=document.createElement("h3");title.textContent=c[0];const desc=document.createElement("p");desc.textContent=c[2];const price=document.createElement("strong");price.className="cut-price";price.textContent=c[4];info.append(tag,title,desc,price);card.append(img,info);grid.append(card)})}
renderCuts();
document.querySelectorAll(".filters button").forEach(button=>button.addEventListener("click",()=>{document.querySelectorAll(".filters button").forEach(b=>b.classList.remove("active"));button.classList.add("active");renderCuts(button.dataset.filter)}));
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰"});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰"}));
const date=document.querySelector('input[name="data"]');const today=new Date();date.min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
const bookingForm=document.getElementById("bookingForm");
const bookingFeedback=document.getElementById("bookingFeedback");
bookingForm.addEventListener("submit",async event=>{
  event.preventDefault();
  const botao=bookingForm.querySelector('button[type="submit"]');
  const dados=Object.fromEntries(new FormData(bookingForm));
  bookingFeedback.textContent="Salvando seu horário...";
  bookingFeedback.classList.remove("success","error");
  botao.disabled=true;
  try{
    const resposta=await fetch("/api/agendamentos",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify(dados)
    });
    const resultado=await resposta.json();
    if(!resposta.ok) throw new Error(resultado.erro||"Não foi possível salvar o horário.");
    const dataBR=new Date(dados.data+"T12:00:00").toLocaleDateString("pt-BR");
    bookingFeedback.textContent=`Horário salvo com sucesso! ${dataBR} às ${dados.hora}. Seu agendamento foi registrado.`;
    bookingFeedback.classList.add("success");
    bookingForm.reset();
    date.min=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
  }catch(erro){
    bookingFeedback.textContent=erro.message||"Erro ao salvar. Tente novamente.";
    bookingFeedback.classList.add("error");
  }finally{
    botao.disabled=false;
  }
});