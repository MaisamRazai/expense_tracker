import type { ComponentType } from 'react';
import type { RouteObject } from 'react-router-dom';

/** A primary-navigation entry contributed by a module. */
export interface NavItem {
  /** i18n key resolved by the shell, e.g. "nav.expenses". */
  labelKey: string;
  /** Absolute path, e.g. "/expenses". */
  path: string;
  icon?: ComponentType;
}

/**
 * The contract every feature module exposes through its public `index.ts`.
 *
 * The app shell only ever sees this shape — it never reaches inside a module.
 * To ship a module, a team implements `AppModule` and registers it in
 * `src/modules/registry.ts`. Nothing else in the shell needs to change.
 */
export interface AppModule {
  /** Stable, unique id. Also used as the module's route/path base. */
  id: string;
  /** Routes mounted under the app layout (paths are relative to "/"). */
  routes: RouteObject[];
  /** Primary-navigation entries this module contributes. */
  nav: NavItem[];
}
