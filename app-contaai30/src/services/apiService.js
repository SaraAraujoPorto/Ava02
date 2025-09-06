const BASE_URL = 'http://192.168.1.107:3000/api';

const ApiService = {
  getCuriosidades: async () => {
    const response = await fetch(`${BASE_URL}/curiosidades`);
    if (!response.ok) throw new Error('Erro ao buscar curiosidades');
    return response.json();
  },

  getCategorias: async () => {
    const response = await fetch(`${BASE_URL}/categorias`);
    if (!response.ok) throw new Error('Erro ao buscar categorias');
    return response.json();
  },

  getProblemaAleatorio: async (categoria) => {
    const response = await fetch(`${BASE_URL}/problemas/aleatorio/${encodeURIComponent(categoria)}`);
    if (!response.ok) throw new Error('Erro ao buscar problema aleatório');
    return response.json();
  },

  // MÉTODO ADICIONADO - que o CategoryScreen está esperando
  getProblemasPorCategoria: async (categoriaId) => {
    const response = await fetch(`${BASE_URL}/problemas/categoria/${encodeURIComponent(categoriaId)}`);
    if (!response.ok) throw new Error('Erro ao buscar problemas da categoria');
    return response.json();
  },

  salvarResposta: async (resposta) => {
    const response = await fetch(`${BASE_URL}/respostas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(resposta),
    });
    if (!response.ok) throw new Error('Erro ao salvar resposta');
    return response.json();
  },

  getEstatisticas: async () => {
    const response = await fetch(`${BASE_URL}/estatisticas`);
    if (!response.ok) throw new Error('Erro ao buscar estatísticas');
    return response.json();
  },
};

export default ApiService;