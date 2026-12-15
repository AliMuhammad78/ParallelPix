from fastapi import APIRouter, HTTPException

from ..utils.hardware_info import get_hardware_info


router = APIRouter(
    prefix="/api/hardware",
    tags=["Hardware"]
)


@router.get("/")
def hardware_information():

    try:
        return {
            "success": True,
            "data": get_hardware_info()
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=str(error)
        ) from error