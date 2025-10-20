import { useState, useEffect } from 'react';
import { SearchIcon, MenuIcon, CloseIcon, SparklesIcon } from './icons';
import { getConversations } from '../api';

// Definición de ConversationModel directamente en Sidebar.tsx
interface ConversationModel {
  id: number;
  topic: string;
  created_at: string;
}

interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar = ({ isOpen, toggleSidebar }: SidebarProps) => {
  const [conversations, setConversations] = useState<ConversationModel[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchConversations = async () => {
      setIsLoading(true);
      try {
        const data = await getConversations();
        setConversations(data);
      } catch (error) {
        console.error("Error fetching conversations:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchConversations();
  }, []);

  return (
    <div className={`sidebar ${isOpen ? 'w-72' : 'w-20'}`}>
      <div className="sidebar-header">
        {isOpen && <h1>Prompts</h1>}
        <button onClick={toggleSidebar} className="sidebar-toggle-btn">
          {isOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </div>

      <div className={`sidebar-search-area ${isOpen ? '' : 'hidden'}`}>
        <div className="search-input-wrapper">
          <SearchIcon />
          <input
            type="text"
            placeholder="Buscar prompts..."
            className="sidebar-search-input"
          />
        </div>
        <button className="action-btn new-conversation-btn">
            <SparklesIcon className="w-5 h-5 mr-2" /> Nueva Conversación
        </button>
      </div>

      <nav className="sidebar-nav">
        {isLoading ? (
          <div className="loading-message">Cargando conversaciones...</div>
        ) : conversations.length > 0 ? (
          conversations.map(conv => (
            <a
              key={conv.id}
              href="#"
              className={`sidebar-nav-item ${!isOpen ? 'collapsed' : ''}`}>
              {isOpen ? conv.topic : <div className="sidebar-nav-icon"></div>}
            </a>
          ))
        ) : (
          <div className="no-conversations-message">No hay conversaciones guardadas.</div>
        )}
      </nav>
    </div>
  );
};

export default Sidebar;