# Tiles and LOD

Tiles live in a Morton-indexed quadtree pyramid. Each frame Earth culls by horizon and frustum, selects the level of detail for the camera, and resolves neighbors so that skirts hide cracks between tiles of different levels. Tile data is supplied through a tile source such as `MemoryTileSource`.
