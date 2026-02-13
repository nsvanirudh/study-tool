from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
import shutil
import os
from .extractor import extract_text_from_pdf
from .graph_builder import build_graph

app = FastAPI()

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Isaac API is running"}

@app.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):
    os.makedirs("uploads", exist_ok=True)
    file_path = f"uploads/{file.filename}"
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    # Extract text (placeholder)
    text = extract_text_from_pdf(file_path)
    return {"filename": file.filename, "text_preview": text[:200]}

@app.get("/graph")
def get_graph():
    # Placeholder graph data
    nodes = [{"id": "SigLIP", "group": 1}, {"id": "CLIP", "group": 1}, {"id": "ViT", "group": 2}]
    links = [{"source": "SigLIP", "target": "CLIP", "value": 1}, {"source": "SigLIP", "target": "ViT", "value": 1}]
    return {"nodes": nodes, "links": links}

