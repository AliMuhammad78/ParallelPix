
import torch
import torch.nn.functional as F


def edge_detection(image):
    """
    Apply a fixed 2D convolution filter
    to a grayscale image tensor.
    """

    kernel = torch.tensor(
        [
            [0, -1, 0],
            [-1, 4, -1],
            [0, -1, 0]
        ],
        dtype=image.dtype,
        device=image.device
    ).reshape(1, 1, 3, 3)

    # Add batch dimension
    image = image.unsqueeze(0)

    # Preserve image dimensions
    image = F.pad(image, (1, 1, 1, 1), mode="replicate")

    # Apply convolution
    output = F.conv2d(image, kernel)

    # Normalize output range
    output = output.abs().clamp(0, 1)

    return output.squeeze(0)
