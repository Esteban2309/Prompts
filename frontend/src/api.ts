import axios from 'axios';

// Definición de MessageModel directamente en api.ts para evitar problemas de resolución de módulos
export interface MessageModel {
  sender: 'user' | 'ai' | 'suggestion';
  text?: string;
  suggestion?: {
    title: string;
    description: string;
  };
}

// Definición de ConversationModel directamente en api.ts
export interface ConversationModel {
  id: number;
  topic: string;
  created_at: string;
}

const apiClient = axios.create({
  baseURL: 'http://127.0.0.1:8000', // URL base de tu backend FastAPI
  headers: {
    'Content-Type': 'application/json',
  },
});

export const postMessage = async (conversationHistory: MessageModel[]) => {
  try {
    const response = await apiClient.post('/chat', { conversation: conversationHistory });
    return response.data.reply;
  } catch (error) {
    console.error('Error en la llamada a la API /chat:', error);
    throw error;
  }
};

export const generatePrompt = async (conversationHistory: MessageModel[], outputFormat: 'normal' | 'xml') => {
  try {
    const response = await apiClient.post('/generate-prompt', {
      conversation: conversationHistory,
      output_format: outputFormat,
    });
    return response.data.prompt;
  } catch (error) {
    console.error('Error en la llamada a la API /generate-prompt:', error);
    throw error;
  }
};

export const getConversations = async () => {
  try {
    const response = await apiClient.get('/conversations');
    return response.data;
  } catch (error) {
    console.error('Error en la llamada a la API /conversations:', error);
    throw error;
  }
};