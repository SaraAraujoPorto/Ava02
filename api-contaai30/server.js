// ==============================================
// CONTAAI 30 - SERVIDOR COM DADOS REAIS DE CURIONÓPOLIS
// ava02_app30/api-contaai30/src/server.js (VERSÃO MELHORADA)
// ==============================================

const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware de logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// ============================================
// CURIOSIDADES REAIS DE CURIONÓPOLIS
// ============================================
const curiosidades = [
  {
    titulo: "Major Curió e o Nome da Cidade",
    conteudo: "Curionópolis foi nomeada em homenagem ao Major Sebastião Rodrigues de Moura, conhecido como Major Curió, que comandou Serra Pelada durante o garimpo na década de 1980."
  },
  {
    titulo: "O Maior Garimpo a Céu Aberto do Mundo",
    conteudo: "Entre 1980 e 1983, Serra Pelada foi o maior garimpo a céu aberto do mundo, chegando a ter mais de 6 mil garimpeiros trabalhando simultaneamente."
  },
  {
    titulo: "Distância e Localização",
    conteudo: "Curionópolis está localizada a 753 km de Belém, capital do Pará, e possui uma área de 2.369 km². Hoje tem cerca de 17.846 habitantes."
  },
  {
    titulo: "Economia Atual da Cidade",
    conteudo: "Atualmente, a economia se baseia na mineração moderna, comércio local e agricultura. Em 2025, foram registradas 256 admissões de trabalhadores formais."
  },
  {
    titulo: "A Transformação de Serra Pelada",
    conteudo: "O que antes era um morro de 150m² hoje é uma cratera de 24 mil m² com 70-80 metros de profundidade, transformada em um lago pelas águas."
  },
  {
    titulo: "Centro de Apoio aos Garimpeiros",
    conteudo: "Curionópolis se consolidou como núcleo de apoio a Serra Pelada, sendo local de residência das famílias dos garimpeiros, já que mulheres eram proibidas no garimpo."
  }
{
    titulo: "A Famosa Rua Tucupi",
    conteudo: "A Rua Tucupi é o coração comercial de Curionópolis! É lá que você encontra desde a farmácia até aquela loja de roupas que todo mundo conhece. Se você não passou pela Tucupi, não conhece a cidade de verdade!"
  },
  {
    titulo: "Mercado Municipal ",
    conteudo: "No mercado municipal você encontra de tudo: frutas fresquinhas, verduras, peixe que chegou hoje do rio, carne boa e o melhor açaí da região!"
  },
  {
    titulo: "IDEB Campeão da Região",
    conteudo: "Curionópolis tem o maior IDEB da região do Carajás e o 3º melhor do Pará inteiro! Isso significa que nossos estudantes são os mais inteligentes da região. Motivo de muito orgulho!"
  },
  {
    titulo: "Complexo da Amazônia - Lazer Total",
    conteudo: "O Complexo da Amazônia é o point da garotada! Tem praça linda, playground para as crianças, quadra de esporte e espaço para eventos. E o melhor: os quiosques do Bonary Pizzaria e 30 Grill BBQ para matar a fome depois do futebol!"
  },
  {
    titulo: "Prefeita Mariana – Para Cuidar da Nossa Gente",
    conteudo: "A prefeita Mariana comanda nossa cidade com mão firme e coração grande. Sempre preocupada em melhorar a vida do pessoal de Curionópolis!"
  },
  {
    titulo: "Presidente Magno Santos",
    conteudo: "O presidente da Câmara Magno Santos representa o povo nas decisões importantes da cidade. É ele que coordena as discussões sobre o que é melhor para Curionópolis!"
  }


];

// ============================================
// PROBLEMAS MATEMÁTICOS CONTEXTUALIZADOS
// ============================================
const problemas = [
  {
    id: 1,
    categoria: 'História e Mineração',
    enunciado: 'Serra Pelada funcionou como o maior garimpo a céu aberto do mundo de 1980 a 1983. Se em 1982 havia 6.000 garimpeiros trabalhando, e cada um pagava 10% do seu faturamento ao "dono" da terra, quanto o proprietário recebia se cada garimpeiro faturava em média R$ 500,00 por mês? (valores atualizados)',
    contexto: 'O "Seu Genésio" foi considerado o primeiro "dono" de Serra Pelada, cobrando 10% de tudo que era extraído pelos garimpeiros.',
    resposta_correta: 300000.00,
    dica: 'Calcule 10% de R$ 500,00 para cada garimpeiro, depois multiplique pelo total de 6.000 garimpeiros.',
    explicacao: 'Cálculo: R$ 500,00 × 10% = R$ 50,00 por garimpeiro. R$ 50,00 × 6.000 garimpeiros = R$ 300.000,00 por mês.',
    curiosidade: 'Na realidade, os valores eram muito maiores! Alguns garimpeiros chegavam a encontrar pepitas de ouro de vários quilos.',
    dificuldade: 2
  },
  {
    id: 2,
    categoria: 'Geografia, Transporte e Demografia',
    enunciado: 'Um caminhoneiro sai de Curionópolis com destino a Belém, percorrendo 753 km. Se ele mantém uma velocidade média de 60 km/h e faz duas paradas de 30 minutos cada para descanso, quanto tempo total levará a viagem?',
    contexto: 'A rodovia que liga Curionópolis a Belém é fundamental para o escoamento da produção local e transporte de pessoas.',
    resposta_correta: 13.55,
    dica: 'Tempo de viagem = 753 km ÷ 60 km/h. Não esqueça de somar as paradas!',
    explicacao: 'Tempo dirigindo: 753 ÷ 60 = 12,55 horas. Paradas: 2 × 30 min = 60 min = 1 hora. Total: 12,55 + 1 = 13,55 horas.',
    curiosidade: 'Essa mesma rodovia foi percorrida por milhares de pessoas durante a "corrida do ouro" nos anos 80.',
    dificuldade: 2
  },
  {
    id: 3,
    categoria: 'Economia, Comércio e Serviço',
    enunciado: 'Em 2025, Curionópolis registrou 256 admissões e 183 desligamentos de trabalhadores formais, resultando em saldo positivo. Se o salário médio na região é de R$ 2.800,00, qual foi o impacto salarial mensal das novas contratações?',
    contexto: 'O mercado de trabalho formal em Curionópolis cresceu principalmente devido aos projetos de mineração moderna.',
    resposta_correta: 204400.00,
    dica: 'Primeiro calcule o saldo de trabalhadores (admissões - desligamentos), depois multiplique pelo salário médio.',
    explicacao: 'Saldo: 256 - 183 = 73 novos trabalhadores. Impacto salarial: 73 × R$ 2.800,00 = R$ 204.400,00 por mês.',
    curiosidade: 'Este crescimento é superior ao ano anterior, quando o saldo foi negativo (-22 trabalhadores).',
    dificuldade: 2
  },
  {
    id: 4,
    categoria: 'Geografia, Transporte e Demografia',
    enunciado: 'Curionópolis possui 17.846 habitantes distribuídos em 2.369 km² de área. Qual é a densidade demográfica da cidade (habitantes por km²)?',
    contexto: 'Com esta área extensa, Curionópolis é uma das cidades com menor densidade demográfica da região.',
    resposta_correta: 7.53,
    dica: 'Densidade demográfica = população total ÷ área territorial.',
    explicacao: 'Densidade = 17.846 habitantes ÷ 2.369 km² = 7,53 habitantes por km².',
    curiosidade: 'Para comparação, Belém tem mais de 1.300 habitantes por km², mostrando como Curionópolis é uma cidade espaçosa.',
    dificuldade: 1
  },
  {
    id: 5,
    categoria: 'Economia, Comércio e Serviços',
    enunciado: 'O mercado central de Curionópolis vende produtos regionais. Dona Maria compra 3 litros de açaí a R$ 15,00/l, 2 kg de cupuaçu a R$ 8,00/kg e 5 kg de farinha de mandioca a R$ 4,50/kg. Se ela paga com R$ 100,00, quanto recebe de troco?',
    contexto: 'O comércio local é uma das principais fontes de emprego em Curionópolis, vendendo produtos típicos da região amazônica.',
    resposta_correta: 22.00,
    dica: 'Calcule o valor total das compras: (3×15) + (2×8) + (5×4,50), depois subtraia de R$ 100,00.',
    explicacao: 'Açaí: 3×R$15 = R$45. Cupuaçu: 2×R$8 = R$16. Farinha: 5×R$4,50 = R$22,50. Total: R$83,50. Troco: R$100 - R$83,50 = R$16,50.',
    curiosidade: 'Estes produtos regionais são base da alimentação local e também comercializados para outras cidades.',
    dificuldade: 1
  },
  {
    id: 6,
    categoria: 'História e Mineração',
    enunciado: 'Durante o auge de Serra Pelada (1980-1983), estima-se que foram extraídas 45 toneladas de ouro. Se 1 kg de ouro vale aproximadamente R$ 350.000,00 (valor atual), qual foi o valor aproximado total extraído?',
    contexto: 'Serra Pelada rendeu uma fortuna incalculável, mudando a vida de milhares de pessoas e atraindo atenção mundial.',
    resposta_correta: 15750000000.00,
    dica: 'Converta toneladas para quilos (1 tonelada = 1000 kg) e multiplique pelo valor por quilo.',
    explicacao: '45 toneladas = 45.000 kg. Valor total: 45.000 × R$ 350.000 = R$ 15.750.000.000 (15,75 bilhões).',
    curiosidade: 'Este valor astronômico ajuda a entender por que Serra Pelada atraiu pessoas do Brasil inteiro!',
    dificuldade: 3
  },
  {
    id: 7,
    categoria: 'História e Mineração',
    enunciado: 'Uma empresa de mineração em Curionópolis extrai 1.200 toneladas de minério por dia. Se cada caminhão transporta 30 toneladas, quantos caminhões são necessários diariamente para transportar toda a produção?',
    contexto: 'Atualmente, Curionópolis abriga projetos de mineração moderna que geram muitos empregos na região.',
    resposta_correta: 40.00,
    dica: 'Divida a produção total pela capacidade de cada caminhão.',
    explicacao: 'Número de caminhões = 1.200 toneladas ÷ 30 toneladas por caminhão = 40 caminhões.',
    curiosidade: 'A mineração moderna é muito diferente do garimpo dos anos 80, usando tecnologia avançada e seguindo rigorosas normas ambientais.',
    dificuldade: 1
  },
  {
    id: 8,
    categoria: 'Geografia, Transporte e Demografia ',
    enunciado: 'Um ônibus faz a linha Curionópolis-Marabá 3 vezes por dia, transportando em média 35 passageiros por viagem. Se a passagem custa R$ 18,00, quanto a empresa de ônibus fatura por dia nesta linha?',
    contexto: 'Marabá é uma cidade vizinha importante, servindo como centro comercial e de serviços para os moradores de Curionópolis.',
    resposta_correta: 1890.00,
    dica: 'Calcule: número de viagens × passageiros por viagem × preço da passagem.',
    explicacao: 'Faturamento = 3 viagens × 35 passageiros × R$ 18,00 = R$ 1.890,00 por dia.',
    curiosidade: 'Marabá é uma das principais cidades da região, com aeroporto e universidades, sendo um destino frequente dos curionopolenses.',
    dificuldade: 2
  },
  {
    id: 9,
    categoria: 'Geografia, Transporte e Demografia',
    enunciado: 'Um agricultor de Curionópolis planta mandioca em 12 hectares de terra. Se cada hectare produz 15 toneladas de mandioca, e ele vende a produção por R$ 800,00 a tonelada, qual será sua receita bruta?',
    contexto: 'A agricultura é uma importante atividade econômica em Curionópolis, especialmente o cultivo de mandioca.',
    resposta_correta: 144000.00,
    dica: 'Calcule a produção total (hectares × produção por hectare) e multiplique pelo preço por tonelada.',
    explicacao: 'Produção total: 12 hectares × 15 toneladas = 180 toneladas. Receita: 180 × R$ 800 = R$ 144.000,00.',
    curiosidade: 'A mandioca é fundamental na alimentação regional e também é transformada em farinha, um produto muito valorizado.',
    dificuldade: 2
  },
  {
    id: 10,
    categoria: 'Geografia, Transporte e Demografia',
    enunciado: 'Se Curionópolis tem 17.846 habitantes e a taxa de crescimento populacional é de 1,5% ao ano, qual será a população estimada da cidade em 5 anos?',
    contexto: 'O crescimento populacional de Curionópolis está relacionado às oportunidades de trabalho na mineração e agricultura.',
    resposta_correta: 19231.00,
    dica: 'Use a fórmula de juros compostos: População final = População inicial × (1 + taxa)^tempo.',
    explicacao: 'População em 5 anos = 17.846 × (1,015)^5 = 17.846 × 1,0776 = 19.231 habitantes.',
    curiosidade: 'O crescimento populacional está diretamente ligado ao desenvolvimento econômico dos projetos de mineração.',
    dificuldade: 3
  }
  {
    id: 11,
    categoria: 'Econnomia, Comércio e Serviço',
    enunciado: 'Na famosa Rua Tucupi, Dona Rose tem uma loja de roupas. Ela vendeu 15 camisetas por R$ 35,00 cada, 8 bermudas por R$ 45,00 cada e 12 bonés por R$ 25,00 cada. Se ela gastou R$ 800,00 para comprar essas mercadorias, qual foi o lucro dela no dia?',
    contexto: 'A Rua Tucupi é a rua comercial de Curionópolis! Todo mundo conhece e já comprou alguma coisa lá.',
    resposta_correta: 485.00,
    dica: 'Primeiro calcule o total de vendas, depois subtraia o que ela gastou para comprar.',
    explicacao: 'Vendas: (15×R$35) + (8×R$45) + (12×R$25) = R$525 + R$360 + R$300 = R$1.285. Lucro: R$1.285 - R$800 = R$485,00.',
    curiosidade: 'A Rua Tucupi concentra a maior parte do comércio da cidade!',
    dificuldade: 2
  },
  {
    id: 12,
    categoria: 'Economia, Comércio e Serviços',
    enunciado: 'No mercado municipal, seu João vende o melhor açaí da cidade! Hoje ele vendeu 45 litros de açaí grosso por R$ 14,00 o litro e 30 litros de açaí médio por R$ 9,00 o litro. Mas ele teve que dar 10% de desconto para a turma da escola que foi toda junta. Quanto ele faturou?',
    contexto: 'Todo sábado de manhã o mercado municipal vira um point! É lá que a galera se encontra para comprar as coisas da semana.',
    resposta_correta: 850.50,
    dica: 'Calcule o valor total e depois aplique o desconto de 10%.',
    explicacao: 'Valor total: (45×R$14) + (30×R$9) = R$630 + R$270 = R$900. Com desconto: R$900 - (10% de R$900) = R$900 - R$90 = R$810,00.',
    curiosidade: 'O açaí do seu João é tão bom que tem gente que vem de outras cidades só para comprar!',
    dificuldade: 2
  },
  {
    id: 13,
    categoria: 'Geografia, Transporte e Demografia',
    enunciado: 'No Complexo da Amazônia rolou um campeonato de futebol com 16 times. Na primeira fase, cada time joga contra todos os outros uma vez. Quantos jogos acontecem na primeira fase? (Dica: é a fórmula de combinação!)',
    contexto: 'O Complexo da Amazônia é o point da garotada! Quadra nova, playground massa e ainda tem os quiosques para matar a fome.',
    resposta_correta: 120.00,
    dica: 'Use a fórmula: número de jogos = n × (n-1) ÷ 2, onde n é o número de times.',
    explicacao: 'Número de jogos = 16 × 15 ÷ 2 = 240 ÷ 2 = 120 jogos.',
    curiosidade: 'A quadra do Complexo da Amazônia promove os melhores campeonatos de futebol da região!',
    dificuldade: 2
  },
  {
    id: 14,
    categoria: 'Economia, Comércio e Serviços',
    enunciado: 'Fim de semana no Complexo da Amazônia é festa! O Bonary Pizzaria vendeu 25 pizzas a R$ 32,00 cada e o 30 Grill BBQ vendeu 40 espetinhos a R$ 8,00 cada. Se eles dividem igualmente a energia elétrica dos quiosques que custa R$ 600,00, quanto cada um lucrou?',
    contexto: 'Depois do futebol na quadra, a galera sempre para nos quiosques. Pizza do Bonary ou espetinho do 30 Grill? Difícil escolha!',
    resposta_correta: 720.00,
    dica: 'Calcule a venda de cada um, subtraia R$ 300 (metade do aluguel) de cada.',
    explicacao: 'Bonary: 25×R$32 = R$800. 30 Grill: 40×R$8 = R$320. Lucro Bonary: R$800-R$300 = R$500. Lucro 30 Grill: R$320-R$300 = R$20. Total: R$520.',
    curiosidade: 'A pizza do Bonary é tão boa que já teve gente que pediu delivery em Parauapebas!',
    dificuldade: 2
  },
  {
    id: 15,
    categoria: 'Educação, Esportes e Administração Publica',
    enunciado: 'Nossa cidade tem o 3º melhor IDEB do Pará! Se o IDEB médio do estado é 5.2 e Curionópolis tem 7.8, quantos por cento nossa cidade está acima da média estadual?',
    contexto: 'Curionópolis é referência em educação! Nossos estudantes são os mais inteligentes da região do Carajás.',
    resposta_correta: 50.00,
    dica: 'Calcule a diferença (7.8 - 5.2) e divida pela média estadual, depois multiplique por 100.',
    explicacao: 'Diferença: 7.8 - 5.2 = 2.6. Percentual: (2.6 ÷ 5.2) × 100 = 50%.',
    curiosidade: 'Com esse IDEB, nossos estudantes podem competir de igual para igual com qualquer lugar do Brasil!',
    dificuldade: 2
  },
  {
    id: 16,
    categoria: 'Educação, Esportes e Administração Publica',
    enunciado: 'A prefeita Mariana conseguiu uma verba de R$ 2.400.000,00 para melhorias na cidade. Ela vai usar 35% para educação, 25% para saúde, 20% para infraestrutura e o resto para esporte e lazer. Quanto vai para cada área?',
    contexto: 'A prefeita Mariana sempre pensa em melhorar a vida do povo. Toda verba que consegue é bem aplicada!',
    resposta_correta: 480000.00,
    dica: 'Calcule cada porcentagem do valor total. O resto é: 100% - 35% - 25% - 20% = 20%.',
    explicacao: 'Educação: 35% de R$2.400.000 = R$840.000. Saúde: 25% = R$600.000. Infraestrutura: 20% = R$480.000. Esporte: 20% = R$480.000.',
    curiosidade: 'A prefeita Mariana sempre diz: "Dinheiro público bem gasto é investimento no futuro!"',
    dificuldade: 2
  },
  {
    id: 17,
    categoria: 'Educação, Esportes e Administração Publica',
    enunciado: 'O presidente Magno Santos organizou uma sessão especial na Câmara. Dos 9 vereadores, compareceram 7. Para aprovar um projeto, precisa de 60% dos vereadores presentes. Quantos votos são necessários para aprovar?',
    contexto: 'Na Câmara Municipal, o presidente Magno Santos coordena as decisões importantes para o futuro da nossa cidade.',
    resposta_correta: 5.00,
    dica: 'Calcule 60% dos vereadores que compareceram (7) e arredonde para cima.',
    explicacao: '60% de 7 = 4.2 vereadores. Como não existe 0.2 de vereador, arredonda para cima: 5 votos.',
    curiosidade: 'As sessões da Câmara são abertas ao público. Todo mundo pode ir assistir e saber o que está sendo decidido!',
    dificuldade: 1
  },
  {
    id: 18,
    categoria: 'Economia, Comércio e Serviços',
    enunciado: 'Na festa junina de Curionópolis, foram vendidos 180 docinhos por R$ 2,50 cada, 120 salgados por R$ 4,00 cada e 200 refrigerantes por R$ 3,00 cada. Se os custos foram de R$ 800,00, qual foi o lucro da festa?',
    contexto: 'A festa junina da cidade é uma tradição! Todo mundo participa, desde as crianças até os avós. É diversão garantida!',
    resposta_correta: 530.00,
    dica: 'Some todas as vendas e subtraia os custos.',
    explicacao: 'Vendas: (180×R$2,50) + (120×R$4,00) + (200×R$3,00) = R$450 + R$480 + R$600 = R$1.530. Lucro: R$1.530 - R$800 = R$730,00.',
    curiosidade: 'Na festa junina sempre tem quadrilha dos alunos da escola. É a apresentação mais esperada do ano!',
    dificuldade: 2
  },
  {
    id: 19, categoria: 'Economia, Comércio e Serviços',
    enunciado: 'No 30 Grill BBQ, a disputa é acirrada! Em uma noite, foram vendidas 15 panelinhas de carne de sol por R$ 75,00 cada. O faturamento das panelinhas de camarão, a R$ 80,00 cada, foi exatamente o dobro! Quanto a mais o quiosque faturou com as panelinhas de camarão em comparação com as de carne de sol?', 
    contexto: 'A galera se divide: de um lado, os fãs da tradicional carne de sol; do outro, a turma que não resiste a um bom camarão. Façam suas apostas!',
    resposta_correta: 1125.00, 
    dica: 'Calcule o total da carne de sol, dobre esse valor para achar o total do camarão e depois veja a diferença entre os dois.', 
    explicacao: 'Faturamento Carne de Sol: 15 × R$75,00 = R$1.125,00. Faturamento Camarão: R$1.125,00 × 2 = R$2.250,00. A diferença foi de: R$2.250,00 - R$1.125,00 = R$1.125,00.', 
    curiosidade: 'A rivalidade é tão grande que alguns clientes pedem "meia a meia", misturando os dois sabores só para não arrumar briga com os amigos!', dificuldade: 3
  },
  {
    id: 20,
    categoria: 'Educação, Esportes e Administração Pública',
    enunciado: 'No campeonato interescolar de Curionópolis, participam 6 escolas. Na fase classificatória, cada escola joga contra todas as outras uma vez. Quantos jogos teremos na fase classificatória?',
    contexto: 'O campeonato interescolar é o evento esportivo mais esperado do ano! A rivalidade é grande, mas sempre com muito respeito.',
    resposta_correta: 15.00,
    dica: 'Use a fórmula de combinação: n × (n-1) ÷ 2.',
    explicacao: 'Número de jogos = 6 × 5 ÷ 2 = 30 ÷ 2 = 15 jogos.',
    curiosidade: 'O campeonato interescolar sempre termina com uma grande festa, onde todos os alunos se confraternizam!',
    dificuldade: 1
  },
  {
    id: 21,
    categoria: 'Economia, Comércio e Serviços',
    enunciado: 'Na feira livre de sábado, dona Maria vendeu 25 kg de macaxeira a R$ 3,50/kg, 40 espigas de milho a R$ 1,50 cada, e 30 kg de abóbora a R$ 2,80/kg. Se ela gastou R$ 120,00 para comprar essas mercadorias, qual foi seu lucro?',
    contexto: 'A feira livre de sábado é tradição! É onde os produtores rurais vendem direto para a população, sempre com produtos fresquinhos.',
    resposta_correta: 71.50,
    dica: 'Calcule o total de vendas e subtraia os custos.',
    explicacao: 'Vendas: (25×R$3,50) + (40×R$1,50) + (30×R$2,80) = R$87,50 + R$60 + R$84 = R$231,50. Lucro: R$231,50 - R$120 = R$111,50.',
    curiosidade: 'Na feira de sábado sempre tem aquela "pechincha" no final do dia. É tradição!',
    dificuldade: 2
  },
  {
    id: 22,
    categoria: 'Economia, Comércio e Serviços',
    enunciado: 'Curionópolis tem 4.500 residências. Se 78% das casas têm internet e cada uma paga em média R$ 89,00 por mês, quanto as empresas de internet faturam mensalmente na cidade?',
    contexto: 'A internet chegou com tudo em Curionópolis! Agora todo mundo pode ficar conectado com o mundo e usar o ContaAí 30!',
    resposta_correta: 312570.00,
    dica: 'Calcule quantas casas têm internet (78% de 4.500) e multiplique pelo valor mensal.',
    explicacao: 'Casas com internet: 78% de 4.500 = 3.510 casas. Faturamento: 3.510 × R$89 = R$312.390,00.',
    curiosidade: 'Com a internet rápida, os estudantes de Curionópolis podem competir em qualquer concurso online do Brasil!',
    dificuldade: 2
  }

];

// Armazenar respostas dos usuários em memória
let respostas = [];
let contador_respostas = 1;

// Variáveis adicionais para estatísticas completas
let sequenciaAtual = 0;
let melhorSequencia = 0;
let dicasUsadas = 0;
let temposRespostas = [];

// ============================================
// ROTAS DA API
// ============================================

// Health Check
app.get('/api/health', (req, res) => {
  console.log('🏥 Health check acessado');
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    message: 'ContaAí 30 API está funcionando! 🎯',
    versao: '2.0 - Dados Reais de Curionópolis',
    total_problemas: problemas.length,
    total_curiosidades: curiosidades.length
  });
});

// Buscar todas as categorias
app.get('/api/categorias', (req, res) => {
  try {
    console.log('📚 Buscando categorias...');
    const categoriaMap = {};
    
    problemas.forEach(problema => {
      if (!categoriaMap[problema.categoria]) {
        categoriaMap[problema.categoria] = {
          id: problema.categoria.replace(/\s+/g, '_').toLowerCase(),
          nome: problema.categoria,
          total_problemas: 0,
          descricao: getDescricaoCategoria(problema.categoria)
        };
      }
      categoriaMap[problema.categoria].total_problemas++;
    });

    const categorias = Object.values(categoriaMap);
    console.log(`📊 ${categorias.length} categorias encontradas`);
    res.json(categorias);
  } catch (error) {
    console.error('❌ Erro ao buscar categorias:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Buscar problema aleatório por categoria
app.get('/api/problemas/aleatorio/:categoria', (req, res) => {
  try {
    const categoria = decodeURIComponent(req.params.categoria);
    console.log(`🎲 Buscando problema aleatório para categoria: ${categoria}`);
    
    const problemasDaCategoria = problemas.filter(p => p.categoria === categoria);
    
    if (problemasDaCategoria.length === 0) {
      console.log(`❌ Nenhum problema encontrado para categoria: ${categoria}`);
      return res.status(404).json({ 
        error: 'Nenhum problema encontrado para esta categoria' 
      });
    }

    const problemaAleatorio = problemasDaCategoria[Math.floor(Math.random() * problemasDaCategoria.length)];
    console.log(`✅ Problema ${problemaAleatorio.id} selecionado para ${categoria}`);
    res.json(problemaAleatorio);
  } catch (error) {
    console.error('❌ Erro ao buscar problema:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Salvar resposta do usuário
app.post('/api/respostas', (req, res) => {
  try {
    const { problema_id, resposta_usuario, correto, pontuacao, tempo_resposta, usou_dica } = req.body;
    console.log(`💾 Salvando resposta para problema ${problema_id}...`);
    console.log(`📊 Dados recebidos:`, { problema_id, resposta_usuario, correto, pontuacao, tempo_resposta, usou_dica });

    // Calcular pontuação baseada na dificuldade do problema
    const problema = problemas.find(p => p.id === problema_id);
    let pontuacaoCalculada = 0;
    
    if (correto) {
      if (pontuacao && pontuacao > 0) {
        pontuacaoCalculada = pontuacao;
      } else if (problema) {
        // Pontuação baseada na dificuldade: fácil=10, médio=20, difícil=30
        pontuacaoCalculada = problema.dificuldade === 1 ? 10 : problema.dificuldade === 2 ? 20 : 30;
      } else {
        pontuacaoCalculada = 15; // padrão
      }
    }

    const novaResposta = {
      id: contador_respostas++,
      problema_id,
      resposta_usuario,
      correto,
      pontuacao: pontuacaoCalculada,
      tempo_resposta: tempo_resposta || 30,
      usou_dica: usou_dica || false,
      created_at: new Date().toISOString()
    };

    console.log(`🎯 Pontuação calculada: ${pontuacaoCalculada} para problema dificuldade ${problema?.dificuldade || 'N/A'}`);
    respostas.push(novaResposta);

    // Atualizar estatísticas
    if (correto) {
      sequenciaAtual++;
      if (sequenciaAtual > melhorSequencia) {
        melhorSequencia = sequenciaAtual;
      }
    } else {
      sequenciaAtual = 0;
    }

    if (usou_dica) {
      dicasUsadas++;
    }

    if (tempo_resposta) {
      temposRespostas.push(tempo_resposta);
    }

    console.log(`✅ Resposta ${novaResposta.id} salva com sucesso`);
    res.status(201).json({
      message: 'Resposta salva com sucesso! 🎉',
      id: novaResposta.id
    });
  } catch (error) {
    console.error('❌ Erro ao salvar resposta:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Buscar estatísticas do usuário - ROTA CORRIGIDA
app.get('/api/estatisticas', (req, res) => {
  try {
    console.log('📈 Calculando estatísticas completas...');
    
    const totalProblemas = problemas.length;
    const problemasResolvidos = respostas.length;
    const problemasCorretos = respostas.filter(r => r.correto).length;
    const pontuacaoTotal = respostas.reduce((total, r) => total + (r.pontuacao || 0), 0);

    // Calcular categoria favorita
    const categorias = {};
    respostas.forEach(resposta => {
      const problema = problemas.find(p => p.id === resposta.problema_id);
      if (problema) {
        categorias[problema.categoria] = (categorias[problema.categoria] || 0) + 1;
      }
    });

    const categoriaFavorita = Object.keys(categorias).length > 0
      ? Object.keys(categorias).reduce((a, b) => categorias[a] > categorias[b] ? a : b)
      : 'História e Mineração';

    // Calcular tempo médio
    const tempoMedio = temposRespostas.length > 0
      ? Math.round(temposRespostas.reduce((a, b) => a + b, 0) / temposRespostas.length)
      : 0;

    const estatisticas = {
      // Campos básicos
      totalProblemas,
      problemasResolvidos,
      problemasCorretos,
      pontuacaoTotal,
      // Campos adicionais que o ProfileScreen espera
      categoriaFavorita,
      sequenciaAtual,
      melhorSequencia,
      tempoMedio,
      dicasUsadas,
      // Campos alternativos para compatibilidade
      pontos: pontuacaoTotal,
      acertos: problemasCorretos,
      resolvidos: problemasResolvidos,
      disponveis: totalProblemas,
      categoria: categoriaFavorita,
      streak: sequenciaAtual,
      bestStreak: melhorSequencia,
      avgTime: tempoMedio,
      hints: dicasUsadas,
      score: pontuacaoTotal,
      correct: problemasCorretos,
      total: problemasResolvidos,
      available: totalProblemas
    };

    console.log('📊 Estatísticas calculadas:', {
      pontuacaoTotal: estatisticas.pontuacaoTotal,
      problemasCorretos: estatisticas.problemasCorretos,
      problemasResolvidos: estatisticas.problemasResolvidos,
      sequenciaAtual: estatisticas.sequenciaAtual,
      categoriaFavorita: estatisticas.categoriaFavorita
    });

    res.json(estatisticas);
  } catch (error) {
    console.error('❌ Erro ao buscar estatísticas:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Buscar histórico de respostas
app.get('/api/historico', (req, res) => {
  try {
    console.log('📜 Buscando histórico de respostas...');
    
    const historicoRecente = respostas
      .slice(-10)
      .reverse()
      .map(resposta => ({
        ...resposta,
        problema_titulo: problemas.find(p => p.id === resposta.problema_id)?.enunciado?.substring(0, 50) + '...' || 'Problema não encontrado',
        categoria: problemas.find(p => p.id === resposta.problema_id)?.categoria || 'Desconhecida'
      }));

    console.log(`📊 ${historicoRecente.length} registros no histórico`);
    res.json(historicoRecente);
  } catch (error) {
    console.error('❌ Erro ao buscar histórico:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Buscar curiosidades
app.get('/api/curiosidades', (req, res) => {
  try {
    console.log('🤔 Buscando curiosidades...');
    console.log(`📊 ${curiosidades.length} curiosidades encontradas`);
    res.json(curiosidades);
  } catch (error) {
    console.error('❌ Erro ao buscar curiosidades:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Nova rota para resetar estatísticas (para testes)
app.post('/api/reset-estatisticas', (req, res) => {
  try {
    console.log('🔄 Resetando estatísticas...');
    
    respostas = [];
    contador_respostas = 1;
    sequenciaAtual = 0;
    melhorSequencia = 0;
    dicasUsadas = 0;
    temposRespostas = [];
    
    console.log('✅ Estatísticas resetadas com sucesso');
    res.json({ message: 'Estatísticas resetadas com sucesso! 🎯' });
  } catch (error) {
    console.error('❌ Erro ao resetar estatísticas:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Nova rota para adicionar dados de teste
app.post('/api/dados-teste', (req, res) => {
  try {
    console.log('🧪 Adicionando dados de teste...');
    
    // Adicionar algumas respostas de exemplo com base nos novos problemas
    const respostasExemplo = [
      { problema_id: 1, resposta_usuario: '300000', correto: true, pontuacao: 20, tempo_resposta: 35, usou_dica: false },
      { problema_id: 4, resposta_usuario: '7.53', correto: true, pontuacao: 10, tempo_resposta: 20, usou_dica: false },
      { problema_id: 5, resposta_usuario: '22', correto: true, pontuacao: 10, tempo_resposta: 25, usou_dica: false },
      { problema_id: 7, resposta_usuario: '40', correto: true, pontuacao: 10, tempo_resposta: 15, usou_dica: false },
      { problema_id: 2, resposta_usuario: '12', correto: false, pontuacao: 0, tempo_resposta: 60, usou_dica: true },
      { problema_id: 8, resposta_usuario: '1890', correto: true, pontuacao: 20, tempo_resposta: 30, usou_dica: false },
    ];

    respostasExemplo.forEach(resposta => {
      const novaResposta = {
        id: contador_respostas++,
        ...resposta,
        created_at: new Date().toISOString()
      };
      
      respostas.push(novaResposta);
      
      if (resposta.correto) {
        sequenciaAtual++;
        if (sequenciaAtual > melhorSequencia) {
          melhorSequencia = sequenciaAtual;
        }
      } else {
        sequenciaAtual = 0;
      }
      
      if (resposta.usou_dica) {
        dicasUsadas++;
      }
      
      temposRespostas.push(resposta.tempo_resposta);
    });

    // Resetar sequência atual para valor mais realista
    sequenciaAtual = 3;

    console.log('✅ Dados de teste adicionados com sucesso');
    res.json({
      message: 'Dados de teste adicionados com sucesso! 🎉',
      respostas_adicionadas: respostasExemplo.length,
      estatisticas: {
        problemasResolvidos: respostas.length,
        problemasCorretos: respostas.filter(r => r.correto).length,
        pontuacaoTotal: respostas.reduce((total, r) => total + (r.pontuacao || 0), 0),
        sequenciaAtual,
        melhorSequencia,
        dicasUsadas
      }
    });
  } catch (error) {
    console.error('❌ Erro ao adicionar dados de teste:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Função auxiliar para descrições das categorias
function getDescricaoCategoria(nome) {
  const descricoes = {
    'História e Mineração': 'Problemas sobre a rica história de Curionópolis e Serra Pelada',
    'Geografia,Transporte e Demografia': 'Cálculos baseados na localização e distâncias reais da cidade',
    'Economia, Comércio e Serviços': 'Matemática aplicada à economia moderna de Curionópolis',
    'Geografia, Transporte e Demografia': 'Problemas sobre população e densidade demográfica',
    'Comércio Local': 'Situações do dia a dia no comércio da cidade',
    'Mineração Atual': 'Matemática da mineração moderna e sustentável',
    'Transporte Regional': 'Cálculos sobre o transporte entre as cidades da região',
    'Agricultura Regional': 'Problemas sobre a produção agrícola local'
    'Comércio da Rua Tucupi': 'A rua mais famosa da cidade! Centro comercial onde todo mundo faz compras',
    'Mercado Municipal': 'O point de sábado! Frutas, verduras, peixe fresquinho e o melhor açaí',
    'Complexo da Amazônia': 'Lazer completo! Praça, playground, quadra e os famosos quiosques',
    'Bonary Pizzaria & 30 Grill': 'Os quiosques mais famosos! Pizza boa e espetinho de   qualidade',
    'Educação Top do Pará': 'Orgulho da cidade! 3º melhor IDEB do estado inteiro',
    'Gestão da Prefeita Mariana': 'Administração eficiente! Cada real bem investido na cidade',
    'Câmara do Magno Santos': 'Representação do povo! Decisões importantes para o futuro',
    'Festa Junina da Cidade': 'Tradição e diversão! A festa que todo mundo participa',
    'Transporte Escolar': 'Garantia de educação! Levando conhecimento a todos os cantos',
    'Campeonato Interescolar': 'Esporte e união! Rivalidade saudável entre as escolas',
    'Feira Livre do Sábado': 'Produtos fresquinhos! Direto do produtor para sua mesa',
    'Internet da Cidade': 'Curionópolis conectada! Tecnologia chegando a todas as casas'
  };
  return descricoes[nome] || 'Problemas matemáticos contextualizados com Curionópolis';
}

// Middleware de tratamento de erros
app.use((err, req, res, next) => {
  console.error('💥 Erro não tratado:', err);
  res.status(500).json({
    error: 'Erro interno do servidor',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Algo deu errado!'
  });
});

// Middleware para rotas não encontradas
app.use('*', (req, res) => {
  console.log(`❌ Rota não encontrada: ${req.method} ${req.originalUrl}`);
  res.status(404).json({
    error: 'Rota não encontrada',
    path: req.originalUrl,
    metodo: req.method,
    rotas_disponiveis: [
      'GET /api/health',
      'GET /api/categorias',
      'GET /api/problemas/aleatorio/:categoria',
      'POST /api/respostas',
      'GET /api/estatisticas',
      'GET /api/historico',
      'GET /api/curiosidades',
      'POST /api/reset-estatisticas',
      'POST /api/dados-teste'
    ]
  });
});

// Inicializar servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log(`
🧮 =============================================
   CONTAÍ 30 API v2.0 - DADOS REAIS!
   
   📍 Servidor rodando em: http://localhost:${PORT}
   🌐 Acessível em rede: http://192.168.1.118:${PORT}
   ❤️  Health check: http://192.168.1.118:${PORT}/api/health
   
   📊 CONTEÚDO ATUALIZADO:
   • ${problemas.length} problemas baseados em dados reais
   • ${curiosidades.length} curiosidades históricas
   • ${Object.keys(problemas.reduce((acc, p) => { acc[p.categoria] = true; return acc; }, {})).length} categorias contextualizadas
   
   🎯 ROTAS DISPONÍVEIS:
   • GET  /api/health - Status da API
   • GET  /api/categorias - Categorias de problemas  
   • GET  /api/problemas/aleatorio/:categoria - Problema aleatório
   • POST /api/respostas - Salvar resposta do usuário
   • GET  /api/estatisticas - Estatísticas do usuário
   • GET  /api/historico - Histórico de respostas
   • GET  /api/curiosidades - Curiosidades de Curionópolis
   • POST /api/reset-estatisticas - Reset para testes
   • POST /api/dados-teste - Adicionar dados de exemplo
   
   💡 DICA: Use POST /api/dados-teste para testar!
=============================================
  `);
});

// Tratamento de sinais do sistema
process.on('SIGTERM', () => {
  console.log('💡 Recebido SIGTERM, fechando servidor...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('💡 Recebido SIGINT, fechando servidor...');
  process.exit(0);
});
