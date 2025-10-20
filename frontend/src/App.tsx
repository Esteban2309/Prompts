import { useState } from 'react';
import Sidebar from './components/Sidebar';
import { MainCanvas } from './components/MainCanvas';

function App() {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  // Agrega la clase 'dark' al elemento raíz para habilitar el modo oscuro de Tailwind
  document.documentElement.classList.add('dark');

  return (
    <div className="app-container">
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} />
      <MainCanvas />
    </div>
  );
}

export default App;