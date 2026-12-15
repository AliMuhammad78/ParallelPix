from pathlib import Path
from io import BytesIO

import torch
import numpy as np
from PIL import Image


def load_image(source):
    if isinstance(source, bytes):
        source = BytesIO(source)

    with Image.open(source) as image:
        return image.convert("RGB")


def image_to_tensor(image):
    image = image.convert("RGB")

    array = np.array(image, dtype=np.float32) / 255.0

    tensor = torch.from_numpy(array)

    return tensor.permute(2, 0, 1).contiguous()


def tensor_to_image(tensor):
    tensor = tensor.detach().cpu().clamp(0, 1)

    array = (
        tensor * 255
    ).round().to(torch.uint8).numpy()

    # Grayscale image
    if array.shape[0] == 1:
        return Image.fromarray(array.squeeze(0))

    # RGB image
    array = array.transpose(1, 2, 0)

    return Image.fromarray(array)


def get_image_info(image, file_size=None):
    width, height = image.size

    return {
        "width": width,
        "height": height,
        "resolution": f"{width} x {height}",
        "channels": len(image.getbands()),
        "mode": image.mode,
        "total_pixels": width * height,
        "megapixels": round(
            (width * height) / 1_000_000, 2
        ),
        "file_size_bytes": file_size,
        "file_size_kb": (
            round(file_size / 1024, 2)
            if file_size is not None else None
        )
    }


def save_image(tensor, output_path):
    output_path = Path(output_path)

    output_path.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    image = tensor_to_image(tensor)
    image.save(output_path)

    return str(output_path)


def image_to_bytes(tensor, format="PNG"):
    image = tensor_to_image(tensor)

    buffer = BytesIO()
    image.save(buffer, format=format)

    return buffer.getvalue()