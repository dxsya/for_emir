import { Tile, CartItem } from '@/types';

export const GRID_SIZE = 6;

export const SHIPPING_THRESHOLD = 500;
export const SHIPPING_COST = 25;

export const TILES: Tile[] = [
  {
    id: 'ocean-wave',
    name: 'Ocean Wave',
    price: 28,
    color: '#4A90D9',
    pattern: 'wave',
  },
  {
    id: 'forest-fern',
    name: 'Forest Fern',
    price: 30,
    color: '#5B8C5A',
    pattern: 'fern',
  },
  {
    id: 'terracotta-dot',
    name: 'Terracotta Dot',
    price: 26,
    color: '#C67B5C',
    pattern: 'dot',
  },
  {
    id: 'yellow-star',
    name: 'Yellow Star',
    price: 29,
    color: '#E8B84B',
    pattern: 'star',
  },
];

export const INITIAL_CART_ITEMS: CartItem[] = [
  { tile: TILES[0], quantity: 150 },
  { tile: TILES[1], quantity: 75 },
  { tile: TILES[2], quantity: 200 },
  { tile: TILES[3], quantity: 50 },
];

export const TILE_MAP = new Map(TILES.map((t) => [t.id, t]));
