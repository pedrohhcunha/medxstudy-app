import React from 'react';
import { FilterContainer } from '@/components/ui/filters/filter-container';
import type { FilterConfig, Filter } from '@/types/filters';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';
import type { Movie } from '@/types/api';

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
      { label: 'Ação', value: 'action' },
      { label: 'Comédia', value: 'comedy' },
      { label: 'Drama', value: 'drama' },
      { label: 'Terror', value: 'horror' },
    ],
  },
  {
    field: 'releaseDate',
    label: 'Data de lançamento',
    type: 'date',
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
  return (
    <div className='bg-card rounded-lg border mt-2 mb-4'>
      <Accordion type='single' collapsible defaultValue='filters'>
        <AccordionItem value='filters'>
          <AccordionTrigger className='font-semibold p-4 py-3 cursor-pointer flex items-center justify-between'>
            Filtros
          </AccordionTrigger>
          <AccordionContent className='p-4 pt-0'>
            <FilterContainer<Movie>
              configs={movieFilterConfigs}
              onFiltersChange={onFiltersChange}
              defaultFilters={initialFilters}
            />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};
