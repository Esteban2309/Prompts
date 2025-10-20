import os
import openai
from fastapi import FastAPI, Depends
from pydantic import BaseModel
from dotenv import load_dotenv
from sqlalchemy.orm import Session
from typing import List
from fastapi.middleware.cors import CORSMiddleware # <--- NEW IMPORT

import database
from database import SessionLocal

# Crear tablas
database.create_db_and_tables()

# Cargar variables de entorno
load_dotenv()

app = FastAPI()

# --- CORS Middleware ---
origins = [
    "http://localhost",
    "http://localhost:5173", # Frontend default port
    "http://localhost:5174", # Frontend alternative port
    # Add any other frontend origins here if needed
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"], # Allow all methods (GET, POST, OPTIONS, etc.)
    allow_headers=["*"], # Allow all headers
)

# Configurar cliente de OpenAI
api_key = os.getenv("OPENAI_API_KEY")
if api_key:
    openai.api_key = api_key

# --- Dependencia de Base de Datos ---
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# --- Modelos Pydantic ---
class MessageModel(BaseModel):
    sender: str
    text: str

class ConversationalTurn(BaseModel):
    conversation: List[MessageModel]

class FinalPromptRequest(BaseModel):
    conversation: List[MessageModel]
    output_format: str = 'normal'

# --- Endpoints ---
@app.on_event("startup")
def on_startup():
    database.create_db_and_tables()

@app.get("/")
def read_root():
    return {"message": "Backend del Asistente de Prompts IA"}

@app.get("/conversations")
def get_conversations(db: Session = Depends(get_db)):
    return db.query(database.Conversation).order_by(database.Conversation.created_at.desc()).all()

@app.post("/chat")
def chat_endpoint(turn: ConversationalTurn):
    if not openai.api_key or openai.api_key == "TU_API_KEY_AQUI":
        return {"error": "La clave de API de OpenAI no está configurada."}

    # Formatear el historial para OpenAI
    messages_for_openai = [
        {"role": "system", "content": "Eres un asistente experto en ingeniería de prompts. Tu objetivo es ayudar al usuario a construir un prompt de alta calidad a través de una conversación. Haz preguntas para clarificar, ofrece sugerencias y guía al usuario. Sé conciso y amigable."},
    ]
    for msg in turn.conversation:
        role = "user" if msg.sender == "user" else "assistant"
        messages_for_openai.append({"role": role, "content": msg.text})

    try:
        response = openai.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=messages_for_openai,
            temperature=0.7,
        )
        ai_response_text = response.choices[0].message.content.strip()
        return {"reply": ai_response_text}
    except Exception as e:
        return {"error": f"Error al contactar con OpenAI: {str(e)}"}


@app.post("/generate-prompt")
def generate_prompt(req: FinalPromptRequest, db: Session = Depends(get_db)):
    # 1. Guardar la conversación
    new_conversation = database.Conversation(topic="Conversación sobre prompt")
    db.add(new_conversation)
    db.commit()
    db.refresh(new_conversation)

    for msg in req.conversation:
        db_message = database.Message(conversation_id=new_conversation.id, sender=msg.sender, text=msg.text)
        db.add(db_message)
    db.commit()

    # 2. Preparar y llamar a OpenAI para la finalización
    if not openai.api_key or openai.api_key == "TU_API_KEY_AQUI":
        return {"error": "La clave de API de OpenAI no está configurada."}

    chat_transcript = "\n".join([f"{msg.sender}: {msg.text}" for msg in req.conversation])

    meta_prompt = f"""Actúa como un experto mundial en ingeniería de prompts. Tu tarea es analizar la siguiente conversación entre un usuario y una IA, y transformarla en un prompt de alta calidad, bien estructurado y optimizado para un modelo de lenguaje grande como GPT-4.

CONVERSACIÓN A ANALIZAR:
---
{chat_transcript}
---

TAREA:
1. Identifica el objetivo principal del usuario.
2. Extrae todos los detalles, restricciones, y requisitos clave de la conversación.
3. Estructura la información en un prompt claro y efectivo, usando las mejores prácticas (ej. rol, contexto, tarea, formato, etc.).
4. El prompt final debe ser autocontenido.
5. NO generes la respuesta al prompt, solo genera el prompt en sí.

PROMPT GENERADO:"""

    try:
        response = openai.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "Eres un experto en ingeniería de prompts que resume conversaciones en prompts finales."},
                {"role": "user", "content": meta_prompt}
            ],
            temperature=0.5,
        )
        final_prompt = response.choices[0].message.content.strip()

    except Exception as e:
        return {"error": f"Error al contactar con OpenAI: {str(e)}"}

    # 3. Devolver respuesta formateada
    if req.output_format == 'xml':
        return {"prompt": f"<prompt>\n  <content>{final_prompt}</content>\n</prompt>"}
    else:
        return {"prompt": final_prompt}
