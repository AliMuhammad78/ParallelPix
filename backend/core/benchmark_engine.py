
import torch

from .cpu_engine import process_cpu, configure_cpu
from .image_operations import process_image

from ..utils.performance import (
    measure_execution,
    calculate_speedup,
    calculate_throughput,
    calculate_time_reduction
)


def benchmark_image(
    image,
    operation,
    width=512,
    height=512,
    warmup=5,
    runs=10
):

    if not torch.cuda.is_available():
        raise RuntimeError("CUDA GPU is unavailable")

    configure_cpu()

    # Keep original image in CPU memory
    image = image.cpu()

    channels, img_height, img_width = image.shape
    pixels = img_height * img_width

    # ================= CPU BENCHMARK =================

    def cpu_task():
        return process_cpu(
            image, operation, width, height
        )

    cpu_time = measure_execution(
        cpu_task,
        device="cpu",
        warmup=warmup,
        runs=runs
    )

    # ================= GPU COMPUTATION =================

    # Transfer image before timing
    gpu_image = image.to("cuda")

    def gpu_task():
        return process_image(
            gpu_image, operation, width, height
        )

    gpu_time = measure_execution(
        gpu_task,
        device="cuda",
        warmup=warmup,
        runs=runs
    )

    # ================= GPU TOTAL TIME =================

    def gpu_total_task():

        # RAM to VRAM
        input_tensor = image.to("cuda")

        # GPU computation
        output = process_image(
            input_tensor,
            operation,
            width,
            height
        )

        # VRAM to RAM
        return output.cpu()

    gpu_total_time = measure_execution(
        gpu_total_task,
        device="cuda",
        warmup=warmup,
        runs=runs
    )

    # ================= OUTPUT VALIDATION =================

    cpu_output = cpu_task()
    gpu_output = gpu_task().cpu()

    outputs_matched = torch.allclose(
        cpu_output,
        gpu_output,
        atol=1e-4,
        rtol=1e-4
    )

    max_difference = (
        cpu_output - gpu_output
    ).abs().max().item()

    # ================= PERFORMANCE METRICS =================

    results = {
        "operation": operation,

        "image_info": {
            "width": img_width,
            "height": img_height,
            "channels": channels,
            "total_pixels": pixels
        },

        "execution_time": {
            "cpu_ms": round(cpu_time, 4),
            "gpu_ms": round(gpu_time, 4),
            "gpu_total_ms": round(gpu_total_time, 4)
        },

        "speedup": {
            "computation": round(
                calculate_speedup(cpu_time, gpu_time), 4
            ),
            "end_to_end": round(
                calculate_speedup(
                    cpu_time, gpu_total_time
                ), 4
            )
        },

        "throughput": {
            "cpu_mpps": round(
                calculate_throughput(pixels, cpu_time), 4
            ),
            "gpu_mpps": round(
                calculate_throughput(pixels, gpu_time), 4
            ),
            "gpu_total_mpps": round(
                calculate_throughput(
                    pixels, gpu_total_time
                ), 4
            )
        },

        "time_reduction": {
            "computation_percent": round(
                calculate_time_reduction(
                    cpu_time, gpu_time
                ), 4
            ),
            "end_to_end_percent": round(
                calculate_time_reduction(
                    cpu_time, gpu_total_time
                ), 4
            )
        },

        "validation": {
            "outputs_matched": outputs_matched,
            "max_difference": max_difference
        },

        "hardware": {
            "gpu": torch.cuda.get_device_name(0),
            "cpu_threads": torch.get_num_threads(),
            "cuda_version": torch.version.cuda
        },

        "benchmark_config": {
            "warmup_runs": warmup,
            "benchmark_runs": runs,
            "statistic": "median"
        }
    }

    return results
