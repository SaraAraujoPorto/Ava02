// ==============================================
// CONTAAI 30 - DOCUMENTAÇÃO PRINCIPAL DO PROJETO
// ava02_app30/README.md
// ==============================================

# ContaAí 30

## 1. Ideia e Objetivo

O **ContaAí 30** é um aplicativo educativo de matemática contextualizada desenvolvido especificamente para estudantes de Curionópolis, Pará. O app utiliza situações reais da cidade como base para problemas matemáticos, tornando o aprendizado mais significativo e conectado ao cotidiano local.

O objetivo principal é tornar a matemática mais acessível e interessante, usando exemplos que os estudantes reconhecem: o Mercado Municipal, a Rua Tucupi, o Complexo da Amazonas, e outros pontos de referência da cidade.

## 2. Funcionalidades Implementadas

- **Quiz Interativo:** Problemas matemáticos contextualizados com timer de 2 minutos
- **Sistema de Dicas:** Dicas pedagógicas com penalização de pontos (-5 pts)
- **Categorias Temáticas:** Feira e Comércio, Transporte, Festa e Eventos, Casa e Família
- **Curiosidades Locais:** Cards informativos sobre Curionópolis
- **Sistema de Pontuação:** 10 pontos por acerto sem dica, 5 pontos com dica
- **Estatísticas Pessoais:** Progresso por categoria e conquistas
- **Interface Responsiva:** Design adaptado para diferentes tamanhos de tela

## 3. Funcionalidades a serem Implementadas

- **Modo Offline:** Funcionamento sem conexão à internet
- **Ranking Multiplayer:** Competição entre estudantes da cidade
- **Mais Categorias:** Agricultura, Pesca, História Local, Geografia Regional
- **Sistema de Níveis:** Progressão por dificuldade
- **Notificações:** Lembretes de estudo diário
- **Relatórios para Professores:** Dashboard para acompanhamento pedagógico

## 4. Stack de Tecnologias

### Frontend
- **React Native 0.72.6** - Framework para desenvolvimento móvel
- **Expo 49** - Plataforma de desenvolvimento e deploy
- **React Navigation 6** - Navegação entre telas
- **Axios** - Cliente HTTP para comunicação com API

### Backend
- **Node.js 18+** - Runtime JavaScript
- **Express 4.18** - Framework web
- **SQLite 5** - Banco de dados local
- **Knex 3** - Query builder SQL
- **CORS** - Middleware para requisições cross-origin

### DevOps
- **EAS Build** - Geração de APK
- **Git/GitHub** - Controle de versão
- **Nodemon** - Desenvolvimento com hot-reload

## 5. Como Executar o Ambiente de Desenvolvimento

### Pré-requisitos
- Node.js 18 ou superior
- npm ou yarn
- Expo CLI instalado globalmente
- Dispositivo Android ou emulador

### Backend
```bash
# Navegar para a pasta do backend
cd api-contaai30

# Instalar dependências
npm install

# Executar migrações do banco
npm run migrate

# Popular banco com dados iniciais
npm run seed

# Iniciar servidor em modo desenvolvimento
npm run dev