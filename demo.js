const params = new URLSearchParams(location.search);
const product = window.portfolioProjects?.find(p => p.id === params.get("produto"));
if (!product || !product.demo) location.replace(product?.id==="fattor"?"systems.html#fattor-case":"index.html#projetos");
else {
  document.title = `${product.name} · Demonstração interativa`;
  document.querySelector("#demo-category").textContent = product.category;
  document.querySelector("#demo-title").textContent = product.name;
  document.querySelector("#demo-description").textContent = product.description;
  document.querySelector("#demo-features").innerHTML = product.features.map(f=>`<span>✳ &nbsp;${f}</span>`).join("");
  const appInstance = document.querySelector("#app-instance");
  if(product.id==="solicita"){
    window.mountSolicitaDemo(appInstance,product);
  }else if(["academy","atlas","gdoc","mobiliza","prisma"].includes(product.id)){
    window.mountProductDemo(appInstance,product);
  }else{
  let currentView = product.previewView||product.nav[0];
  appInstance.innerHTML = window.renderPortfolioApp(product,currentView,true);

  const mock = window.portfolioMock;
  const closeDrawer = () => appInstance.querySelector(".app-modal-backdrop")?.remove();
  const toast = (message) => {
    appInstance.querySelector(".app-toast")?.remove();
    const item = document.createElement("div"); item.className="app-toast"; item.setAttribute("role","status"); item.textContent=message;
    appInstance.querySelector(".app-shell")?.append(item);
    window.setTimeout(()=>item.remove(),3000);
  };

  function drawer(title,body,actions=""){
    closeDrawer();
    const backdrop=document.createElement("div");backdrop.className="app-modal-backdrop";backdrop.innerHTML=`<aside class="app-drawer" role="dialog" aria-modal="true" aria-label="${title}"><div class="app-drawer-top"><h3>${title}</h3><button class="app-close" data-action="close" aria-label="Fechar">×</button></div>${body}${actions?`<div class="drawer-actions">${actions}</div>`:""}</aside>`;
    backdrop.addEventListener("click",e=>{if(e.target===backdrop)closeDrawer()});
    appInstance.querySelector(".app-shell")?.append(backdrop);
  }

  function recordDrawer(row){
    const index=Number(row.dataset.record||0), text=row.innerText.trim().split("\n");
    if(product.id==="solicita"){
      const ref=text[0]||"SC-0248 · Compra emergencial";
      drawer(ref,`<div class="drawer-field"><small>DESCRIÇÃO</small><b>${text[1]||"Compra de material para a operação"}</b></div><div class="drawer-field"><small>VALOR ESTIMADO</small><b>${text.find(x=>x.includes("R$"))||"R$ 1.860,00"}</b></div><div class="drawer-field"><small>JUSTIFICATIVA</small><b>Reposição necessária para manter a operação em andamento.</b></div><div class="drawer-field"><small>TRILHA DE APROVAÇÃO</small><b>Solicitante → Gestor → Financeiro</b></div><div class="app-card"><b class="app-card-title">Evidências anexadas</b><p>📎 cotacao_fornecedor.pdf &nbsp; · &nbsp; 🧾 comprovante.jpg</p></div>`,`<button class="app-btn outline" data-action="return">Devolver para ajuste</button><button class="app-btn" data-action="approve" data-record="${index}">Aprovar</button>`);
    }else if(product.id==="gdoc"){
      const person=mock.personRows[index]||mock.personRows[0];
      drawer(person.name,`<div class="drawer-field"><small>CARGO · SETOR</small><b>${person.role} · ${person.cost}</b></div><div class="drawer-field"><small>CPF · ADMISSÃO</small><b>${person.cpf} · ${person.date}</b></div><div class="app-card"><b class="app-card-title">Checklist documental</b><div class="drawer-checklist">${["Contrato de trabalho","Termo de opção de VT","Sigilo e confidencialidade","Código de ética","Cartão de alimentação"].map((d,i)=>`<div><span>${d}</span><button data-action="document" data-doc="${i}" class="app-doc-mark ${person.docs[i]==="!"?"missing":""}">${person.docs[i]}</button></div>`).join("")}</div><p>O registro de anexos inclui data, hora e responsável.</p></div>`,`<button class="app-btn outline" data-action="close">Fechar prontuário</button><button class="app-btn" data-action="document">Vincular documento</button>`);
    }else if(product.id==="academy"){
      const title=row.querySelector("b")?.textContent||"Gestão de riscos na prática";
      drawer(title,`<div class="app-card"><span class="app-overline">CURSO ONLINE · GESTÃO DE PROJETOS</span><h3>Continue de onde parou</h3><p>Vídeo, materiais complementares e avaliação final ficam reunidos neste percurso.</p><div class="mini-progress"><i style="width:42%"></i></div><small class="app-subtle">42% concluído · 3 materiais disponíveis</small></div><div class="drawer-field"><small>PRÓXIMOS PASSOS</small><b>1. Aula 4 · Matriz de risco</b><b>2. Questionário final · nota mínima 8/10</b><b>3. Avaliação de reação</b></div>`,`<button class="app-btn outline" data-action="close">Voltar</button><button class="app-btn" data-action="course-play">▶ Reproduzir aula</button>`);
    }else if(product.id==="prisma"){
      drawer(text[0]||"Visão da equipe",`<div class="drawer-field"><small>ESPAÇO DE DESENVOLVIMENTO</small><b>Feedbacks, avaliações de desempenho e PDI</b></div><div class="app-card"><b class="app-card-title">Próxima conversa · 1:1</b><p>Alinhamento trimestral · quinta-feira, 14:30</p></div><div class="app-card"><b class="app-card-title">Pesquisa de pulso</b><p>Em andamento · suas respostas são registradas no seu contexto de equipe.</p></div>`,`<button class="app-btn" data-action="survey">Abrir atividade</button>`);
    }else if(product.id==="mobiliza"){
      const job=mock.jobRows[index%mock.jobRows.length];const stage=row.closest(".app-opening-col")?.querySelector("header span")?.textContent||"Aberta";
      drawer(job.title,`<div class="drawer-field"><small>PROJETO · LOCAL</small><b>${job.team} · ${job.place}</b></div><div class="drawer-field"><small>RESPONSÁVEL · ABERTURA</small><b>${job.owner} · ${job.age}</b></div><div class="app-card"><b class="app-card-title">Etapa atual</b><p>${stage}</p><div class="app-bar-list"><div><span>Histórico</span><i><b style="width:63%"></b></i><small>63%</small></div></div></div><div class="drawer-field"><small>PRÓXIMA AÇÃO</small><b>Revisar requisitos e atualizar candidatos.</b></div>`,`<button class="app-btn outline" data-action="close">Fechar</button><button class="app-btn" data-action="advance" data-record="${index}">Avançar etapa</button>`);
    }else{
      const asset=mock.assetRows[index]||mock.assetRows[0];
      drawer(asset.id,`<div class="drawer-field"><small>ATIVO · TIPO</small><b>${asset.model} · ${asset.type}</b></div><div class="drawer-field"><small>Nº SÉRIE · LOCALIDADE</small><b>${asset.serial} · ${asset.place}</b></div><div class="drawer-field"><small>PROPRIETÁRIO · STATUS</small><b>${asset.owner} · ${asset.status}</b></div><div class="app-card"><b class="app-card-title">Histórico do ativo</b><p>15/04 · Atribuído a ${asset.owner}</p><p>12/02 · Termo de responsabilidade vinculado</p><p>04/01 · Cadastro no inventário</p></div>`,`<button class="app-btn outline" data-action="close">Fechar</button><button class="app-btn" data-action="asset-event">Registrar alteração</button>`);
    }
  }

  function openNewForm(){
    const title=product.id==="solicita"?"Nova solicitação":product.id==="mobiliza"?"Nova vaga":product.id==="atlas"?"Cadastrar ativo":"Novo registro";
    drawer(title,`<form id="demo-form"><label class="drawer-field"><small>TÍTULO / IDENTIFICAÇÃO</small><input required class="app-input" placeholder="Descreva o registro" /></label><label class="drawer-field"><small>CONTEXTO</small><textarea class="app-input" rows="3" placeholder="Inclua as informações necessárias"></textarea></label><p>Esta é uma demonstração. O envio não grava dados reais.</p><div class="drawer-actions"><button class="app-btn outline" type="button" data-action="close">Cancelar</button><button class="app-btn" type="submit">Salvar rascunho</button></div></form>`);
  }

  function filterRows(){
    const query=(appInstance.querySelector("[data-search-input]")?.value||"").trim().toLowerCase();
    const owner=(appInstance.querySelector("[data-owner-search]")?.value||"").trim().toLowerCase();
    const status=appInstance.querySelector("[data-status-filter]")?.value||"";
    appInstance.querySelectorAll("[data-row]").forEach(row=>{
      const text=row.dataset.search||row.innerText.toLowerCase();
      const ownerMatch=!owner||text.includes(owner);
      const textMatch=!query||text.includes(query);
      const statusMatch=!status||text.includes(status.toLowerCase());
      row.classList.toggle("is-filtered-out",!(textMatch&&ownerMatch&&statusMatch));
    });
  }

  appInstance.addEventListener("input",e=>{if(e.target.matches("[data-search-input],[data-owner-search]"))filterRows()});
  appInstance.addEventListener("change",e=>{if(e.target.matches("[data-status-filter]"))filterRows()});
  appInstance.addEventListener("click",e=>{
    const viewLink=e.target.closest("[data-view-link]");
    if(viewLink){currentView=viewLink.dataset.viewLink;appInstance.innerHTML=window.renderPortfolioApp(product,currentView,true);return}
    const nav=e.target.closest("[data-view]");
    if(nav){currentView=nav.dataset.view;appInstance.innerHTML=window.renderPortfolioApp(product,currentView,true);return}
    const action=e.target.closest("[data-action]");
    if(action){
      const kind=action.dataset.action;
      if(kind==="close"){closeDrawer();return}
      if(kind==="new"){openNewForm();return}
      if(kind==="decide"){const row=action.closest("[data-row]");if(row)recordDrawer(row);return}
      if(kind==="mood"){appInstance.querySelectorAll(".app-mood button").forEach(b=>b.classList.toggle("selected",b===action));toast("Check-in registrado nesta demonstração.");return}
      if(kind==="course"){recordDrawer(action.closest("[data-row]")||action.closest(".app-course-row")||action.parentElement);return}
      if(kind==="course-play"){closeDrawer();toast("Aula iniciada · progresso da demonstração atualizado.");return}
      if(kind==="certificate"){drawer("Certificado verificável",`<div class="app-certificate"><span>ACADEMY · CERTIFICADO</span><i>▦</i><b>Certificado válido</b><small>Validação demonstrativa por QR Code.</small></div>`);return}
      if(kind==="document"){const mark=action.matches(".app-doc-mark")?action:appInstance.querySelector(".drawer-checklist .app-doc-mark.missing");if(mark){mark.textContent="✓";mark.classList.remove("missing");toast("Documento vinculado nesta demonstração.")}return}
      if(kind==="approve"||kind==="return"){
        const row=appInstance.querySelector(`.app-queue-item[data-record="${action.dataset.record}"]`);
        if(row){const button=row.querySelector("[data-action='decide']");if(button){button.textContent=kind==="approve"?"Aprovada":"Devolvida";button.disabled=true;button.classList.add("outline")}}
        closeDrawer();toast(kind==="approve"?"Decisão aprovada nesta demonstração.":"Solicitação devolvida nesta demonstração.");return;
      }
      if(kind==="advance"){
        const row=appInstance.querySelector(`.app-opening-card[data-record="${action.dataset.record}"]`);
        const col=row?.closest(".app-opening-col"),next=col?.nextElementSibling;
        if(row&&next){row.querySelector("span")&&(row.querySelector("span").textContent="Etapa atualizada agora");next.append(row);const count=next.querySelector("header small");if(count)count.textContent=String(Number(count.textContent||0)+1);toast("Vaga movida para a próxima etapa.")}closeDrawer();return;
      }
      if(kind==="asset-event"||kind==="survey"||kind==="action"){closeDrawer();toast("Ação registrada somente nesta demonstração.");return}
      if(kind==="filter"){appInstance.querySelectorAll("[data-search-input],[data-owner-search]").forEach(i=>i.value="");const sel=appInstance.querySelector("[data-status-filter]");if(sel)sel.value="";filterRows();return}
    }
    const row=e.target.closest("[data-row]");
    if(row&&product.id!=="solicita")recordDrawer(row);
    else if(row&&product.id==="solicita")recordDrawer(row);
  });
  appInstance.addEventListener("submit",e=>{if(e.target.id==="demo-form"){e.preventDefault();closeDrawer();toast("Rascunho criado nesta demonstração.")}});
  }
}
