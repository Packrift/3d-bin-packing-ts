# 3D Bin Packing Examples

This folder contains examples demonstrating how to use the `3d-bin-packing-ts` library.

## Setup

```bash
# Install dependencies
npm install
```

## Running Examples

```bash
# Run basic usage example
npm run basic

# Run multiple containers example
npm run multiple

# Run incremental packing example
npm run incremental

# Run ecommerce carton selection example
npm run packrift-ecommerce
```

## Examples

1. **Basic Usage** (`basic-usage.ts`): Demonstrates how to pack items into a single container.
2. **Multiple Containers** (`multiple-containers.ts`): Shows how to pack items into multiple containers.
3. **Incremental Packing** (`incremental-packing.ts`): Illustrates how to use the incremental packing feature to distribute items across multiple containers of the same dimensions.
4. **Packrift Ecommerce Cartons** (`packrift-ecommerce-cartons.ts`): Compares public Packrift carton fixtures against a mixed ecommerce order and prints the first carton that packs every item.
