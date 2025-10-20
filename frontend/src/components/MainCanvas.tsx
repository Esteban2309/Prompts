import { useState, useEffect, useRef } from 'react';
import { ChatBubble } from './ChatBubble';
import { SuggestionCard } from './SuggestionCard';
import { SendIcon, SparklesIcon } from './icons';
import { postMessage, generatePrompt } from '../api';
import { Modal } from './Modal'; // Importar el nuevo componente Modal

// Definición de MessageModel directamente en MainCanvas.tsx para evitar problemas de resolución de módulos
// (Esta es una solución temporal debido a problemas persistentes de entorno)
interface MessageModel {
  sender: 'user' | 'ai' | 'suggestion';
  text?: string;
  suggestion?: {
    title: string;
    description: string;
  };
}

export const MainCanvas = () => {
  const [messages, setMessages] = useState<MessageModel[]>([
    {
      sender: 'ai',
      text: '¡Hola! Soy tu asistente de diseño de prompts. ¿En qué podemos trabajar hoy?'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isFormatModalOpen, setIsFormatModalOpen] = useState(false); // Nuevo estado para el modal de formato
  const [isPromptDisplayModalOpen, setIsPromptDisplayModalOpen] = useState(false); // Nuevo estado para el modal de visualización
  const [generatedPromptContent, setGeneratedPromptContent] = useState(''); // Contenido del prompt generado
  const chatEndRef = useRef<HTMLDivElement>(null);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: MessageModel = { sender: 'user', text: input };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput('');
    setIsLoading(true);

    try {
      const aiResponseText = await postMessage(updatedMessages);
      const aiMessage: MessageModel = { sender: 'ai', text: aiResponseText };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error("Error al contactar al backend:", error);
      const errorMessage: MessageModel = { sender: 'ai', text: 'Lo siento, no pude procesar tu solicitud.' };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGeneratePrompt = async (format: 'normal' | 'xml') => {
    console.log(`handleGeneratePrompt llamado con formato: ${format}`);
    setIsLoading(true);
    setIsFormatModalOpen(false); // Cerrar el modal de formato
    try {
      console.log("Llamando a generatePrompt API...");
      const finalPrompt = await generatePrompt(messages, format);
      console.log("Prompt generado:", finalPrompt);
      setGeneratedPromptContent(finalPrompt); // Guardar el prompt
      setIsPromptDisplayModalOpen(true); // Abrir el modal de visualización
    } catch (error) {
      console.error("Error al generar el prompt:", error);
      alert('Error al generar el prompt.');
    } finally {
      setIsLoading(false);
      console.log("handleGeneratePrompt finalizado.");
    }
  };

  const handleExportConversation = () => {
    console.log("Exportar Conversación clickeado.");
    const conversationText = messages.map(msg => {
      if (msg.sender === 'suggestion') {
        return `[SUGERENCIA] ${msg.suggestion?.title}: ${msg.suggestion?.description}`;
      } else {
        return `${msg.sender.toUpperCase()}: ${msg.text}`;
      }
    }).join('\n\n');

    // Crear un Blob y un enlace de descarga
    const blob = new Blob([conversationText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'conversation.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const copyPromptToClipboard = () => {
    navigator.clipboard.writeText(generatedPromptContent);
    alert('Prompt copiado al portapapeles!');
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="main-canvas">
      {/* Cabecera del Canvas */}
      <header className="canvas-header">
        <h2>Asistente de Prompts</h2>
      </header>

      {/* Área del Chat */}
      <main className="chat-area">
        <div className="chat-messages-container">
          {messages.map((msg, index) => {
            if (msg.sender === 'suggestion') {
              return <SuggestionCard key={index} suggestion={msg.suggestion!} />;
            }
            return <ChatBubble key={index} sender={msg.sender} text={msg.text || ''} />;
          })}
          {isLoading && <ChatBubble sender="ai" text="Pensando..." />}
          <div ref={chatEndRef} />
        </div>
      </main>

      {/* Barra de Entrada */}
      <footer className="canvas-footer">
        <form onSubmit={handleSend} className="chat-input-form">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend(e);
                }
            }}
            placeholder="Escribe tu mensaje o idea para el prompt..."
            className="chat-input-textarea"
            rows={2}
            disabled={isLoading}
          />
          <button type="submit" className="chat-send-btn" disabled={isLoading}>
            <SendIcon className="w-6 h-6" />
          </button>
        </form>
        <div className="action-buttons">
            <button onClick={handleExportConversation} className="action-btn">
                Exportar Conversación
            </button>
            <div className="relative">
                <button onClick={() => {
                    console.log("Botón 'Generar Prompt' principal clickeado.");
                    setIsFormatModalOpen(true); // Abrir el modal de formato
                }} className="action-btn">
                    <SparklesIcon className="w-5 h-5 mr-2" /> Generar Prompt
                </button>
            </div>
        </div>
      </footer>

      {/* Modal para seleccionar formato del prompt */}
      <Modal
        isOpen={isFormatModalOpen}
        onClose={() => setIsFormatModalOpen(false)}
        title="Seleccionar Formato del Prompt"
      >
        <p>¿En qué formato deseas generar el prompt final?</p>
        <div className="modal-actions">
          <button onClick={() => handleGeneratePrompt('normal')} className="modal-action-btn">
            Normal (Texto)
          </button>
          <button onClick={() => handleGeneratePrompt('xml')} className="modal-action-btn">
            XML
          </button>
        </div>
      </Modal>

      {/* Modal para mostrar el prompt generado */}
      <Modal
        isOpen={isPromptDisplayModalOpen}
        onClose={() => setIsPromptDisplayModalOpen(false)}
        title="Prompt Final Generado"
      >
        <div className="modal-prompt-output">
          <pre>{generatedPromptContent}</pre>
        </div>
        <div className="modal-actions">
          <button onClick={copyPromptToClipboard} className="modal-action-btn">
            Copiar al Portapapeles
          </button>
          <button onClick={() => setIsPromptDisplayModalOpen(false)} className="modal-secondary-btn">
            Cerrar
          </button>
        </div>
      </Modal>
    </div>
  );
};