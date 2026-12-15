
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from .config import (
    APP_NAME,
    APP_VERSION,
    CORS_ORIGINS,
    OUTPUT_DIR,
    initialize_directories
)

from .core.cpu_engine import configure_cpu
from .core.gpu_engine import is_gpu_available

from .routes import (
    processing,
    benchmark,
    hardware,
    batch
)


# ================= INITIALIZATION =================

initialize_directories()
configure_cpu()


# ================= FASTAPI APPLICATION =================

app = FastAPI(
    title=APP_NAME,
    version=APP_VERSION,
    description=(
        "Parallel Image Processing using "
        "GPU Computing and PyTorch CUDA"
    )
)


# ================= CORS CONFIGURATION =================

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"]
)


# ================= STATIC FILES =================

app.mount(
    "/outputs",
    StaticFiles(directory=str(OUTPUT_DIR)),
    name="outputs"
)


# ================= API ROUTES =================

app.include_router(processing.router)
app.include_router(benchmark.router)
app.include_router(hardware.router)
app.include_router(batch.router)


# ================= ROOT ENDPOINT =================

@app.get("/")
def root():
    return {
        "application": APP_NAME,
        "version": APP_VERSION,
        "status": "running",
        "gpu_available": is_gpu_available(),
        "documentation": "/docs"
    }


# ================= HEALTH CHECK =================

@app.get("/api/health")
def health_check():
    return {
        "success": True,
        "status": "healthy",
        "gpu_available": is_gpu_available()
    }
