import csv
import json

from io import StringIO


def generate_json_report(results):

    return json.dumps(results, indent=4)


def generate_csv_report(results):

    if isinstance(results, dict):
        results = [results]

    buffer = StringIO()

    writer = csv.writer(buffer)

    writer.writerow([
        "Operation",
        "Image Width",
        "Image Height",
        "Total Pixels",
        "CPU Time (ms)",
        "GPU Computation Time (ms)",
        "GPU Total Time (ms)",
        "Computation Speedup",
        "End-to-End Speedup",
        "CPU Throughput (MP/s)",
        "GPU Throughput (MP/s)",
        "GPU Total Throughput (MP/s)",
        "Computation Time Reduction (%)",
        "End-to-End Time Reduction (%)",
        "Outputs Matched",
        "Maximum Output Difference",
        "GPU",
        "CPU Threads",
        "CUDA Version",
        "Warmup Runs",
        "Benchmark Runs"
    ])

    for result in results:

        info = result["image_info"]
        times = result["execution_time"]
        speedup = result["speedup"]
        throughput = result["throughput"]
        reduction = result["time_reduction"]
        validation = result["validation"]
        hardware = result["hardware"]
        config = result["benchmark_config"]

        writer.writerow([
            result["operation"],
            info["width"],
            info["height"],
            info["total_pixels"],
            times["cpu_ms"],
            times["gpu_ms"],
            times["gpu_total_ms"],
            speedup["computation"],
            speedup["end_to_end"],
            throughput["cpu_mpps"],
            throughput["gpu_mpps"],
            throughput["gpu_total_mpps"],
            reduction["computation_percent"],
            reduction["end_to_end_percent"],
            validation["outputs_matched"],
            validation["max_difference"],
            hardware["gpu"],
            hardware["cpu_threads"],
            hardware["cuda_version"],
            config["warmup_runs"],
            config["benchmark_runs"]
        ])

    return buffer.getvalue()