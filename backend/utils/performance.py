from time import perf_counter
from statistics import median

import torch


def synchronize(device):
    if torch.device(device).type == "cuda":
        torch.cuda.synchronize(device)


def measure_execution(
    function,
    device="cpu",
    warmup=5,
    runs=10
):
    # Warm-up runs
    for _ in range(warmup):
        function()

    synchronize(device)

    execution_times = []

    # Actual benchmark runs
    for _ in range(runs):

        synchronize(device)

        start = perf_counter()

        function()

        synchronize(device)

        end = perf_counter()

        execution_times.append(
            (end - start) * 1000
        )

    return median(execution_times)


def calculate_speedup(cpu_time, gpu_time):
    return cpu_time / gpu_time


def calculate_throughput(pixels, time_ms):
    # Megapixels per second
    return (pixels / (time_ms / 1000)) / 1_000_000


def calculate_time_reduction(cpu_time, gpu_time):
    return ((cpu_time - gpu_time) / cpu_time) * 100