import { FilterContainer } from '@/components/ui/filters/filter-container';
import type { Filter, FilterConfig } from '@/types/filters';
import React from 'react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { type ScheduleEvent } from '@/types/api';
import { IconAdjustments } from '@tabler/icons-react';
import { useState } from 'react';

const scheduleFilterConfigs: FilterConfig<ScheduleEvent>[] = [
  {
    field: 'title',
    label: 'Título',
    type: 'text',
  },
  {
    field: 'location',
    label: 'Local',
    type: 'text',
  },
];

interface ScheduleFiltersProps {
  onFiltersChange: (filters: string) => void;
  initialFilters?: Filter;
}

export const ScheduleFilters: React.FC<ScheduleFiltersProps> = ({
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
          <FilterContainer<ScheduleEvent>
            configs={scheduleFilterConfigs}
            onFiltersChange={handleFiltersChange}
            defaultFilters={initialFilters}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};
