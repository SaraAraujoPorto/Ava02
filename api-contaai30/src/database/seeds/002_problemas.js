// ==============================================
// CONTAAI 30 - DADOS INICIAIS DE PROBLEMAS MATEMÁTICOS
// ava02/api-contaai30/src/database/seeds/002_problemas.js
// ==============================================

exports.seed = function(knex) {
  return knex('problemas').del()
    .then(() => {
      return knex('problemas').insert([
        // Categoria: Feira e Comércio
        {
          categoria: 'feira',
          titulo: 'Compras no Mercado Municipal',
          enunciado: 'Maria foi ao Mercado Municipal e comprou 2kg de macaxeira por R$ 3,00/kg, 3 cupuaçus por R$ 2,50 cada e 1kg de farinha por R$ 8,00. Se ela pagou com R$ 50,00, quanto recebeu de troco?',
          alternativas: JSON.stringify(['R$ 23,50', 'R$ 26,50', 'R$ 28,50', 'R$ 32,50']),
          correta: 2,
          explicacao: 'Primeiro, vamos calcular os gastos: Macaxeira: 2kg × R$ 3,00 = R$ 6,00; Cupuaçu: 3 × R$ 2,50 = R$ 7,50; Farinha: R$ 8,00. Total gasto: R$ 6,00 + R$ 7,50 + R$ 8,00 = R$ 21,50. Troco: R$ 50,00 - R$ 21,50 = R$ 28,50.',
          dica: 'Some todos os gastos primeiro: macaxeira + cupuaçu + farinha, depois subtraia do valor pago.',
          dificuldade: 1
        },
        {
          categoria: 'feira',
          titulo: 'Negócio na Rua Tucupi',
          enunciado: 'João vendeu 15 açaís por R$ 8,00 cada na Rua Tucupi. Se ele teve R$ 45,00 de gastos com ingredientes, qual foi seu lucro?',
          alternativas: JSON.stringify(['R$ 75,00', 'R$ 95,00', 'R$ 120,00', 'R$ 165,00']),
          correta: 0,
          explicacao: 'Receita total: 15 × R$ 8,00 = R$ 120,00. Lucro = Receita - Gastos = R$ 120,00 - R$ 45,00 = R$ 75,00.',
          dica: 'Lucro = Receita total - Gastos totais',
          dificuldade: 1
        },

        // Categoria: Transporte
        {
          categoria: 'transporte',
          titulo: 'Viagem para Belém',
          enunciado: 'Um ônibus sai de Curionópolis às 6h e chega em Belém às 12h, percorrendo 360km. Qual foi a velocidade média da viagem?',
          alternativas: JSON.stringify(['50 km/h', '60 km/h', '70 km/h', '80 km/h']),
          correta: 1,
          explicacao: 'Tempo de viagem: 12h - 6h = 6 horas. Velocidade média = Distância ÷ Tempo = 360km ÷ 6h = 60 km/h.',
          dica: 'Velocidade média = Distância total ÷ Tempo total',
          dificuldade: 2
        },
        {
          categoria: 'transporte',
          titulo: 'Combustível para Marabá',
          enunciado: 'Para ir de Curionópolis a Marabá (180km) e voltar, um carro que faz 12km por litro precisará de quantos litros? Se a gasolina custa R$ 5,50/litro, quanto gastará?',
          alternativas: JSON.stringify(['25L e R$ 137,50', '30L e R$ 165,00', '35L e R$ 192,50', '40L e R$ 220,00']),
          correta: 1,
          explicacao: 'Distância total (ida e volta): 180km × 2 = 360km. Litros necessários: 360km ÷ 12km/L = 30L. Custo total: 30L × R$ 5,50 = R$ 165,00.',
          dica: 'Não esqueça da viagem de ida E volta. Calcule primeiro os litros necessários.',
          dificuldade: 2
        },

        // Categoria: Festa e Eventos
        {
          categoria: 'festa',
          titulo: 'Festa Junina no Complexo da Amazonas',
          enunciado: 'Para a festa junina, foram vendidos 120 ingressos a R$ 15,00 cada. Se os custos foram R$ 800,00, qual foi o lucro do evento?',
          alternativas: JSON.stringify(['R$ 1.000,00', 'R$ 1.200,00', 'R$ 1.400,00', 'R$ 1.800,00']),
          correta: 0,
          explicacao: 'Receita: 120 × R$ 15,00 = R$ 1.800,00. Lucro = Receita - Custos = R$ 1.800,00 - R$ 800,00 = R$ 1.000,00.',
          dica: 'Receita = número de ingressos × preço unitário',
          dificuldade: 1
        },
        {
          categoria: 'festa',
          titulo: 'Decoração da Praça',
          enunciado: 'O Complexo da Amazonas tem formato retangular de 40m por 60m. Quantos metros de pisca-pisca são necessários para contornar toda a praça?',
          alternativas: JSON.stringify(['100m', '150m', '200m', '240m']),
          correta: 2,
          explicacao: 'Perímetro do retângulo = 2 × (comprimento + largura) = 2 × (60m + 40m) = 2 × 100m = 200m.',
          dica: 'Perímetro do retângulo = 2 × (comprimento + largura)',
          dificuldade: 2
        },

        // Categoria: Casa e Família
        {
          categoria: 'casa',
          titulo: 'Conta de Energia',
          enunciado: 'A família Silva consumiu 180 kWh de energia. Se até 100 kWh custa R$ 0,50 por kWh e acima disso R$ 0,75 por kWh, qual o valor da conta?',
          alternativas: JSON.stringify(['R$ 90,00', 'R$ 110,00', 'R$ 135,00', 'R$ 160,00']),
          correta: 1,
          explicacao: 'Primeiros 100 kWh: 100 × R$ 0,50 = R$ 50,00. Restantes 80 kWh: 80 × R$ 0,75 = R$ 60,00. Total: R$ 50,00 + R$ 60,00 = R$ 110,00.',
          dica: 'Calcule separadamente: os primeiros 100 kWh e os kWh excedentes.',
          dificuldade: 2
        },
        {
          categoria: 'casa',
          titulo: 'Receita de Tacacá',
          enunciado: 'Dona Ana fez tacacá para 8 pessoas usando 2kg de camarão. Para fazer para 12 pessoas, quantos kg de camarão precisará?',
          alternativas: JSON.stringify(['2,5kg', '3kg', '3,5kg', '4kg']),
          correta: 1,
          explicacao: 'Regra de três simples: 8 pessoas → 2kg; 12 pessoas → x kg. x = (12 × 2) ÷ 8 = 24 ÷ 8 = 3kg.',
          dica: 'Use regra de três simples: se 2kg serve 8 pessoas, quantos kg servem 12 pessoas?',
          dificuldade: 2
        }
      ]);
    });
};