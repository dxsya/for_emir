'use client';

import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  selectGridCells,
  selectSelectedTileId,
  selectTile,
  placeTile,
  removeTileFromGrid,
  clearGrid,
} from '@/store/gridSlice';
import { TILES, TILE_MAP } from '@/constants/tiles';
import TilePatternSvg from './TilePatternSvg';

const DesignTool = () => {
  const dispatch = useAppDispatch();
  const cells = useAppSelector(selectGridCells);
  const selectedTileId = useAppSelector(selectSelectedTileId);

  const handleCellClick = (row: number, col: number) => {
    if (cells[row][col]) {
      // If cell is filled, remove the tile
      dispatch(removeTileFromGrid({ row, col }));
    } else if (selectedTileId) {
      // If a tile is selected, place it
      dispatch(placeTile({ row, col }));
    }
  };

  return (
    <div className="rounded-xl bg-cream-dark p-5 shadow-sm border border-stone-200">
      {/* Header */}
      <div className="mb-2 text-center">
        <h3 className="text-sm font-bold uppercase tracking-wider text-stone-700">
          Visualize Your Order:
        </h3>
        <p className="text-[10px] text-stone-500 italic">
          Drag and drop tiles here to create patterns.
        </p>
      </div>

      <div className="flex gap-4">
        {/* 6x6 Grid */}
        <div className="flex-shrink-0">
          <div className="grid grid-cols-6 gap-[3px] rounded-lg border-2 border-stone-300 bg-stone-200 p-2">
            {cells.map((row, rowIdx) =>
              row.map((cell, colIdx) => {
                const tile = cell ? TILE_MAP.get(cell) : null;
                return (
                  <motion.button
                    key={`${rowIdx}-${colIdx}`}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => handleCellClick(rowIdx, colIdx)}
                    className={`flex h-[52px] w-[52px] items-center justify-center rounded transition-colors ${
                      cell
                        ? 'shadow-sm'
                        : selectedTileId
                          ? 'bg-cream hover:bg-stone-100 border border-dashed border-stone-400 cursor-pointer'
                          : 'bg-cream border border-stone-200'
                    }`}
                    title={tile ? `${tile.name} (click to remove)` : selectedTileId ? 'Click to place tile' : 'Select a tile first'}
                  >
                    {tile ? (
                      <TilePatternSvg pattern={tile.pattern} color={tile.color} size={48} className="rounded" />
                    ) : null}
                  </motion.button>
                );
              })
            )}
          </div>

          {/* Clear button */}
          <button
            onClick={() => dispatch(clearGrid())}
            className="mt-2 w-full text-[10px] font-medium text-stone-500 hover:text-stone-700 transition-colors uppercase tracking-wider text-center"
          >
            Clear All
          </button>
        </div>

        {/* Design Palette */}
        <div className="flex-shrink-0">
          <h4 className="mb-2 text-[10px] font-bold uppercase tracking-wider text-stone-600 text-center">
            Design Palette
          </h4>
          <div className="grid grid-cols-2 gap-[3px]">
            {TILES.map((tile) => (
              <motion.button
                key={tile.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  dispatch(selectTile(selectedTileId === tile.id ? null : tile.id))
                }
                className={`flex h-[52px] w-[52px] items-center justify-center rounded transition-all ${
                  selectedTileId === tile.id
                    ? 'ring-2 ring-stone-800 ring-offset-1'
                    : 'border border-stone-300 hover:border-stone-400'
                }`}
                title={tile.name}
              >
                <TilePatternSvg pattern={tile.pattern} color={tile.color} size={48} className="rounded" />
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignTool;
