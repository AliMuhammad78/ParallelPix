# ParallelPix

### Parallel Image Processing using GPU Computing
   
![Python](https://img.shields.io/badge/Python-3.11-3776AB?logo=python&logoColor=white)
![PyTorch](https://img.shields.io/badge/PyTorch-2.15-EE4C2C?logo=pytorch&logoColor=white)
![CUDA](https://img.shields.io/badge/CUDA-13.2-76B900?logo=nvidia&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black) 
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

## Overview  
  
ParallelPix is an interactive GPU-accelerated image processing
platform that demonstrates the practical implementation of
parallel computing using PyTorch and NVIDIA CUDA.

The application performs image processing operations on both
CPU and GPU, compares their execution performance, and
provides interactive visualizations to explain fundamental
parallel computing concepts.

The project combines high-performance computing, image
processing, and modern full-stack web development.

## Application Screenshots

### Homepage

![Homepage](screenshots/home.jpg)

### Image Processing Lab

![Image Processing](screenshots/image-processing.jpg)

### CPU vs GPU Performance Analysis

![Performance Analysis](screenshots/performance-analysis.jpg)

### Batch Processing

![Batch Processing](screenshots/batch-processing.jpg)

### Multi-Resolution Benchmarking

![Benchmarks](screenshots/benchmarks.jpg)

### Interactive Computing Visualizations

| CPU vs GPU | CUDA Threads and Blocks |
|---|---|
| ![CPU GPU](screenshots/cpu-gpu-visualization.jpg) | ![CUDA](screenshots/cuda-threads-blocks.jpg) |

| Convolution | Memory Transfer |
|---|---|
| ![Convolution](screenshots/convolution.jpg) | ![Memory Transfer](screenshots/memory-transfer.jpg) |

### System Information

![System Information](screenshots/system-information.jpg)

### System Architecture

![Architecture](screenshots/architecture.jpg)

## Key Features

- Grayscale conversion
- Image resizing using bilinear interpolation
- Edge detection using a 3 × 3 Laplacian filter
- CPU and GPU performance comparison
- Batch processing for up to 10 images
- Multi-resolution benchmarking from 480p to 4K
- Interactive CPU and GPU execution simulations
- CUDA threads, blocks, and grids visualization
- Interactive convolution demonstration
- CPU and GPU memory transfer simulation
- System hardware and software information
- Downloadable processed images
- CSV and JSON benchmark reports
- System architecture visualization
- Responsive dark-themed user interface

## Image Processing Operations

| Operation | Implementation |
|---|---|
| Grayscale Conversion | Weighted RGB channel conversion |
| Image Resizing | Bilinear interpolation |
| Edge Detection | Fixed 3 × 3 Laplacian convolution |

The CPU and GPU implementations use the same processing
algorithms to support consistent performance comparisons.

Edge detection uses a predefined convolution filter and
does not require neural network training.

## Performance Metrics

ParallelPix provides the following performance metrics:

- CPU execution time
- GPU computation time
- GPU transfer-inclusive execution time
- Computational speedup
- Transfer-inclusive speedup
- Processing throughput (MP/s)
- Percentage time reduction
- Memory transfer overhead
- Output validation
- Maximum numerical difference

### Performance Formulas

```text
Speedup = CPU Time / GPU Time

Throughput = Input Megapixels / Execution Time (seconds)

Time Reduction (%) = ((CPU Time - GPU Time) / CPU Time) × 100
```

## Benchmarking

The benchmarking module evaluates image processing
performance across five input resolutions.

| Resolution | Dimensions |
|---|---|
| 480p | 640 × 480 |
| 720p | 1280 × 720 |
| 1080p | 1920 × 1080 |
| 1440p | 2560 × 1440 |
| 4K | 3840 × 2160 |

### Benchmark Configuration

- CPU baseline: Single-threaded PyTorch execution
- Warm-up runs: 5
- Measured runs: 10
- Reported statistic: Median execution time
- Input source: Reproducible synthetic image tensors
- Numerical output validation

GPU computation and memory transfer costs are measured
separately to provide a more meaningful comparison.

## Sample Performance Results

Example measurements recorded during project development
using a 1920 × 1080 input image.

| Operation | CPU (ms) | GPU Compute (ms) | GPU Total (ms) |
|---|---:|---:|---:|
| Grayscale | 5.5824 | 8.6659 | 32.4182 |
| Resizing | 7.5495 | 1.2590 | 21.3503 |
| Edge Detection | 51.8769 | 14.2572 | 36.7142 |

GPU Total includes input and output memory transfers.

Results demonstrate that GPU acceleration depends on the
operation, workload, hardware, and memory transfer overhead.

These are sample measurements against a single-threaded
CPU baseline and do not represent guaranteed speedups.

## Technology Stack

### Frontend

- React.js
- Vite
- Tailwind CSS
- Framer Motion
- Recharts
- Axios
- React Router
- Lucide Icons

### Backend

- Python
- FastAPI
- Uvicorn
- REST APIs

### Parallel Computing

- PyTorch
- NVIDIA CUDA
- cuDNN

### Image Processing and System Utilities

- NumPy
- Pillow
- psutil

## System Architecture

```mermaid
flowchart TD
    A[React Frontend] --> B[FastAPI Backend]
    B --> C[Image Validation]
    C --> D[Tensor Conversion]
    D --> E[CPU Processing]
    D --> F[GPU Processing]
    E --> G[Performance Evaluation]
    F --> G
    G --> H[Output Validation]
    H --> I[Processed Images and Metrics]
    I --> A
```

## Project Structure

```text
ParallelPix/
├── backend/
│   ├── core/
│   ├── routes/
│   ├── tests/
│   ├── utils/
│   ├── config.py
│   ├── main.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   ├── package.json
│   └── vite.config.js
├── data/
├── outputs/
├── docs/
├── environment.yml
├── .gitignore
└── README.md
```

The data and output directories are created automatically
by the backend and excluded from version control.

## Installation and Setup

### Prerequisites

- Python 3.11
- Conda
- Node.js 22.12+ (22 LTS or compatible newer version)
- npm
- NVIDIA GPU and compatible drivers for CUDA acceleration

CPU processing is available without a CUDA-enabled GPU.

### 1. Clone the Repository

Clone this repository using GitHub's Code button,
then navigate to the ParallelPix project directory.

### 2. Create the Python Environment

```bash
conda env create -f environment.yml
conda activate parallelpix
```

### 3. Install PyTorch

Install a compatible PyTorch build for your operating
system, GPU, and supported CUDA version.

Official installation guide:

https://pytorch.org/get-started/locally/

The project was tested using PyTorch 2.15.0+cu132.

### 4. Install Backend Dependencies

```bash
python -m pip install -r backend/requirements.txt
```

### 5. Verify CUDA Availability

```bash
python -c "import torch; print(torch.cuda.is_available())"
```

### 6. Start the Backend

Run from the project root:

```bash
uvicorn backend.main:app --host 127.0.0.1 --port 8000
```

#### WSL/Linux cuDNN Troubleshooting

If GPU convolution fails because NVIDIA runtime libraries
cannot be loaded, configure their library paths before
starting the backend.

For a Conda Python 3.11 environment with pip-installed
NVIDIA libraries:

```bash
export LD_LIBRARY_PATH="$(find "$CONDA_PREFIX/lib/python3.11/site-packages/nvidia" -type d -name lib | paste -sd:):$CONDA_PREFIX/lib:${LD_LIBRARY_PATH:-}"
```

Restart the backend after executing the command.

### 7. Install and Start the Frontend

Open a separate terminal:

```bash
cd frontend
npm ci
npm run dev
```

### 8. Open the Application

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8000 |
| API Documentation | http://localhost:8000/docs |

## Application Limits

- Supported formats: JPG, JPEG, PNG
- Maximum image file size: 20 MB
- Maximum input pixel count: 8,294,400
- Maximum batch size: 10 images

## Tested Environment

| Component | Configuration |
|---|---|
| Operating System | Windows 11 with WSL2 Ubuntu |
| CPU | Intel Core i7-13620H |
| GPU | NVIDIA GeForce RTX 5050 Laptop GPU |
| GPU Memory | 8 GB |
| Python | 3.11.18 |
| PyTorch | 2.15.0+cu132 |
| CUDA | 13.2 |
| cuDNN | 9.26.0 |
| Node.js | 26.14.0 |
| npm | 11.21.3 |

## Project Scope

ParallelPix focuses on parallel image processing on a
single machine using CPU and GPU computing.

Interactive execution visualizations are educational
simulations. Actual performance measurements are obtained
through the Processing Lab and Benchmarking modules.

CUDA kernel execution is managed internally by PyTorch.

## Future Improvements

- Additional image processing operations
- Multi-threaded CPU performance comparison
- Custom CUDA kernel implementation
- Concurrent batch image processing
- Multi-GPU support
- Real-time video processing

## Academic Background

Developed as a semester group project for the Parallel
and Distributed Computing course.

University of Gujrat
Department of Computer Science

## Project Team

- Muhammad Ali
- Uzair Ali
- Shayan Ashfaq
- Zain Ali

---

ParallelPix — Image Processing. Powered by Parallelism.
