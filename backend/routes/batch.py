
from time import perf_counter

from fastapi import (
    APIRouter,
    UploadFile,
    File,
    Form,
    HTTPException
)

from ..config import (
    MAX_BATCH_SIZE,
    MAX_FILE_SIZE,
    DEFAULT_WIDTH,
    DEFAULT_HEIGHT,
    SUPPORTED_OPERATIONS,
    SUPPORTED_DEVICES
)

from .processing import process_uploaded_image


router = APIRouter(
    prefix="/api/batch",
    tags=["Batch Processing"]
)


@router.post("/")
def process_batch(
    files: list[UploadFile] = File(...),
    operation: str = Form("grayscale"),
    device: str = Form("compare"),
    width: int = Form(DEFAULT_WIDTH),
    height: int = Form(DEFAULT_HEIGHT)
):

    # Validate batch size
    if not files or len(files) > MAX_BATCH_SIZE:
        raise HTTPException(
            status_code=400,
            detail=f"Upload between 1 and {MAX_BATCH_SIZE} images"
        )

    if operation not in SUPPORTED_OPERATIONS:
        raise HTTPException(
            status_code=400,
            detail="Unsupported operation"
        )

    if device not in SUPPORTED_DEVICES:
        raise HTTPException(
            status_code=400,
            detail="Invalid processing device"
        )

    results = []
    errors = []

    start_time = perf_counter()

    # Process each uploaded image
    for file in files:

        try:

            file_data = file.file.read(
                MAX_FILE_SIZE + 1
            )

            result = process_uploaded_image(
                file_data=file_data,
                filename=file.filename,
                operation=operation,
                device=device,
                width=width,
                height=height
            )

            results.append(result)

        except HTTPException as error:

            errors.append({
                "filename": file.filename,
                "error": error.detail
            })

        finally:
            file.file.close()

    total_time = (
        perf_counter() - start_time
    ) * 1000

    total_pixels = sum(
        result["image_info"]["total_pixels"]
        for result in results
    )

    return {
        "success": len(results) > 0,

        "data": {
            "operation": operation,
            "device": device,

            "summary": {
                "total_images": len(files),
                "successful_images": len(results),
                "failed_images": len(errors),
                "total_pixels": total_pixels,
                "total_time_ms": round(total_time, 4)
            },

            "results": results,
            "errors": errors
        }
    }
