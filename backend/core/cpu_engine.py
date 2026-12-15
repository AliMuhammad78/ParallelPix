
import torch

from .image_operations import process_image


def configure_cpu():
    # Single-threaded CPU baseline
    torch.set_num_threads(1)


def process_cpu(
    image,
    operation,
    width=512,
    height=512
):

    image = image.to("cpu")

    output = process_image(
        image,
        operation,
        width,
        height
    )

    return output
