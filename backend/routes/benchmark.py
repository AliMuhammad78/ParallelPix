
import torch

from typing import Literal

from fastapi import (
    APIRouter,
    HTTPException,
    Body,
    Response
)

from pydantic import BaseModel

from ..config import (
    BENCHMARK_RESOLUTIONS,
    WARMUP_RUNS,
    BENCHMARK_RUNS,
    MAX_IMAGE_PIXELS,
    DEFAULT_WIDTH,
    DEFAULT_HEIGHT
)

from ..core.benchmark_engine import benchmark_image
from ..core.gpu_engine import is_gpu_available

from ..utils.report_generator import (
    generate_json_report,
    generate_csv_report
)


router = APIRouter(
    prefix="/api/benchmark",
    tags=["Benchmarking"]
)


# ================= REQUEST MODEL =================

class BenchmarkRequest(BaseModel):

    operation: Literal[
        "grayscale", "resize", "edge"
    ] = "grayscale"

    width: int = DEFAULT_WIDTH
    height: int = DEFAULT_HEIGHT


# ================= RESOLUTION BENCHMARK =================

@router.post("/")
def run_benchmark(request: BenchmarkRequest):

    if not is_gpu_available():
        raise HTTPException(
            status_code=503,
            detail="CUDA GPU is unavailable"
        )

    if request.operation == "resize":

        if (
            request.width <= 0
            or request.height <= 0
            or request.width * request.height > MAX_IMAGE_PIXELS
        ):
            raise HTTPException(
                status_code=400,
                detail="Invalid output dimensions"
            )

    results = []

    # Reproducible random image generation
    generator = torch.Generator().manual_seed(42)

    for width, height in BENCHMARK_RESOLUTIONS:

        image = torch.rand(
            3, height, width,
            generator=generator
        )

        result = benchmark_image(
            image=image,
            operation=request.operation,
            width=request.width,
            height=request.height,
            warmup=WARMUP_RUNS,
            runs=BENCHMARK_RUNS
        )

        result["resolution"] = f"{width} x {height}"

        results.append(result)

        del image

    return {
        "success": True,
        "data": {
            "operation": request.operation,
            "image_source": "synthetic",
            "total_tests": len(results),
            "results": results
        }
    }


# ================= DOWNLOAD REPORT =================

@router.post("/report/")
def download_report(
    results: dict | list[dict] = Body(...),
    format: Literal["csv", "json"] = "csv"
):

    try:

        if format == "csv":

            content = generate_csv_report(results)
            media_type = "text/csv"

        else:

            content = generate_json_report(results)
            media_type = "application/json"

        return Response(
            content=content,
            media_type=media_type,
            headers={
                "Content-Disposition":
                    f'attachment; filename="parallelpix_benchmark.{format}"'
            }
        )

    except (KeyError, TypeError, ValueError) as error:

        raise HTTPException(
            status_code=400,
            detail="Invalid benchmark report data"
        ) from error
