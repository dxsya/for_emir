import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { GridCell } from '@/types';
import { GRID_SIZE } from '@/constants/tiles';

interface GridState {
  cells: GridCell[][];
  selectedTileId: string | null;
}

const createEmptyGrid = (): GridCell[][] =>
  Array.from({ length: GRID_SIZE }, () => Array.from({ length: GRID_SIZE }, () => null));

const initialState: GridState = {
  cells: createEmptyGrid(),
  selectedTileId: null,
};

export const gridSlice = createSlice({
  name: 'grid',
  initialState,
  reducers: {
    selectTile: (state, action: PayloadAction<string | null>) => {
      state.selectedTileId = action.payload;
    },
    placeTile: (state, action: PayloadAction<{ row: number; col: number }>) => {
      const { row, col } = action.payload;
      if (state.selectedTileId && row >= 0 && row < GRID_SIZE && col >= 0 && col < GRID_SIZE) {
        state.cells[row][col] = state.selectedTileId;
      }
    },
    removeTileFromGrid: (state, action: PayloadAction<{ row: number; col: number }>) => {
      const { row, col } = action.payload;
      if (row >= 0 && row < GRID_SIZE && col >= 0 && col < GRID_SIZE) {
        state.cells[row][col] = null;
      }
    },
    clearGrid: (state) => {
      state.cells = createEmptyGrid();
    },
  },
});

export const { selectTile, placeTile, removeTileFromGrid, clearGrid } = gridSlice.actions;

export const selectGridCells = (state: { grid: GridState }) => state.grid.cells;
export const selectSelectedTileId = (state: { grid: GridState }) => state.grid.selectedTileId;

export default gridSlice.reducer;
