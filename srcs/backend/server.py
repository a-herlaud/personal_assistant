from fastapi import FastAPI
from ollama import chat
from agents.news_agent import news_report

app = FastAPI(title="Personnal Assistant - Backend")

@app.post("/agent")
def respond_request(request: dict):
    response = news_report(request["prompt"])
    return {"status": "ok", "response": response}


@app.get("/health")
async def health():
    """Endpoint de santé pour vérifier que le serveur est actif"""
    return {"status": "ok", "service": "personal assistant backend up"}