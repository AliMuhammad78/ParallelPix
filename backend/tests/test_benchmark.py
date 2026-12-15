import torch
import json

from backend.core.benchmark_engine import benchmark_image


def test_benchmark():

    if not torch.cuda.is_available():
        raise RuntimeError("CUDA GPU is unavailable")

    print("GPU:", torch.cuda.get_device_name(0))

    torch.manual_seed(42)

    # Generate a sample 1080p RGB image
    image = torch.rand(3, 1080, 1920)

    operations = [
        "grayscale",
        "resize",
        "edge"
    ]

    for operation in operations:

        print("\n" + "=" * 60)
        print(f"Benchmarking: {operation.upper()}")
        print("=" * 60)

        results = benchmark_image(
            image=image,
            operation=operation,
            width=512,
            height=512,
            warmup=5,
            runs=10
        )

        print(json.dumps(results, indent=4))

        assert results["validation"]["outputs_matched"], (
            f"{operation} output validation failed"
        )

        assert results["execution_time"]["cpu_ms"] > 0
        assert results["execution_time"]["gpu_ms"] > 0
        assert results["execution_time"]["gpu_total_ms"] > 0

    print("\nAll benchmarks completed successfully!")


if __name__ == "__main__":
    test_benchmark()