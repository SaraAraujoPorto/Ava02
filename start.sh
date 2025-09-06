// ==============================================
// CONTAAI 30 - SCRIPT DE INICIALIZAÇÃO AUTOMÁTICA
// ava02/start.sh
// ==============================================

#!/bin/bash

echo "🚀 Iniciando ContaAí 30..."

# Verificar se Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não encontrado. Instale o Node.js primeiro."
    exit 1
fi

# Verificar se as dependências estão instaladas
echo "📦 Verificando dependências do backend..."
cd api-contaai30
if [ ! -d "node_modules" ]; then
    echo "📥 Instalando dependências do backend..."
    npm install
fi

echo "🗄️ Configurando banco de dados..."
npm run migrate
npm run seed

echo "🔧 Iniciando servidor backend..."
npm run dev &
BACKEND_PID=$!

# Aguardar alguns segundos para o backend inicializar
sleep 3

echo "📱 Iniciando aplicativo frontend..."
cd ../app-contaai30
if [ ! -d "node_modules" ]; then
    echo "📥 Instalando dependências do frontend..."
    npm install
fi

npm start

# Limpar processos ao sair
trap "kill $BACKEND_PID" EXIT