// ============================================================
//  DADOS DA BARBEARIA: edite só este arquivo para cada cliente
//  (cores: início do style.css | logo: img/logo.svg)
// ============================================================
const CONFIG = {
  nome: "Pente Zero",

  // Só números, com 55 + DDD. Ex: "5551999998888"
  // Vazio = modo demonstração: mostra a mensagem na tela em vez de abrir o WhatsApp.
  whatsapp: "",
  telefoneExibido: "(51) 90000-0000",

  endereco: "Avenida Exemplo, 456",
  bairro: "Centro",
  cidade: "Porto Alegre/RS",
  mapa: "Centro Histórico, Porto Alegre - RS", // busca usada no Google Maps

  // Começa no domingo. null = fechado
  horarios: [
    null,               // domingo
    null,               // segunda
    ["09:00", "20:00"], // terça
    ["09:00", "20:00"], // quarta
    ["09:00", "20:00"], // quinta
    ["09:00", "20:00"], // sexta
    ["08:00", "18:00"], // sábado
  ],

  // Do mesmo "grupo", o cliente só pode escolher um (ex.: um tipo de corte)
  servicos: [
    { nome: "Corte na tesoura", preco: 55, min: 45, desc: "Lavagem, corte e finalização", grupo: "corte" },
    { nome: "Degradê", preco: 50, min: 45, desc: "Baixo, médio ou alto, com pezinho na navalha", grupo: "corte" },
    { nome: "Só máquina", preco: 35, min: 25, desc: "Um pente só, na altura que você escolher", grupo: "corte" },
    { nome: "Barba completa", preco: 40, min: 30, desc: "Toalha quente, navalha e balm", grupo: "barba" },
    { nome: "Barba na máquina", preco: 25, min: 15, desc: "Aparar e desenhar o contorno", grupo: "barba" },
    { nome: "Sobrancelha", preco: 15, min: 10, desc: "Limpeza na navalha ou pinça" },
    { nome: "Hidratação", preco: 25, min: 15, desc: "Cabelo ou barba, com massagem" },
  ],
  servicoDoPente: "Só máquina", // entra na comanda quando o cliente escolhe um pente

  pentes: [
    { n: 0, mm: 0.5, texto: "Quase na pele. É de onde sai todo degradê." },
    { n: 1, mm: 3, texto: "Bem curto, com uma sombra de cabelo. Prático no calor." },
    { n: 2, mm: 6, texto: "O curto de todo dia. Combina com barba cheia." },
    { n: 3, mm: 10, texto: "Curto com volume. Disfarça falhas e entradas." },
    { n: 4, mm: 13, texto: "O mais longo na máquina. Já dá para pentear com os dedos." },
  ],

  equipe: [
    { nome: "Caio", faz: "Cabelo crespo e cacheado", foto: "img/caio.jpg" },
    { nome: "Renan", faz: "Degradê e corte infantil", foto: "img/renan.jpg" },
    { nome: "Igor", faz: "Tesoura e barba", foto: "img/igor.jpg" },
  ],
};
