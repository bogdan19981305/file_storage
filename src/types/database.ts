/**
 * Типы таблиц в `public` для Supabase client можно генерировать отдельно.
 * Для кода на Prisma используй импорт из `@prisma/client` (модель `File` и др.).
 *
 * @see docs/prisma-supabase-ru.md
 */
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: Record<string, never>;
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
