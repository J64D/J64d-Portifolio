// Atualização dez/2026: novos projetos em destaque + correção da API Preditiva.
(function () {
  var novos = [
    {
      titulo: 'Aru — The Dark Cat',
      descricao: 'Bot oficial da Scarlet Studio para Discord: moderação, economia, RPG, companheiros, minijogos e música. 40 comandos slash, testes automatizados e CI verde, hospedado no Render.',
      tags: ['Node.js', 'discord.js', 'Open Source', 'CI/CD'],
      github: 'https://github.com/J64D/AruTheDarkCatBot',
      demo: 'https://discord.com/oauth2/authorize?client_id=481494740370718731&permissions=1099783334998&integration_type=0&scope=bot+applications.commands',
      demoLabel: 'Adicionar ao servidor',
      imagem: '/assets/aru-cover.jpg'
    },
    {
      titulo: 'WorktreeSpace',
      descricao: 'Gestão de projetos com painel executivo e auditoria preditiva. CI/CD completo: validação a cada push e deploy automático no GitHub Pages.',
      tags: ['JavaScript', 'Docker', 'PostgreSQL', 'CI/CD'],
      github: 'https://github.com/J64D/worktreespace',
      demo: 'https://j64d.github.io/worktreespace/',
      demoLabel: 'Ver ao vivo',
      imagem: '/assets/worktreespace-cover.jpg'
    }
  ];

  function card(p) {
    var tags = p.tags.map(function (t) {
      return '<span class="px-2 py-0.5 rounded-md bg-primary-600/10 text-primary-400 border border-primary-500/20 text-[10px] sm:text-xs">' + t + '</span>';
    }).join('');
    return '<article data-novo-projeto="1" class="bg-white/[0.03] border border-white/10 rounded-2xl p-4 sm:p-5 hover:border-primary-500/30 transition-all duration-300 flex flex-col">' +
      (p.imagem ? '<img src="' + p.imagem + '" alt="' + p.titulo + '" class="w-full h-40 object-cover rounded-xl mb-3" loading="lazy">' : '') +
      '<h3 class="text-base sm:text-lg font-bold text-white mb-2">' + p.titulo + '</h3>' +
      '<p class="text-gray-500 text-xs sm:text-sm leading-relaxed mb-3 flex-1">' + p.descricao + '</p>' +
      '<div class="flex flex-wrap gap-1.5 mb-4">' + tags + '</div>' +
      '<div class="flex gap-3">' +
      '<a href="' + p.github + '" target="_blank" rel="noopener noreferrer" class="text-xs sm:text-sm text-gray-300 hover:text-white transition-colors"><i class="fa-brands fa-github"></i> GitHub</a>' +
      '<a href="' + p.demo + '" target="_blank" rel="noopener noreferrer" class="text-xs sm:text-sm text-primary-400 hover:text-primary-300 transition-colors">' + p.demoLabel + ' →</a>' +
      '</div></article>';
  }

  function aplicar() {
    var grid = document.getElementById('projectsGrid');
    if (!grid) return false;
    if (!grid.children.length) return false;
    if (grid.querySelector('[data-novo-projeto]')) return true;
    novos.forEach(function (p) { grid.insertAdjacentHTML('afterbegin', card(p)); });
    // Corrige a descrição da API Preditiva (stack real: Node/TypeScript + Groq)
    grid.querySelectorAll('article, div').forEach(function (el) {
      if (el.textContent && el.textContent.indexOf('FastAPI') !== -1 && el.children.length < 12) {
        el.innerHTML = el.innerHTML
          .replace(/FastAPI/g, 'Node.js + TypeScript')
          .replace(/Scikit-learn \+ TensorFlow/g, 'IA generativa (Groq)')
          .replace(/machine learning/g, 'IA');
      }
    });
    return true;
  }

  var tentativas = 0;
  var timer = setInterval(function () {
    tentativas += 1;
    aplicar();
  }, 500);
})();

// Remove cards de projetos excluídos do GitHub (dez/2026).
(function () {
  var removidos = ['Automação WhatsApp Python', 'Snake Game'];
  function limpar() {
    var grid = document.getElementById('projectsGrid');
    if (!grid || !grid.children.length) return false;
    var achou = false;
    Array.prototype.slice.call(grid.children).forEach(function (card) {
      var titulo = card.querySelector('h3');
      if (titulo && removidos.indexOf(titulo.textContent.trim()) !== -1) {
        card.remove();
        achou = true;
      }
    });
    return achou;
  }
  var tentativas = 0;
  var timer = setInterval(function () {
    tentativas += 1;
    limpar();
  }, 500);
  // Reaplica quando o filtro/role re-renderiza a grade.
  var grid = document.getElementById('projectsGrid');
  if (grid && window.MutationObserver) {
    new MutationObserver(function () { limpar(); }).observe(grid, { childList: true });
  }
})();


// Posicionamento: desenvolvedor na Scarlet Studio (sem "Fundador" em destaque).
(function () {
  var trocas = [
    ['Sou fundador da Scarlet Studio, onde lidero tecnicamente produtos digitais, APIs e soluções para negócios.',
     'Na Scarlet Studio, desenvolvo produtos digitais, APIs e soluções para negócios, do backend à publicação.'],
    ['Fundador, Scarlet Studio', 'Desenvolvedor, Scarlet Studio'],
    ['Fundador da Scarlet Studio', 'Desenvolvedor na Scarlet Studio'],
    ['fundador da Scarlet Studio', 'desenvolvedor na Scarlet Studio'], ['fundador da', 'desenvolvedor na'], ['Fundador da', 'Desenvolvedor na'], ['FUNDADOR', 'DESENVOLVEDOR'], ['Fundador', 'Desenvolvedor'], ['fundador', 'desenvolvedor']
  ];
  function aplicar() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      var texto = node.nodeValue;
      trocas.forEach(function (par) {
        if (texto.indexOf(par[0]) !== -1) texto = texto.split(par[0]).join(par[1]);
      });
      if (texto !== node.nodeValue) node.nodeValue = texto;
    }
  }
  setInterval(aplicar, 800);
})();

/* Contadores: garante valor final quando a animação não dispara */
(function () {
  var valores = [
    [/anos|experi/i, '5+'],
    [/projetos/i, '45+'],
    [/tecnologias/i, '35+'],
    [/certifica/i, '8+']
  ];
  function corrigir() {
    document.querySelectorAll('span,div,p,h2,h3,strong').forEach(function (el) {
      if (el.children.length) return;
      var texto = (el.textContent || '').trim();
      if (!/^0\+?$/.test(texto)) return;
      var contexto = '';
      var pai = el.parentElement;
      for (var i = 0; i < 3 && pai; i++) { contexto = pai.textContent || ''; pai = pai.parentElement; }
      valores.forEach(function (par) {
        if (par[0].test(contexto)) el.textContent = par[1];
      });
    });
  }
  setInterval(corrigir, 800);
})();
