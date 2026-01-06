import os, uuid
from pydantic import BaseModel
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from .config.database import add_memory, query_memory
from .service.agent import MemoryAgent
from .service.embedding import get_embedding

app = FastAPI(title="MicroMemory AI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class MemoryRequest(BaseModel):
    text: str

@app.post("/remember")
def remember(memory: MemoryRequest):

    agent = MemoryAgent()
    input_type = agent.classify_input(memory.text)

    if input_type == "memory":
        embedding = get_embedding(memory.text)
        add_memory(
            id=str(uuid.uuid4()),
            text=memory.text,
            embedding=embedding
        )
        return { "status": "saved"}
    
    else:
        raise HTTPException(status_code=400, detail="Input type is invalid")

@app.post("/recall")
def recall(memory: MemoryRequest):
    embedding = get_embedding(memory.text)
    results = query_memory(embedding, n_result=3)
    documents = results["documents"][0] if results and "documents" in results else []
    return { "results": documents}