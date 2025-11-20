import React from 'react';
import { FilterContainer } from '@/components/ui/filters/filter-container';
import type { FilterConfig, Filter } from '@/types/filters';

import { type Student } from '@/types/api';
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
import { BRAZILIAN_STATES } from '@/lib/states';

const studentFilterConfigs: FilterConfig<Student>[] = [
  {
    field: 'userId.fullName' as keyof Student,
    label: 'Nome',
    type: 'text',
  },
  {
    field: 'userId.email' as keyof Student,
    label: 'Email',
    type: 'text',
  },
  {
    field: 'university',
    label: 'Universidade',
    type: 'text',
  },
  {
    field: 'phone',
    label: 'Telefone',
    type: 'text',
  },
  {
    field: 'state',
    label: 'Estado',
    type: 'select',
    options: BRAZILIAN_STATES,
  },
  {
    field: 'createdAt',
    label: 'Data de criação',
    type: 'date',
  },
];

interface StudentFiltersProps {
  onFiltersChange: (filters: string) => void;
  initialFilters?: Filter;
}

export const StudentFilters: React.FC<StudentFiltersProps> = ({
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
          <FilterContainer<Student>
            configs={studentFilterConfigs}
            onFiltersChange={handleFiltersChange}
            defaultFilters={initialFilters}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};
