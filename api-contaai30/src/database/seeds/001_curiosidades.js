// ==============================================
// CONTAAI 30 - DADOS INICIAIS DE CURIOSIDADES
// ava02/api-contaai30/src/database/seeds/001_curiosidades.js
// ==============================================

exports.seed = function(knex) {
  return knex('curiosidades').del()
    .then(() => {
      return knex('curiosidades').insert([
        {
          categoria: 'Educação e Cultura',
          titulo: 'Avanços Educacionais',
          conteudo: 'A educação em Curionópolis tem se destacado pela melhoria dos índices de alfabetização e pela superação de desafios educacionais na região. A cidade tem investido em programas educacionais inovadores que valorizam o contexto local.'
        },
        {
          categoria: 'Educação e Cultura',
          titulo: 'Diversidade Cultural',
          conteudo: 'Curionópolis reflete a rica diversidade cultural amazônica, combinando tradições indígenas, ribeirinhas e de migrantes de outras regiões do Brasil.'
        },
        {
          categoria: 'Comércio e Economia',
          titulo: 'Mercado Municipal',
          conteudo: 'O Mercado Municipal de Curionópolis funciona de segunda a segunda, oferecendo frutas, verduras, carnes e peixes frescos. É o principal centro de abastecimento da cidade e um importante ponto de encontro da comunidade.'
        },
        {
          categoria: 'Comércio e Economia',
          titulo: 'Rua Tucupi',
          conteudo: 'A Rua Tucupi é a principal via comercial de Curionópolis, concentrando a maior parte do comércio local. Seu nome faz referência ao tradicional molho amazônico, muito apreciado na região.'
        },
        {
          categoria: 'Geografia e Infraestrutura',
          titulo: 'Complexo da Amazonas',
          conteudo: 'O Complexo da Amazonas é uma praça completa com playground para crianças, quiosques, academias públicas, quadra de esporte e área para eventos. É onde acontece a tradicional Festa Junina da cidade.'
        },
        {
          categoria: 'Geografia e Infraestrutura',
          titulo: 'Bairro Chamolândia',
          conteudo: 'Chamolândia é um dos bairros de Curionópolis que representa bem a diversidade urbana da cidade. Como muitas localidades amazônicas, combina características rurais e urbanas.'
        }
      ]);
    });
};