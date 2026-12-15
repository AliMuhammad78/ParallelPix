import platform

import psutil
import torch


def to_gb(value):
    return round(value / (1024 ** 3), 2)


def get_cpu_name():
    try:
        with open("/proc/cpuinfo", "r") as file:
            for line in file:
                if line.startswith("model name"):
                    return line.split(":", 1)[1].strip()
    except OSError:
        pass

    return platform.processor() or "Unknown CPU"


def get_cpu_info():
    return {
        "name": get_cpu_name(),
        "physical_cores": psutil.cpu_count(logical=False),
        "logical_cores": psutil.cpu_count(logical=True),
        "threads_used": torch.get_num_threads(),
        "usage_percent": psutil.cpu_percent(interval=0.1),
        "architecture": platform.machine()
    }


def get_ram_info():
    ram = psutil.virtual_memory()

    return {
        "total_gb": to_gb(ram.total),
        "used_gb": to_gb(ram.used),
        "available_gb": to_gb(ram.available),
        "usage_percent": ram.percent
    }


def get_gpu_info():

    if not torch.cuda.is_available():
        return {
            "available": False,
            "name": None
        }

    properties = torch.cuda.get_device_properties(0)

    free_memory, total_memory = torch.cuda.mem_get_info(0)

    used_memory = total_memory - free_memory

    return {
        "available": True,
        "name": properties.name,
        "device_count": torch.cuda.device_count(),

        "cuda_version": torch.version.cuda,
        "cudnn_version": torch.backends.cudnn.version(),

        "compute_capability": (
            f"{properties.major}.{properties.minor}"
        ),

        "multiprocessors": properties.multi_processor_count,

        "total_vram_gb": to_gb(total_memory),
        "used_vram_gb": to_gb(used_memory),
        "free_vram_gb": to_gb(free_memory),

        "vram_usage_percent": round(
            used_memory / total_memory * 100, 2
        ),

        "pytorch_allocated_gb": to_gb(
            torch.cuda.memory_allocated(0)
        ),

        "pytorch_reserved_gb": to_gb(
            torch.cuda.memory_reserved(0)
        )
    }


def get_hardware_info():
    return {
        "system": {
            "os": platform.system(),
            "os_release": platform.release(),
            "python_version": platform.python_version(),
            "pytorch_version": str(torch.__version__),
            "is_wsl": "microsoft" in platform.release().lower()
        },

        "cpu": get_cpu_info(),
        "ram": get_ram_info(),
        "gpu": get_gpu_info()
    }