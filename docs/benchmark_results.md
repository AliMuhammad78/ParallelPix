# Performance Benchmark Results

## Testing Environment

| Component | Specification |
|---|---|
| CPU | Intel Core i7-13620H |
| GPU | NVIDIA GeForce RTX 5050 Laptop GPU |
| VRAM | 8 GB |
| Python | 3.11.18 |
| PyTorch | 2.15.0+cu132 |
| CUDA | 13.2 |
| cuDNN | 9.26.0 |
| Platform | Windows 11 / WSL2 Ubuntu |

## Benchmark Methodology

- Single-threaded CPU baseline
- Five warm-up executions
- Ten measured executions
- Median execution time
- CUDA synchronization for accurate timing
- Separate GPU computation and transfer-inclusive timing
- Numerical output validation

## Supported Resolutions

| Resolution | Dimensions |
|---|---|
| 480p | 640 × 480 |
| 720p | 1280 × 720 |
| 1080p | 1920 × 1080 |
| 1440p | 2560 × 1440 |
| 4K | 3840 × 2160 |

## Sample Results

Earlier development measurements for a 1920 × 1080 input.

| Operation | CPU (ms) | GPU Compute (ms) | GPU Total (ms) | Compute Speedup | Total Speedup |
|---|---:|---:|---:|---:|---:|
| Grayscale | 5.5824 | 8.6659 | 32.4182 | 0.64x | 0.17x |
| Resizing | 7.5495 | 1.2590 | 21.3503 | 6.00x | 0.35x |
| Edge Detection | 51.8769 | 14.2572 | 36.7142 | 3.64x | 1.41x |

## Performance Metrics

### Speedup

CPU execution time divided by GPU execution time.

### Throughput

Input megapixels processed per second.

### Time Reduction

Percentage reduction in execution time compared
with the CPU baseline.

### Transfer Overhead

Additional cost associated with moving data between
system memory and GPU memory.

## Key Findings

- GPU acceleration depends on the operation and workload.
- Memory transfer overhead can reduce overall speedup.
- Computationally intensive operations can benefit
  significantly from parallel GPU execution.
- CPUs may be faster for smaller or simpler workloads.

## Limitations

These measurements represent a particular hardware
and software configuration.

Results are not guaranteed across different systems.
The CPU baseline uses one PyTorch intra-operation thread,
rather than fully optimized multi-threaded CPU execution.