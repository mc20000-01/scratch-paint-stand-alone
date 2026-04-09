import paper from '@turbowarp/paper';

const DEFAULT_GRID_SIZE = 10;

let enabled = false;
let gridSize = DEFAULT_GRID_SIZE;

const clampGridSize = size => Math.max(2, Math.min(128, size));

const toStep = size => clampGridSize(Math.round(size));

const snapValue = value => Math.round(value / gridSize) * gridSize;

const snapPointToGrid = point => new paper.Point(
    snapValue(point.x),
    snapValue(point.y)
);

const setGridSnappingEnabled = isEnabled => {
    enabled = Boolean(isEnabled);
};

const toggleGridSnappingEnabled = () => {
    enabled = !enabled;
    return enabled;
};

const getGridSnappingEnabled = () => enabled;

const setGridSnappingSize = size => {
    gridSize = toStep(size);
    return gridSize;
};

const cycleGridSnappingSize = () => {
    const sizes = [4, 8, 10, 16, 20, 32, 40];
    const idx = sizes.indexOf(gridSize);
    gridSize = sizes[(idx + 1) % sizes.length];
    return gridSize;
};

const getGridSnappingSize = () => gridSize;

const maybeSnapPointToGrid = point => (enabled ? snapPointToGrid(point) : point);

const maybeSnapFromOrigin = (origin, target) => {
    if (!enabled) return target;
    const snapped = snapPointToGrid(target);
    return origin.add(snapped.subtract(origin));
};

export {
    DEFAULT_GRID_SIZE,
    cycleGridSnappingSize,
    getGridSnappingEnabled,
    getGridSnappingSize,
    maybeSnapFromOrigin,
    maybeSnapPointToGrid,
    setGridSnappingEnabled,
    setGridSnappingSize,
    toggleGridSnappingEnabled
};
