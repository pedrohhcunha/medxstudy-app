import React from 'react';
import { FilterContainer } from '@/components/ui/filters/filter-container';
import type { FilterConfig, Filter } from '@/types/filters';

import { type ChatSession } from '@/types/api';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { IconAdjustments } from '@tabler/icons-react';
import { useState } from 'react';

const chatFilterConfigs: FilterConfig<ChatSession>[] = [
  {
    field: 'title',
    label: 'Título',
    type: 'text',
  },
];

interface ChatFiltersProps {
  onFiltersChange: (filters: string) => void;
  initialFilters?: Filter;
}

export const ChatFilters: React.FC<ChatFiltersProps> = ({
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
          <FilterContainer<ChatSession>
            configs={chatFilterConfigs}
            onFiltersChange={handleFiltersChange}
            defaultFilters={initialFilters}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};
