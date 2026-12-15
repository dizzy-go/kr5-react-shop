import { Search } from 'lucide-react';
import { InputAdornment, MenuItem, TextField } from '@mui/material';
import { categories } from '../utils/shop';

export const initialFilters = { query: '', category: '', sort: '' };

export default function CatalogControls({ filters, onChange, fixedCategory }) {
  return <div className="catalog-controls">
    <TextField fullWidth size="small" label="Поиск по названию" value={filters.query}
      onChange={(event) => onChange('query', event.target.value)}
      slotProps={{ input: { startAdornment: <InputAdornment position="start"><Search size={17} /></InputAdornment> } }} />
    {!fixedCategory && <TextField select size="small" label="Категория" value={filters.category || 'all'}
      onChange={(event) => onChange('category', event.target.value === 'all' ? '' : event.target.value)}>
      <MenuItem value="all">Все категории</MenuItem>
      {Object.entries(categories).map(([id, category]) => <MenuItem value={id} key={id}>{category.title}</MenuItem>)}
    </TextField>}
    <TextField select size="small" label="Сортировка" value={filters.sort || 'default'}
      onChange={(event) => onChange('sort', event.target.value === 'default' ? '' : event.target.value)}>
      <MenuItem value="default">По умолчанию</MenuItem>
      <MenuItem value="price-asc">Сначала дешевле</MenuItem>
      <MenuItem value="price-desc">Сначала дороже</MenuItem>
      <MenuItem value="title">По названию</MenuItem>
      <MenuItem value="rating">По рейтингу</MenuItem>
    </TextField>
  </div>;
}
