import { List, ListItem, ListItemText, Stack } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { PageHeader, Panel } from '@shared/ui';
import { env } from '@config/env';

/**
 * Placeholder settings module. It exists mainly to demonstrate that the shell
 * composes multiple independently-owned modules — a different team would build
 * this out (profile, billing, preferences, etc.).
 */
export default function SettingsPage() {
  const { t } = useTranslation();

  return (
    <Stack spacing={3}>
      <PageHeader title={t('settings.title')} subtitle={t('settings.subtitle')} />
      <Panel title={t('settings.dataSource')}>
        <List dense disablePadding>
          <ListItem disableGutters>
            <ListItemText
              primary={t('settings.backend')}
              secondary={
                env.dataSource === 'api'
                  ? t('settings.backendApi')
                  : t('settings.backendLocal')
              }
            />
          </ListItem>
          <ListItem disableGutters>
            <ListItemText
              primary={t('settings.apiBaseUrl')}
              secondary={env.apiBaseUrl || t('settings.notConfigured')}
            />
          </ListItem>
        </List>
      </Panel>
    </Stack>
  );
}
