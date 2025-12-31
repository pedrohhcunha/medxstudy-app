import type { FilterOperators, FilterValue } from '@/types/api';

type FilterConfig = {
  type: 'text' | 'number' | 'array' | 'boolean' | 'date';
  operator: keyof FilterOperators<FilterValue>;
  options?: string;
};

type FilterFieldConfig = Record<string, FilterConfig>;

/**
 * Transforms form values into filter operators format
 * @param values - The form values to transform
 * @param config - Configuration object defining how each field should be transformed
 * @returns Transformed filters object with proper operators
 *
 * @example
 * const values = { name: 'John', age: 25, tags: ['active'] };
 * const config = {
 *   name: { type: 'text', operator: '$regex', options: 'i' },
 *   age: { type: 'number', operator: 'eq' },
 *   tags: { type: 'array', operator: 'in' }
 * };
 * const filters = transformToFilters(values, config);
 * // Result: { name: { $regex: 'John', $options: 'i' }, age: { eq: 25 }, tags: { in: ['active'] } }
 */
export function transformToFilters<
  T extends Record<string, FilterValue | FilterValue[] | undefined | null>,
>(
  values: T,
  config: FilterFieldConfig,
): Record<string, FilterOperators<FilterValue>> {
  return Object.entries(values).reduce(
    (acc, [key, value]) => {
      // Skip if no config for this field
      if (!config[key]) return acc;

      // Skip empty values
      if (
        value === undefined ||
        value === null ||
        value === '' ||
        (Array.isArray(value) && value.length === 0)
      ) {
        return acc;
      }

      const { type, operator, options } = config[key];

      switch (type) {
        case 'text':
          if (typeof value === 'string' && value.trim()) {
            const filterValue: FilterOperators<FilterValue> = {
              [operator]: value.trim(),
            };
            if (operator === '$regex' && options) {
              filterValue.$options = options;
            }
            acc[key] = filterValue;
          }
          break;
        case 'number':
          if (
            typeof value === 'number' ||
            (typeof value === 'string' && value.trim())
          ) {
            const numValue = typeof value === 'number' ? value : Number(value);
            if (!isNaN(numValue)) {
              acc[key] = { [operator]: numValue };
            }
          }
          break;
        case 'array':
          if (Array.isArray(value) && value.length > 0) {
            acc[key] = { [operator]: value };
          } else if (typeof value === 'string' && value.trim()) {
            // Handle comma-separated string values (from form serialization)
            const arrayValue = value
              .split(',')
              .map((v) => v.trim())
              .filter((v) => v);
            if (arrayValue.length > 0) {
              acc[key] = { [operator]: arrayValue };
            }
          }
          break;
        case 'boolean':
          if (typeof value === 'boolean') {
            acc[key] = { [operator]: value };
          }
          break;
        case 'date':
          if (typeof value === 'string' && value.trim()) {
            acc[key] = { [operator]: value.trim() };
          }
          break;
      }

      return acc;
    },
    {} as Record<string, FilterOperators<FilterValue>>,
  );
}
