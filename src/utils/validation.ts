import { zodResolver } from '@hookform/resolvers/zod';
import { type FieldValues, type Resolver } from 'react-hook-form';
import { type z } from 'zod';

/**
 * Convenience wrapper connecting React Hook Form with a Zod schema.
 */
export function createFormResolver<T extends FieldValues>(
  schema: z.ZodType<T, FieldValues>,
): Resolver<T> {
  return zodResolver(schema) as Resolver<T>;
}

/**
 * Runs Zod safeParse and returns a discriminated result.
 */
export function validateSchema<T>(
  schema: z.ZodType<T>,
  input: unknown,
): { success: true; data: T } | { success: false; error: z.ZodError<T> } {
  return schema.safeParse(input);
}
