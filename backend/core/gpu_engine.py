
import torch

from .image_operations import process_image


def is_gpu_available():
    return torch.cuda.is_available()


def process_gpu(
    image,
    operation,
    width=512,
    height=512
):

    if not is_gpu_available():
        raise RuntimeError("CUDA GPU is unavailable")

    # Transfer image from RAM to VRAM
    image = image.to("cuda")

    # Execute operation on GPU
    output = process_image(
        image,
        operation,
        width,
        height
    )

    return output
