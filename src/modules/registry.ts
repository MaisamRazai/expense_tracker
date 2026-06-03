import type { AppModule } from '@shared/types';
import { expensesModule } from './expenses';
import { settingsModule } from './settings';

/**
 * The list of feature modules the app ships. Registering a module here is the
 * ONLY wiring the shell needs — routes and navigation are derived from it.
 *
 * To add a module:
 *   1. Create src/modules/<name>/ implementing AppModule via its index.ts.
 *   2. Import and add it to this array.
 *
 * Order controls navigation order.
 */
export const appModules: AppModule[] = [expensesModule, settingsModule];
