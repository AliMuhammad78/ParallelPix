from pathlib import Path
 

# ================= PROJECT PATHS =================

BASE_DIR = Path(__file__).resolve().parent.parent

DATA_DIR = BASE_DIR / "data"
UPLOAD_DIR = DATA_DIR / "uploads"
SAMPLE_DIR = DATA_DIR / "samples"
BENCHMARK_DIR = DATA_DIR / "benchmarks"

OUTPUT_DIR = BASE_DIR / "outputs"
CPU_OUTPUT_DIR = OUTPUT_DIR / "cpu"
GPU_OUTPUT_DIR = OUTPUT_DIR / "gpu"
REPORT_DIR = OUTPUT_DIR / "reports"


# ================= APPLICATION =================

APP_NAME = "ParallelPix"
APP_VERSION = "1.0.0"

HOST = "127.0.0.1"
PORT = 8000


# ================= FRONTEND =================

CORS_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
]
 
# ================= IMAGE SETTINGS =================

ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png"}

MAX_FILE_SIZE = 20 * 1024 * 1024  # 20 MB

MAX_IMAGE_PIXELS = 3840 * 2160

MAX_BATCH_SIZE = 10

SUPPORTED_OPERATIONS = [
    "grayscale",
    "resize",
    "edge"
]

SUPPORTED_DEVICES = [
    "cpu",
    "gpu",
    "compare"
]

DEFAULT_WIDTH = 512
DEFAULT_HEIGHT = 512


# ================= BENCHMARK SETTINGS =================

CPU_THREADS = 1

WARMUP_RUNS = 5
BENCHMARK_RUNS = 10

BENCHMARK_RESOLUTIONS = [
    (640, 480),
    (1280, 720),
    (1920, 1080),
    (2560, 1440),
    (3840, 2160)
]


# ================= INITIALIZE DIRECTORIES =================


def initialize_directories(): 

    directories = [
        UPLOAD_DIR,
        SAMPLE_DIR,
        BENCHMARK_DIR,
        CPU_OUTPUT_DIR,
        GPU_OUTPUT_DIR,
        REPORT_DIR
    ]

    for directory in directories:
        directory.mkdir(parents=True, exist_ok=True)
