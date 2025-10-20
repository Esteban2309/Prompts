# Asistente Inteligente de Diseño de Prompts con Evaluación Automática

Este proyecto implementa un asistente conversacional basado en IA para ayudar a los desarrolladores a construir y optimizar prompts de alta calidad. Fusiona la gestión de snippets de código con la ingeniería de prompts para mejorar el flujo de trabajo.

## Características Principales

-   **Interfaz Conversacional:** Interactúa con una IA para refinar tus ideas y construir prompts complejos.
-   **Generación de Prompts:** La IA analiza la conversación y genera un prompt final optimizado.
-   **Formatos de Salida:** Exporta el prompt final en formato de texto normal o XML.
-   **Gestión de Conversaciones:** El backend guarda el historial de tus conversaciones.
-   **Exportación de Conversación:** Exporta el historial completo de la conversación a un archivo de texto.
-   **Tema Oscuro:** Interfaz moderna y amigable para desarrolladores.

## Tecnologías Utilizadas

### Frontend

-   **React:** Biblioteca para construir interfaces de usuario.
-   **TypeScript:** Lenguaje de programación que añade tipado estático a JavaScript.
-   **Vite:** Herramienta de construcción rápida para proyectos web.
-   **Axios:** Cliente HTTP para realizar peticiones al backend.
-   **CSS Tradicional:** Estilizado con CSS puro y variables para el tema oscuro.

### Backend

-   **FastAPI:** Framework web rápido para construir APIs con Python.
-   **Python:** Lenguaje de programación.
-   **OpenAI API:** Para la inteligencia artificial conversacional y la generación de prompts.
-   **SQLAlchemy:** ORM para interactuar con la base de datos.
-   **SQLite:** Base de datos ligera para almacenar el historial de conversaciones.
-   **python-dotenv:** Para cargar variables de entorno.

## Configuración del Proyecto

### Prerrequisitos

Antes de empezar, asegúrate de tener instalado:

-   [Node.js](https://nodejs.org/en/) (versión 18 o superior recomendada)
-   [npm](https://www.npmjs.com/) (viene con Node.js)
-   [Python](https://www.python.org/) (versión 3.9 o superior recomendada)
-   [pip](https://pip.pypa.io/en/stable/) (viene con Python)

### 1. Configuración del Backend

1.  **Navega al directorio del backend:**
    ```bash
    cd C:\Users\Esteban2309\Documents\prompts\backend
    ```

2.  **Crea un entorno virtual (recomendado):**
    ```bash
    python -m venv .venv
    ```

3.  **Activa el entorno virtual:**
    ```bash
    .venv\Scripts\activate
    ```

4.  **Instala las dependencias de Python:**
    ```bash
    pip install -r requirements.txt
    ```

5.  **Configura tu clave de API de OpenAI:**
    *   Crea un archivo llamado `.env` en el directorio `backend` (si no existe).
    *   Añade tu clave de API de OpenAI en este archivo:
        ```
        OPENAI_API_KEY=tu_clave_de_api_aqui
        ```
    *   **¡Importante!** Reemplaza `tu_clave_de_api_aqui` con tu clave real de OpenAI.

### 2. Configuración del Frontend

1.  **Navega al directorio del frontend:**
    ```bash
    cd C:\Users\Esteban2309\Documents\prompts\frontend
    ```

2.  **Instala las dependencias de Node.js:**
    ```bash
    npm install
    ```

## Ejecución de la Aplicación

Para ejecutar la aplicación completa, necesitarás dos terminales:

### 1. Iniciar el Backend

En la terminal donde configuraste el backend (y activaste el entorno virtual):

```bash
cd C:\Users\Esteban2309\Documents\prompts\backend
.venv\Scripts\activate # Asegúrate de que el entorno virtual esté activo
uvicorn main:app --reload
```

El backend se ejecutará en `http://127.0.0.1:8000`.

### 2. Iniciar el Frontend

En una **nueva terminal** (no la del backend):

```bash
cd C:\Users\Esteban2309\Documents\prompts\frontend
npm run dev
```

El frontend se abrirá en tu navegador, probablemente en `http://localhost:5173/` o `http://localhost:5174/`.

## Uso de la Aplicación

1.  **Chat Conversacional:** Escribe tus mensajes en la barra de entrada y presiona Enter para interactuar con la IA. La IA te guiará para construir tu prompt.
2.  **Generar Prompt:**
    *   Haz clic en el botón "Generar Prompt" en la parte inferior derecha.
    *   Aparecerá un modal preguntándote si deseas el prompt en formato "Normal" (texto plano) o "XML".
    *   Selecciona el formato y la IA analizará la conversación para generar el prompt final, que se mostrará en otro modal.
    *   Desde este modal, puedes copiar el prompt al portapapeles.
3.  **Exportar Conversación:**
    *   Haz clic en el botón "Exportar Conversación" en la parte inferior derecha.
    *   Se descargará un archivo `.txt` con el historial completo de tu conversación.
4.  **Barra Lateral:** La barra lateral izquierda mostrará las conversaciones guardadas (la conversación se guarda automáticamente al generar un prompt final). Puedes expandirla o colapsarla.

## Estructura del Proyecto

```
.prompts/
├── backend/
│   ├── .env                 # Tu clave de API de OpenAI
│   ├── database.py          # Modelos de SQLAlchemy y configuración de DB
│   ├── main.py              # API de FastAPI, lógica de IA y endpoints
│   ├── requirements.txt     # Dependencias de Python
│   └── chat_history.db      # Base de datos SQLite (generada automáticamente)
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api.ts           # Cliente Axios para el backend y definiciones de tipos
│   │   ├── App.tsx          # Componente principal de la aplicación
│   │   ├── index.css        # Estilos CSS tradicionales
│   │   ├── main.tsx         # Punto de entrada de React
│   │   └── components/      # Componentes reutilizables
│   │       ├── ChatBubble.tsx
│   │       ├── icons.tsx
│   │       ├── MainCanvas.tsx
│   │       ├── Modal.tsx
│   │       ├── Sidebar.tsx
│   │       └── SuggestionCard.tsx
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── tsconfig.app.json
│   └── vite.config.ts
└── README.md                # Documentación del proyecto
```

---