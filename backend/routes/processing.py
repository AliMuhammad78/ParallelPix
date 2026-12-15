
from pathlib import Path
from uuid import uuid4
from io import BytesIO

from fastapi import (
    APIRouter,
    UploadFile,
    File,
    Form,
    HTTPException
)

from PIL import Image, UnidentifiedImageError

from ..config import (
    ALLOWED_EXTENSIONS,
    MAX_FILE_SIZE,
    MAX_IMAGE_PIXELS,
    SUPPORTED_OPERATIONS,
    SUPPORTED_DEVICES,
    CPU_OUTPUT_DIR,
    GPU_OUTPUT_DIR,
    DEFAULT_WIDTH,
    DEFAULT_HEIGHT
)

from ..core.cpu_engine import process_cpu, configure_cpu
from ..core.gpu_engine import process_gpu, is_gpu_available
from ..core.benchmark_engine import benchmark_image

from ..utils.image_utils import (
    image_to_tensor,
    get_image_info,
    save_image
)

from ..utils.performance import (
    measure_execution,
    calculate_throughput
)


router = APIRouter(
    prefix="/api/processing",
    tags=["Image Processing"]
)


# ================= INPUT VALIDATION =================

def validate_inputs(filename, operation, device, width, height):

    extension = Path(filename or "").suffix.lower()

    if extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Only JPG, JPEG and PNG files are supported"
        )

    if operation not in SUPPORTED_OPERATIONS:
        raise HTTPException(
            status_code=400,
            detail="Unsupported image processing operation"
        )

    if device not in SUPPORTED_DEVICES:
        raise HTTPException(
            status_code=400,
            detail="Invalid processing device"
        )

    if operation == "resize":
        if (
            width <= 0
            or height <= 0
            or width * height > MAX_IMAGE_PIXELS
        ):
            raise HTTPException(
                status_code=400,
                detail="Invalid output image dimensions"
            )

    if device in ["gpu", "compare"] and not is_gpu_available():
        raise HTTPException(
            status_code=503,
            detail="CUDA GPU is unavailable"
        )


# ================= IMAGE PROCESSING =================

def process_uploaded_image(
    file_data,
    filename,
    operation,
    device,
    width,
    height
):

    validate_inputs(
        filename, operation, device, width, height
    )

    if len(file_data) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="Image exceeds the 20 MB upload limit"
        )

    # Load and validate image
    try:
        with Image.open(BytesIO(file_data)) as source:

            if source.format not in ["JPEG", "PNG"]:
                raise HTTPException(
                    status_code=400,
                    detail="Unsupported image format"
                )

            if source.width * source.height > MAX_IMAGE_PIXELS:
                raise HTTPException(
                    status_code=400,
                    detail="Image resolution exceeds the pixel limit"
                )

            image = source.convert("RGB")

    except (UnidentifiedImageError, OSError,
            Image.DecompressionBombError) as error:

        raise HTTPException(
            status_code=400,
            detail="Invalid or corrupted image"
        ) from error

    image_info = get_image_info(
        image,
        file_size=len(file_data)
    )

    tensor = image_to_tensor(image)

    request_id = uuid4().hex

    configure_cpu()

    results = {
        "id": request_id,
        "filename": filename,
        "operation": operation,
        "device": device,
        "image_info": image_info,
        "outputs": {},
        "performance": {},
        "benchmark": None
    }

    # ================= CPU PROCESSING =================

    if device in ["cpu", "compare"]:

        def cpu_task():
            return process_cpu(
                tensor, operation, width, height
            )

        if device == "cpu":

            cpu_time = measure_execution(
                cpu_task,
                device="cpu"
            )

            results["performance"]["cpu"] = {
                "execution_time_ms": round(cpu_time, 4),
                "throughput_mpps": round(
                    calculate_throughput(
                        image_info["total_pixels"],
                        cpu_time
                    ), 4
                )
            }

        cpu_output = cpu_task()

        cpu_filename = f"{request_id}_{operation}.png"

        save_image(
            cpu_output,
            CPU_OUTPUT_DIR / cpu_filename
        )

        results["outputs"]["cpu"] = {
            "url": f"/outputs/cpu/{cpu_filename}",
            "width": cpu_output.shape[2],
            "height": cpu_output.shape[1]
        }

    # ================= GPU PROCESSING =================

    if device in ["gpu", "compare"]:

        def gpu_task():
            return process_gpu(
                tensor, operation, width, height
            ).cpu()

        if device == "gpu":

            gpu_time = measure_execution(
                gpu_task,
                device="cuda"
            )

            results["performance"]["gpu"] = {
                "execution_time_ms": round(gpu_time, 4),
                "includes_memory_transfers": True,
                "throughput_mpps": round(
                    calculate_throughput(
                        image_info["total_pixels"],
                        gpu_time
                    ), 4
                )
            }

        gpu_output = gpu_task()

        gpu_filename = f"{request_id}_{operation}.png"

        save_image(
            gpu_output,
            GPU_OUTPUT_DIR / gpu_filename
        )

        results["outputs"]["gpu"] = {
            "url": f"/outputs/gpu/{gpu_filename}",
            "width": gpu_output.shape[2],
            "height": gpu_output.shape[1]
        }

    # ================= PERFORMANCE COMPARISON =================

    if device == "compare":

        results["benchmark"] = benchmark_image(
            image=tensor,
            operation=operation,
            width=width,
            height=height
        )

        results["performance"] = (
            results["benchmark"]["execution_time"]
        )

    return results


# ================= API ENDPOINT =================

@router.post("/")
def process_image_endpoint(
    file: UploadFile = File(...),
    operation: str = Form("grayscale"),
    device: str = Form("compare"),
    width: int = Form(DEFAULT_WIDTH),
    height: int = Form(DEFAULT_HEIGHT)
):

    file_data = file.file.read(MAX_FILE_SIZE + 1)

    results = process_uploaded_image(
        file_data=file_data,
        filename=file.filename,
        operation=operation,
        device=device,
        width=width,
        height=height
    )

    return {
        "success": True,
        "data": results
    }
