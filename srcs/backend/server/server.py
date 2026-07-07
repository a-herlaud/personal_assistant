from fastapi import FastAPI

app = FastAPI(title="Personnal Assistant - Backend")

@app.get("/health")
async def health():
    """Endpoint de santé pour vérifier que le serveur est actif"""
    return {"status": "ok", "service": "personal assistant backend up"}