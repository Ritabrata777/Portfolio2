# POLARIS-ICE

Convert Chandrayaan-2 DFSAR radar strips and LDEM elevation data into lunar south-pole water-ice masks, ranked landing sites, and A* rover traverses.

[GitHub](https://github.com/Ritabrata777)

## Problem

Selecting a lunar landing zone or rover path without reliable ice-probability and terrain hazard maps risks landing in steep, shadowed, or barren terrain.

Mission planners and planetary-science analysts (built for Bharatiya Antariksh Hackathon PS-08) who need transparent, physics-driven site selection.

## What I built

A geospatial radar-and-terrain analysis pipeline generating ice probability maps, ranked candidate landing sites, and hazard-aware rover routes.

- Ingestion pipeline for DFSAR Circular Polarization Ratio (CPR) strips and LDEM elevation GeoTIFFs.
- Physics-based thresholding combining CPR, surface slope, and illumination/shadowing into water-ice masks without ML training.
- Candidate landing-site scorer ranking zones by ice richness, flatness, and sunlight availability with explicit reasons.
- `A*` path planner connecting high-value targets while avoiding steep slopes and hazards, exported as an HTML report with maps and metrics.

## Architecture & implementation

- **Geospatial Processing** · Python, Rasterio / GDAL, NumPy, and SciPy align multi-layer GeoTIFF grids and compute slope and terrain masks.
- **Planning & Reporting** · Deterministic physics rules generate candidate scores, `A*` computes safe traverse paths, and Matplotlib outputs visual maps into a shareable HTML report.

## Challenges & tradeoffs

- **Physics rules vs. black-box ML** · Labeled ground-truth lunar ice datasets are scarce; deterministic CPR + slope + shadow thresholds avoid overfitting and keep every landing-site score explainable.
- **Ice richness vs. rover traversability** · The highest-ice craters often have steep, permanently shadowed walls; weighted site scoring and `A*` slope penalties balance science return against safety.

## Stack

- **Core & Geospatial** · Python, NumPy, SciPy, Rasterio / GDAL, Matplotlib
- **Inputs & Algorithms** · Chandrayaan-2 DFSAR CPR, LDEM GeoTIFF, A* path planning
