
import torch
import torch.nn.functional as F

from .cnn_engine import edge_detection


def grayscale(image):

    weights = torch.tensor(
        [0.299, 0.587, 0.114],
        dtype=image.dtype,
        device=image.device
    ).view(3, 1, 1)

    return (image * weights).sum(
        dim=0,
        keepdim=True
    )


def resize_image(image, width, height):

    if width <= 0 or height <= 0:
        raise ValueError("Invalid image dimensions")

    image = image.unsqueeze(0)

    output = F.interpolate(
        image,
        size=(height, width),
        mode="bilinear",
        align_corners=False
    )

    return output.squeeze(0)


def detect_edges(image):

    gray_image = grayscale(image)

    return edge_detection(gray_image)


@torch.no_grad()
def process_image(
    image,
    operation,
    width=512,
    height=512
):

    if operation == "grayscale":
        return grayscale(image)

    elif operation == "resize":
        return resize_image(image, width, height)

    elif operation == "edge":
        return detect_edges(image)

    else:
        raise ValueError(
            f"Unsupported operation: {operation}"
        )
