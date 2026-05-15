import { Container, Item, PackingService } from '3d-bin-packing-ts';

const cartons = [
  new Container('Packrift 10x6x6 carton', 10, 6, 6),
  new Container('Packrift 16x8x4 carton', 16, 8, 4),
  new Container('Packrift 20x14x6 carton', 20, 14, 6),
  new Container('Packrift 24x10x8 carton', 24, 10, 8),
  new Container('Packrift 40x20x20 carton', 40, 20, 20),
];

// Public fixture source:
// https://packrift.github.io/packaging-optimization-benchmark-corpus/cartonization-solver-fixtures.html
const ecommerceOrder = [
  new Item('demo-small-item', 7.5, 4.5, 3.5, 1),
  new Item('demo-flat-item', 15, 7, 2.5, 2),
  new Item('demo-long-item', 21, 8.5, 5, 1),
  new Item('demo-bulk-item', 18, 12, 5.5, 4),
];

const cartonResults = cartons.map((carton) => {
  const result = PackingService.packSingle(carton, ecommerceOrder);
  const packing = result.algorithmPackingResults[0];

  return {
    carton,
    isCompletePacked: packing.isCompletePacked,
    packedItems: packing.packedItems.length,
    unpackedItems: packing.unpackedItems.length,
    percentContainerVolumePacked: packing.percentContainerVolumePacked,
    percentItemVolumePacked: packing.percentItemVolumePacked,
  };
});

const firstCompleteCarton = cartonResults.find((result) => result.isCompletePacked);

if (!firstCompleteCarton) {
  throw new Error('Expected the Packrift ecommerce sample order to fit at least one carton.');
}

console.table(
  cartonResults.map((result) => ({
    carton: result.carton.id,
    complete: result.isCompletePacked,
    packedItems: result.packedItems,
    unpackedItems: result.unpackedItems,
    containerVolumePacked: `${result.percentContainerVolumePacked}%`,
    itemVolumePacked: `${result.percentItemVolumePacked}%`,
  })),
);

console.log(`Recommended carton: ${firstCompleteCarton.carton.id}`);
