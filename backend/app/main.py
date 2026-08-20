from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from minio.error import S3Error
from app.core.config import settings
from app.services.storage_service import storage_service
from app.api.v1 import auth, users, detection, reports
from app.db.session import engine
from app.db.models import Base

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Ensure MinIO bucket exists (though minio-init should handle it, good to double check)
    try:
        if not storage_service.client.bucket_exists(storage_service.bucket_name):
            storage_service.client.make_bucket(storage_service.bucket_name)
    except Exception as e:
        print(f"Error checking/creating MinIO bucket: {e}")
        
    yield
    # Cleanup on shutdown
    await engine.dispose()

app = FastAPI(title="Check It API", lifespan=lifespan)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For hackathon, allow all
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/api/v1")
app.include_router(users.router, prefix="/api/v1")
app.include_router(detection.router, prefix="/api/v1")
app.include_router(reports.router, prefix="/api/v1")
from app.api.v1 import chatbot
app.include_router(chatbot.router, prefix="/api/v1")

@app.get("/health")
async def health_check():
    import torch
    gpu_available = torch.cuda.is_available()
    return {"status": "ok", "gpu": gpu_available}
