import React from 'react';
import { FilterContainer } from '@/components/ui/filters/filter-container';
import type { FilterConfig, Filter } from '@/types/filters';

import { type User, Role } from '@/types/api';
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
import { getRoleLabel } from '@/lib/utils';
const nonStudentRoles = [Role.ADMINISTRATOR, Role.USER];
const userFilterConfigs: FilterConfig<User>[] = [
  {
    field: 'fullName',
    label: 'Nome',
    type: 'text',
  },
  {
    field: 'email',
    label: 'Email',
    type: 'text',
  },
  {
    field: 'role',
    label: 'Cargo',
    type: 'select',
    options: nonStudentRoles.map((role) => ({
      label: getRoleLabel(role),
      value: role,
    })),
  },
];

interface UserFiltersProps {
  onFiltersChange: (filters: string) => void;
  initialFilters?: Filter;
}

export const UserFilters: React.FC<UserFiltersProps> = ({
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
          <FilterContainer<User>
            configs={userFilterConfigs}
            onFiltersChange={handleFiltersChange}
            defaultFilters={initialFilters}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};
