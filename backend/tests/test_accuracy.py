
import torch

from backend.core.cpu_engine import (
    process_cpu,
    configure_cpu
)

from backend.core.gpu_engine import process_gpu


def test_operations():

    configure_cpu()

    if not torch.cuda.is_available():
        raise RuntimeError("CUDA GPU is unavailable")

    print("GPU:", torch.cuda.get_device_name(0))

    # Generate a sample RGB image tensor
    torch.manual_seed(42)
    image = torch.rand(3, 1080, 1920)

    operations = [
        "grayscale",
        "resize",
        "edge"
    ]

    for operation in operations:

        print(f"\nOperation: {operation}")

        cpu_output = process_cpu(
            image,
            operation
        )

        gpu_output = process_gpu(
            image,
            operation
        )

        gpu_output = gpu_output.cpu()

        matched = torch.allclose(
            cpu_output,
            gpu_output,
            atol=1e-4,
            rtol=1e-4
        )

        print("CPU shape:", cpu_output.shape)
        print("GPU shape:", gpu_output.shape)
        print("Outputs matched:", matched)

        assert matched, f"{operation} test failed"

    print("\nAll operations tested successfully!")


if __name__ == "__main__":
    test_operations()
