import SettingsIcon from '@mui/icons-material/Settings';
import type { AppModule } from '@shared/types';
import { settingsRoutes } from './routes';

/** Public API of the settings module. */
export const settingsModule: AppModule = {
  id: 'settings',
  routes: settingsRoutes,
  nav: [{ labelKey: 'nav.settings', path: '/settings', icon: SettingsIcon }],
};
