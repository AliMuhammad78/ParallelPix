# System Architecture

## Overview

ParallelPix follows a client-server architecture consisting
of a React frontend, FastAPI backend, and PyTorch-based
CPU and GPU processing engines.

## Application Workflow

```mermaid
flowchart TD
    A[User Interface - React] --> B[REST API - FastAPI]
    B --> C[Image Validation]
    C --> D[Image to Tensor Conversion]
    D --> E[CPU Engine]
    D --> F[GPU Engine]
    E --> G[Performance Measurement]
    F --> G
    G --> H[Output Validation]
    H --> I[Processed Images and Metrics]
    I --> A
```

## Frontend

The frontend provides:

- Image Processing Lab
- Batch Processing
- Performance Benchmarks
- Interactive Computing Visualizations
- System Information
- System Architecture
- Project Information

## Backend

The backend handles:

- Image upload and validation
- Tensor conversion
- CPU and GPU execution
- Performance measurement
- Hardware information retrieval
- Image storage and report generation

## Processing Engines

### CPU Engine

Uses PyTorch with a single-threaded CPU baseline.

### GPU Engine

Uses CUDA-enabled PyTorch operations for parallel
image processing on compatible NVIDIA GPUs.

### Convolution Engine

Applies a predefined 3 × 3 Laplacian filter for
edge detection without neural network training.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/health | Backend health status |
| POST | /api/processing/ | Single image processing |
| POST | /api/batch/ | Batch image processing |
| POST | /api/benchmark/ | Performance benchmarking |
| POST | /api/benchmark/report/ | Report generation |
| GET | /api/hardware/ | Hardware information |

## Data Storage

Uploaded images, processed images, and generated reports
are stored locally. The application does not require
a database.

## Parallel Computing Scope

ParallelPix performs parallel computation on a single
machine. CUDA kernel execution is managed by PyTorch.

Interactive computing visualizations are educational
simulations rather than direct GPU execution traces.