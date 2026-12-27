# NAFNet-SR

Jointly denoise, deblur, and `4x` super-resolve semiconductor SEM micrographs without paired clean ground-truth scans, achieving `34.30 dB` PSNR.

[GitHub](https://github.com/Ritabrata777/NAFNet-SR)

## Problem

High-throughput scanning electron microscope (SEM) imaging introduces blur and sensor grain, while re-scanning wafers at higher dwell times slows inspection.

Semiconductor fab and metrology engineers (built for KLA Hackathon `INCUBIT-KLA-PS01`) who need cleaner, higher-resolution micrographs from existing captures.

## What I built

An end-to-end restoration pipeline and interactive Gradio tool trained with on-the-fly synthetic degradation.

- On-the-fly degradation generator synthesizing blur, noise, and downsampling during training so paired clean captures are not required.
- NAFNet architecture trained jointly for denoising, deblurring, and `4x` super-resolution using Charbonnier loss and Automatic Mixed Precision (AMP).
- Gradio web interface accepting an uploaded SEM frame and displaying the restored image with a side-by-side comparison.
- Measured restoration quality reaching `34.30 dB` PSNR against a `30.57 dB` bicubic baseline.

## Architecture & implementation

- **Model & Training** · PyTorch with CUDA and AMP trains NAFNet with Charbonnier loss for stable convergence across fine edge structures.
- **Data Pipeline** · OpenCV, NumPy, and Pillow synthesize realistic blur/noise/downsampling pairs dynamically during training.
- **Interface** · Gradio app exposes single-click upload and visual side-by-side inspection for fab engineers.

## Challenges & tradeoffs

- **Lack of paired clean SEM scans** · Capturing perfectly aligned clean/noisy wafer pairs is impractical; generating synthetic degradations on the fly avoids dataset memorization while teaching the model to invert realistic noise and blur.
- **Sharpness vs. hallucination** · GAN losses can invent fake wafer features; training NAFNet with Charbonnier loss prioritizes faithful structural recovery (`34.30 dB` PSNR) over synthetic texture.

## Stack

- **ML & Training** · Python, PyTorch (CUDA, AMP), NAFNet, Charbonnier loss
- **Imaging & UI** · OpenCV, NumPy, Pillow, Gradio
