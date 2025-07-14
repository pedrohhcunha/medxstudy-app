import React, { useState } from 'react';
import { IconAdjustments } from '@tabler/icons-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { FilterContainer } from '@/components/ui/filters/filter-container';
import type { FilterConfig, Filter } from '@/types/filters';
import type { Movie } from '@/types/api';
import { getUsers } from '@/features/users/api/get-users';
import { getUser } from '@/features/users/api/get-user';

const movieFilterConfigs: FilterConfig<Movie>[] = [
  {
    field: 'name',
    label: 'Nome',
    type: 'text',
  },
  {
    field: 'movieGenre',
    label: 'Gênero',
    type: 'select',
    options: [
      { label: 'Ação', value: 'Action' },
      { label: 'Aventura', value: 'Adventure' },
      { label: 'Animação', value: 'Animation' },
      { label: 'Comédia', value: 'Comedy' },
      { label: 'Romance', value: 'Romance' },
      { label: 'Ficção científica', value: 'Science Fiction' },
    ],
  },
  {
    field: 'releaseDate',
    label: 'Data de lançamento',
    type: 'date',
  },
  {
    field: 'director',
    label: 'Diretor',
    type: 'query-select',
    querySelect: {
      queryKeyBase: ['directors'],
      fetchFunction: async (search) => {
        const response = await getUsers({ search });
        return response.data;
      },
      fetchItemFunction: async (id) => getUser({ userId: id }),
      valueAccessor: (director) => director._id,
      labelAccessor: (director) => director.fullName,
      placeholder: 'Buscar diretor...',
      selectPlaceholder: 'Selecionar diretor...',
    },
  },
];

interface MovieFiltersProps {
  onFiltersChange: (filters: string) => void;
  initialFilters?: Filter;
}

export const MovieFilters: React.FC<MovieFiltersProps> = ({
  onFiltersChange,
  initialFilters,
}) => {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const handleFiltersChange = (newFilters: string) => {
    onFiltersChange(newFilters);
    setIsFiltersOpen(false);
  };

  return (
    <Dialog open={isFiltersOpen} onOpenChange={setIsFiltersOpen}>
      <DialogTrigger asChild>
        <Button
          variant='outline'
          size='sm'
          icon={<IconAdjustments className='size-4' />}
        >
          Filtros
        </Button>
      </DialogTrigger>
      <DialogContent className='sm:max-w-[800px]'>
        <DialogHeader>
          <DialogTitle>Filtros</DialogTitle>
        </DialogHeader>
        <div className='py-4'>
          <FilterContainer<Movie>
            configs={movieFilterConfigs}
            onFiltersChange={handleFiltersChange}
            defaultFilters={initialFilters}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};
