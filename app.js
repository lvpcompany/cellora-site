import * as THREE from 'three';

const CHK = 'https://pay.cakto.com.br/';
const TOUCH = matchMedia('(hover: none), (pointer: coarse)').matches || innerWidth < 820;
if (TOUCH) document.documentElement.classList.add('touch');
const P = [
  { id:'mf62gg7', cat:'tributario', name:'ReformaClara: Simulador de IBS e CBS', price:37.00, cover:'capa-reformaclara.jpg', desc:'Compare a carga de hoje com IBS e CBS por regime (Simples, Presumido e Real). Inclui 4 bônus.' },
  { id:'yjwhuse', cat:'tributario', name:'Calculadora de Preço de Venda com IBS e CBS', price:17.00, cover:'capa-calculadora-ibs.jpg', desc:'Preço sem imposto, imposto a recolher e preço final ao cliente, com créditos de IBS e CBS.' },
  { id:'7i34ogm', cat:'tributario', name:'Fluxo de Caixa com Split Payment', price:17.00, cover:'capa-fluxo-split.jpg', desc:'Veja como o recolhimento na liquidação do pagamento muda o seu caixa.' },
  { id:'ux29rqy', cat:'tributario', name:'Kit de Apresentação da Reforma ao Cliente', price:14.00, cover:'capa-kit-apresentacao.jpg', desc:'Material pronto para explicar o impacto da reforma tributária ao cliente.' },
  { id:'3anurep', cat:'tributario', name:'Carteira de Clientes IBS e CBS (10 clientes)', price:27.00, cover:'capa-carteira.jpg', desc:'Simule o impacto da reforma em até 10 clientes: carga atual e nova carga.' },
  { id:'3vhdy4e', cat:'tributario', name:'Carteira de Clientes IBS e CBS (30 clientes)', price:47.00, cover:'capa-carteira.jpg', desc:'Simule o impacto da reforma em até 30 clientes de uma vez, com resumo da carteira.' },
  { id:'hhzxjc2', cat:'financas', name:'Controle Financeiro Pessoal', price:19.90, cover:'capa-controle-financeiro.png', desc:'Receitas, despesas, saldo e gráfico por categoria em um resumo automático.' },
  { id:'hjsabed', cat:'negocios', name:'Fluxo de Caixa Mensal', price:24.90, cover:'capa-fluxo-de-caixa.png', desc:'12 meses de entradas e saídas, saldo acumulado e alerta de saldo negativo.' },
  { id:'ve26nvu', cat:'negocios', name:'Controle de Estoque', price:24.90, cover:'capa-estoque.png', desc:'Saldo, valor em estoque e aviso de reposição para cada produto.' },
  { id:'382ghrx', cat:'financas', name:'Orçamento Familiar 50/30/20', price:14.90, cover:'capa-orcamento.png', desc:'Compare o gasto real com a meta de necessidades, desejos e poupança.' },
  { id:'9mtnk77', cat:'negocios', name:'Controle de Vendas e Clientes', price:24.90, cover:'capa-vendas.png', desc:'Vendas, status de pagamento, faturamento e ticket médio em um painel.' },
  { id:'vm8eess', cat:'vida', name:'Treino e Evolução', price:14.90, cover:'capa-treino.png', desc:'Séries, cargas e volume por grupo muscular, com gráfico de evolução.' },
  { id:'336rsiu', cat:'vida', name:'Planejamento de Estudos', price:14.90, cover:'capa-estudos.png', desc:'Matérias, horas, progresso e dias restantes até a prova.' },
  { id:'ua4t3dm', cat:'financas', name:'Contas a Pagar e Receber', price:19.90, cover:'capa-contas.png', desc:'Vencimentos, atrasos e saldo previsto, com alertas automáticos.' },
  { id:'gjxufna', cat:'vida', name:'Diário Alimentar e Macros', price:19.90, cover:'capa-diario-alimentar.png', desc:'Calorias, proteínas, carboidratos e gorduras por dia, com meta diária.' },
  { id:'ht6cwu6', cat:'vida', name:'Medidas Corporais e Peso', price:14.90, cover:'capa-medidas.png', desc:'Peso, medidas, IMC e meta, com gráfico da sua evolução.' },
  { id:'shgnfer', cat:'vida', name:'Controle de Notas e Médias', price:12.90, cover:'capa-notas.png', desc:'Notas por matéria, média, quanto falta para passar e situação.' },
  { id:'3fop942', cat:'vida', name:'Cronograma de Revisão Espaçada', price:14.90, cover:'capa-revisao.png', desc:'Revisões de 1, 7 e 30 dias calculadas sozinhas, com aviso de atraso.' },
  { id:'mhu2ngu', cat:'financas', name:'Metas Financeiras e Reserva de Emergência', price:19.90, cover:'capa-metas.png', desc:'Metas com prazo, quanto guardar por mês e calculadora de reserva.' },
  { id:'ymjpu8e', cat:'financas', name:'Controle de Cartão de Crédito e Dívidas', price:19.90, cover:'capa-cartao.png', desc:'Parcelas, saldo devedor e quanto da renda está comprometido.' },
  { id:'o3zs47q', cat:'financas', name:'Lista de Compras e Gasto do Mês', price:12.90, cover:'capa-lista-compras.png', desc:'Mercado planejado por categoria, estimado x real e limite do mês.' },
  { id:'ab2dsi9', cat:'negocios', name:'Precificação e Margem de Lucro', price:24.90, cover:'capa-precificacao.png', desc:'Preço de venda ideal com custo, impostos e margem desejada.' },
  { id:'i9ss59m', cat:'negocios', name:'Orçamentos e Propostas para Clientes', price:19.90, cover:'capa-orcamentos.png', desc:'Orçamentos enviados, validade, status e taxa de aprovação.' }
];
const B = [
  { id:'3g8v47j', name:'Pacote Finanças Essencial', price:29.90, was:54.70, cover:'capa-pacote-financas.png', items:['Controle Financeiro Pessoal','Orçamento Familiar 50/30/20','Contas a Pagar e Receber'] },
  { id:'8puw5za', name:'Pacote Completo', price:69.90, was:158.20, cover:'capa-pacote-completo.png', hot:true, items:['As 8 planilhas essenciais da Cellora','Finanças, negócios, estudos e treino','Melhor custo por planilha'] },
  { id:'6kep7ao', name:'Pacote Negócios', price:44.90, was:94.60, cover:'capa-pacote-negocios.png', items:['Fluxo de Caixa Mensal','Controle de Estoque','Vendas e Clientes + Contas a Pagar'] }
];
const brl = v => 'R$ ' + v.toFixed(2).replace('.', ',');
const label = { financas:'Finanças', negocios:'Negócios', vida:'Estudos e treino', tributario:'Tributário' };

function card(p, extra = '') {
  return `<article class="card ${extra}" data-cat="${p.cat || ''}">
    <div class="glare"></div>
    <div class="cover">${p.hot ? '<span class="ribbon">Mais vendido</span>' : ''}<span class="tag">${p.cat ? label[p.cat] : 'Pacote'}</span>
      <img src="assets/capas/${p.cover}" alt="Capa ${p.name}" loading="lazy" onerror="this.style.display='none'"></div>
    <div class="body"><h3>${p.name}</h3>
      ${p.items ? '<ul class="list">' + p.items.map(i => '<li>' + i + '</li>').join('') + '</ul>' : '<p>' + p.desc + '</p>'}
      <div class="row"><div class="price">${p.was ? '<small>' + brl(p.was) + '</small>' : ''}${brl(p.price)}</div>
      <a class="btn btn-gold small" href="${CHK + p.id}"${TOUCH ? '' : ' target="_blank" rel="noopener"'}>Comprar</a></div></div></article>`;
}
document.getElementById('grid').innerHTML = P.map(p => card(p)).join('');
document.getElementById('bundles').innerHTML = B.map(b => card(b, 'bundle' + (b.hot ? ' hot' : ''))).join('');

/* filtros */
document.getElementById('filters').addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  document.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c === b));
  document.querySelectorAll('#grid .card').forEach(c => { c.style.display = (b.dataset.f === 'todos' || c.dataset.cat === b.dataset.f) ? '' : 'none'; });
});

/* inclinação 3D dos cartões */
if (!TOUCH) document.querySelectorAll('.card').forEach(c => {
  c.addEventListener('mousemove', e => {
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    c.style.transform = `rotateY(${(x - .5) * 14}deg) rotateX(${(.5 - y) * 14}deg) translateZ(8px)`;
    c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
  });
  c.addEventListener('mouseleave', () => { c.style.transform = ''; });
});

/* revelar ao rolar */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); if (e.target.classList.contains('card')) setTimeout(() => { e.target.style.transitionDelay = '0ms'; }, 1100); } }), { threshold: .12 });
document.querySelectorAll('.reveal, .card').forEach((el, i) => { if (!el.classList.contains('reveal')) el.classList.add('reveal'); el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });

/* nav, barra de progresso, cursor, menu */
const nav = document.getElementById('nav'), prog = document.getElementById('progress'), cur = document.getElementById('cursor');
addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', scrollY > 30);
  prog.style.width = (scrollY / (document.body.scrollHeight - innerHeight) * 100) + '%';
}, { passive: true });
if (!TOUCH) addEventListener('mousemove', e => { cur.style.left = e.clientX + 'px'; cur.style.top = e.clientY + 'px'; });
const burger = document.getElementById('burger'), menu = nav.querySelector('nav');
burger.onclick = () => menu.classList.toggle('open');
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

/* cena 3D: planilha dourada flutuante + partículas */
(function scene() {
  const cv = document.getElementById('bg3d');
  try {
    const gl = cv.getContext('webgl2') || cv.getContext('webgl');
    if (!gl || TOUCH || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    R.setPixelRatio(Math.min(devicePixelRatio, 2));
    const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(45, 1, .1, 100); C.position.set(0, 0, 11);
    S.add(new THREE.AmbientLight(0xffffff, .5));
    const k = new THREE.PointLight(0xf0d68a, 60, 40); k.position.set(5, 6, 8); S.add(k);
    const k2 = new THREE.PointLight(0x2dd4a0, 30, 40); k2.position.set(-7, -3, 6); S.add(k2);

    const grp = new THREE.Group(); S.add(grp);
    const gold = new THREE.MeshStandardMaterial({ color: 0xc9a24b, metalness: .9, roughness: .25 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x0b3d2e, metalness: .4, roughness: .5, transparent: true, opacity: .92 });
    const cols = 9, rows = 6, cells = [];
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(.78, .5, .18), (i + j) % 5 === 0 ? gold : dark);
      m.position.set((i - cols / 2 + .5) * .9, (j - rows / 2 + .5) * .62, 0);
      m.userData = { i, j }; grp.add(m); cells.push(m);
    }
    grp.rotation.set(-.35, -.5, .08); grp.position.set(3.4, 0, 0);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.6, .04, 16, 140), gold);
    ring.position.copy(grp.position); ring.rotation.x = 1.2; S.add(ring);
    const ring2 = ring.clone(); ring2.scale.set(1.3, 1.3, 1.3); ring2.rotation.set(.4, .8, 0); S.add(ring2);

    const N = 420, pos = new Float32Array(N * 3);
    for (let n = 0; n < N; n++) { pos[n * 3] = (Math.random() - .5) * 26; pos[n * 3 + 1] = (Math.random() - .5) * 16; pos[n * 3 + 2] = (Math.random() - .5) * 12; }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xf0d68a, size: .045, transparent: true, opacity: .7 })); S.add(pts);

    let mx = 0, my = 0;
    addEventListener('mousemove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
    function size() { const w = cv.clientWidth, h = cv.clientHeight; R.setSize(w, h, false); C.aspect = w / h; C.updateProjectionMatrix(); const m = w < 820; grp.position.x = ring.position.x = ring2.position.x = m ? 0 : 3.4; grp.position.y = ring.position.y = ring2.position.y = m ? 3.2 : 0; grp.scale.setScalar(m ? .62 : 1); ring.scale.setScalar(m ? .62 : 1); ring2.scale.setScalar(m ? .8 : 1.3); }
    addEventListener('resize', size); size();
    const t0 = performance.now();
    (function loop() {
      const t = (performance.now() - t0) / 1000;
      cells.forEach(c => { c.position.z = Math.sin(t * 1.4 + c.userData.i * .6 + c.userData.j * .5) * .35; });
      grp.rotation.y = -.5 + mx * .5 + Math.sin(t * .4) * .08; grp.rotation.x = -.35 + my * .35;
      ring.rotation.z = t * .25; ring2.rotation.y = t * .18; pts.rotation.y = t * .02;
      scrollY < innerHeight * 1.2 && R.render(S, C);
      requestAnimationFrame(loop);
    })();
  } catch (e) { /* sem WebGL: o fundo em gradiente permanece */ }
})();
