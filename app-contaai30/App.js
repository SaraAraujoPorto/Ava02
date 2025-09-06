// =============================================
// CONTAAI 30 - APP AJUSTADO PARA ARQUIVOS EXISTENTES
// app-contaai30/App.js
// =============================================

import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importar as telas que EXISTEM na sua pasta
import HomeScreen from './src/screens/HomeScreen';
import CategoryScreen from './src/screens/CategoryScreen';
import QuizScreen from './src/screens/QuizScreen';
import ResultScreen from './src/screens/ResultScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" backgroundColor="#FF9800" />
      
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#FF9800', // Fundo laranja
            elevation: 4,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
          },
          headerBackTitle: 'Voltar',
          cardStyle: { backgroundColor: '#f5f5f5' },
        }}
      >
        
        {/* TELA PRINCIPAL - HOME */}
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ 
            headerShown: false, // Remove header para usar o personalizado
          }}
        />
        
        {/* TELA DE CATEGORIAS */}
        <Stack.Screen 
          name="Category" 
          component={CategoryScreen}
          options={{ 
            title: '📚 Categorias',
            headerBackTitle: 'Home',
          }}
        />
        
        {/* TELA DO QUIZ */}
        <Stack.Screen 
          name="Quiz" 
          component={QuizScreen}
          options={({ route }) => ({
            title: 'Resolver Problema',
            headerBackTitle: 'Voltar',
            gestureEnabled: true,
          })}
        />
        
        {/* TELA DE RESULTADO */}
        <Stack.Screen 
          name="Result" 
          component={ResultScreen}
          options={{ 
            title: 'Resultado',
            headerLeft: () => null, // Remove botão voltar
            gestureEnabled: false, // Remove gesto de voltar
          }}
        />
        
        {/* TELA DE PERFIL */}
        <Stack.Screen 
          name="Profile" 
          component={ProfileScreen}
          options={({ route }) => ({
            title: '👤 Meu Perfil',
            headerBackTitle: 'Home',
          })}
        />
        
      </Stack.Navigator>
      
    </NavigationContainer>
  );
}