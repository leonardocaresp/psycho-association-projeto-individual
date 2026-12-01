
function apagarCarregamento() {
  window.addEventListener("pageshow", function (event) {
    var carregamentoExistente = document.querySelector(".carregamento");
    if (carregamentoExistente) {
      carregamentoExistente.remove();
    }
  });
}

function trocarTela(link) {
  var carregamento = document.createElement("div");
  carregamento.classList.add("carregamento");
  carregamento.innerHTML = `<img src="${window.location.origin}/assets/carregamento.gif">`;

  document.body.appendChild(carregamento);

  setTimeout(() => {
    window.location = link;
  }, 1700);
}

function trocarTelaQuizPorSelect(selectElement) {
  if (!selectElement) {
    return;
  }

  if (selectElement.value === 'geral') {
    window.location = 'quiz.html';
  } else {
    window.location = 'quiz-ultima-tentativa.html';
  }
}

let navAberta = true;

function fecharNav() {
  let nav = document.querySelector("nav");
  let main = document.querySelector("main");
  let navWidth = 11;
  let navPadding = 40;

  if (navAberta) {
    nav.style.width = "0px";
    nav.style.padding = "0px";

    main.style.marginLeft = "0px";
    main.style.padding = "100px 80px 30px 80px";

    nav.innerHTML = `<button class="close-nav" onclick="fecharNav()">
      >
    </button>
    `
    navAberta = false;

  } else {
    nav.style.width = `${navWidth}%`;
    nav.style.padding = `${navPadding}px`;

    main.style.marginLeft = `calc(${navWidth}% + ${navPadding * 2}px)`;
    main.style.padding = "100px 40px 30px 40px";

    if (window.location.href == `${window.location.origin}/public/dashboard/dashboard.html` || window.location.href == `${window.location.origin}/dashboard/dashboard.html`) {
      nav.innerHTML = `<button class="close-nav" onclick="fecharNav()">
      <
    </button>
    <div class="nav-button selected">
      <span>PAINEL DE CONTROLE</span>
      <span><i class="material-icons">dashboard</i></span>
    </div>
    <div class="nav-button" onclick="window.location = 'ocorrencias.html'">
      <span>OCORRÊNCIAS</span>
     <span><i class="material-icons">view_comfy</i></span>
    </div>
    <div class="nav-button" onclick="window.location = 'paranormais.html'">
      <span>ARQUIVO DE INDIVÍDUOS</span>
      <span><i class="material-icons"">group</i></span>
    </div>
    <div class="nav-button" onclick="window.location = 'quiz.html'">
      <span>EXAME DE APTIDÃO</span>
      <span><i class="material-icons">quiz</i></span>
    </div>
    <div class="nav-button" onclick="window.location = 'jogo.html'">
                    <span>COMBATER ESPÍRITOS</span>
                    <span><i class="material-icons"><svg xmlns="http://w3.org" height="24px" viewBox="0 0 24 24"
                                width="24px" fill="currentColor">
                                <path
                                    d="M6.92 5H5l9 9 1-.94m4.96 6.06-.84.84a.996.996 0 0 1-1.41 0l-3.12-3.12-2.68 2.66-1.41-1.41 1.42-1.42L3 7.75V3h4.75l8.92 8.92 1.42-1.42 1.41 1.41-2.67 2.67 3.12 3.12c.4.4.4 1.03.01 1.42Z" />
                            </svg></i></span>
                </div>

    <button class="disconnect" onclick="limparSessao()">
      DESCONECTAR
    </button>`
    } else if (window.location.href == `${window.location.origin}/public/dashboard/paranormais.html` || window.location.href == `${window.location.origin}/dashboard/paranormais.html`) {
       nav.innerHTML = `<button class="close-nav" onclick="fecharNav()">
      <
    </button>
    <div class="nav-button" onclick="window.location = 'dashboard.html'">
      <span>PAINEL DE CONTROLE</span>
      <span><i class="material-icons">dashboard</i></span>
    </div>
    <div class="nav-button" onclick="window.location = 'ocorrencias.html'">
      <span>OCORRÊNCIAS</span>
     <span><i class="material-icons">view_comfy</i></span>
    </div>
    <div class="nav-button selected">
      <span>ARQUIVO DE INDIVÍDUOS</span>
      <span><i class="material-icons"">group</i></span>
    </div>
    <div class="nav-button" onclick="window.location = 'quiz.html'">
      <span>EXAME DE APTIDÃO</span>
      <span><i class="material-icons">quiz</i></span>
    </div>
    <div class="nav-button" onclick="window.location = 'jogo.html'">
                    <span>COMBATER ESPÍRITOS</span>
                    <span><i class="material-icons"><svg xmlns="http://w3.org" height="24px" viewBox="0 0 24 24"
                                width="24px" fill="currentColor">
                                <path
                                    d="M6.92 5H5l9 9 1-.94m4.96 6.06-.84.84a.996.996 0 0 1-1.41 0l-3.12-3.12-2.68 2.66-1.41-1.41 1.42-1.42L3 7.75V3h4.75l8.92 8.92 1.42-1.42 1.41 1.41-2.67 2.67 3.12 3.12c.4.4.4 1.03.01 1.42Z" />
                            </svg></i></span>
                </div>

    <button class="disconnect" onclick="limparSessao()">
      DESCONECTAR
    </button>`
    } else if (window.location.href == `${window.location.origin}/public/dashboard/quiz.html` || window.location.href == `${window.location.origin}/dashboard/quiz.html` || window.location.href == `${window.location.origin}/public/dashboard/quiz-jogo.html` || window.location.href == `${window.location.origin}/dashboard/quiz-jogo.html` || window.location.href == `${window.location.origin}/public/dashboard/quiz-ultima-tentativa.html` || window.location.href == `${window.location.origin}/dashboard/quiz-ultima-tentativa.html`) {
       nav.innerHTML = `<button class="close-nav" onclick="fecharNav()">
      <
    </button>
    <div class="nav-button" onclick="window.location = 'dashboard.html'">
      <span>PAINEL DE CONTROLE</span>
      <span><i class="material-icons">dashboard</i></span>
    </div>
    <div class="nav-button" onclick="window.location = 'ocorrencias.html'">
      <span>OCORRÊNCIAS</span>
     <span><i class="material-icons">view_comfy</i></span>
    </div>
    <div class="nav-button" onclick="window.location = 'paranormais.html'">
      <span>ARQUIVO DE INDIVÍDUOS</span>
      <span><i class="material-icons"">group</i></span>
    </div>
    <div class="nav-button selected">
      <span>EXAME DE APTIDÃO</span>
      <span><i class="material-icons">quiz</i></span>
    </div>
    <div class="nav-button" onclick="window.location = 'jogo.html'">
                    <span>COMBATER ESPÍRITOS</span>
                    <span><i class="material-icons"><svg xmlns="http://w3.org" height="24px" viewBox="0 0 24 24"
                                width="24px" fill="currentColor">
                                <path
                                    d="M6.92 5H5l9 9 1-.94m4.96 6.06-.84.84a.996.996 0 0 1-1.41 0l-3.12-3.12-2.68 2.66-1.41-1.41 1.42-1.42L3 7.75V3h4.75l8.92 8.92 1.42-1.42 1.41 1.41-2.67 2.67 3.12 3.12c.4.4.4 1.03.01 1.42Z" />
                            </svg></i></span>
                </div>

    <button class="disconnect" onclick="limparSessao()">
      DESCONECTAR
    </button>`
    } else if (window.location.href == `${window.location.origin}/public/dashboard/ocorrencias.html` || window.location.href == `${window.location.origin}/dashboard/ocorrencias.html`) {
      nav.innerHTML = `<button class="close-nav" onclick="fecharNav()">
      <
    </button>
    <div class="nav-button" onclick="window.location = 'dashboard.html'">
      <span>PAINEL DE CONTROLE</span>
      <span><i class="material-icons">dashboard</i></span>
    </div>
    <div class="nav-button selected">
      <span>OCORRÊNCIAS</span>
     <span><i class="material-icons">view_comfy</i></span>
    </div>
    <div class="nav-button" onclick="window.location = 'paranormais.html'">
      <span>ARQUIVO DE INDIVÍDUOS</span>
      <span><i class="material-icons"">group</i></span>
    </div>
    <div class="nav-button" onclick="trocarTela('../index.html')">
      <span>EXAME DE APTIDÃO</span>
      <span><i class="material-icons">quiz</i></span>
    </div>
    <div class="nav-button" onclick="window.location = 'jogo.html'">
                    <span>COMBATER ESPÍRITOS</span>
                    <span><i class="material-icons"><svg xmlns="http://w3.org" height="24px" viewBox="0 0 24 24"
                                width="24px" fill="currentColor">
                                <path
                                    d="M6.92 5H5l9 9 1-.94m4.96 6.06-.84.84a.996.996 0 0 1-1.41 0l-3.12-3.12-2.68 2.66-1.41-1.41 1.42-1.42L3 7.75V3h4.75l8.92 8.92 1.42-1.42 1.41 1.41-2.67 2.67 3.12 3.12c.4.4.4 1.03.01 1.42Z" />
                            </svg></i></span>
                </div>

    <button class="disconnect" onclick="limparSessao()">
      DESCONECTAR
    </button>`
    } else {
      nav.innerHTML = `<button class="close-nav" onclick="fecharNav()">
      < </button>
        <div class="nav-button" onclick="window.location = 'dashboard.html'">
          <span>PAINEL DE CONTROLE</span>
          <span><i class="material-icons">dashboard</i></span>
        </div>
        <div class="nav-button" onclick="window.location = 'ocorrencias.html'">
          <span>OCORRÊNCIAS</span>
          <span><i class="material-icons">view_comfy</i></span>
        </div>
        <div class="nav-button" onclick="window.location = 'paranormais.html'">
          <span>ARQUIVO DE INDIVÍDUOS</span>
          <span><i class="material-icons"">group</i></span>
    </div>
    <div class=" nav-button" onclick="window.location = 'quiz.html'">
              <span>EXAME DE APTIDÃO</span>
              <span><i class="material-icons">quiz</i></span>
        </div>
        <div class="nav-button selected">
          <span>COMBATER ESPÍRITOS</span>
          <span><i class="material-icons"><svg xmlns="http://w3.org" height="24px" viewBox="0 0 24 24" width="24px" fill="currentColor">
  <path d="M6.92 5H5l9 9 1-.94m4.96 6.06-.84.84a.996.996 0 0 1-1.41 0l-3.12-3.12-2.68 2.66-1.41-1.41 1.42-1.42L3 7.75V3h4.75l8.92 8.92 1.42-1.42 1.41 1.41-2.67 2.67 3.12 3.12c.4.4.4 1.03.01 1.42Z"/>
</svg></i></span>
        </div>

        <button class="disconnect" onclick="limparSessao()">
          DESCONECTAR
        </button>`
    } 

    navAberta = true;
  } 
}
