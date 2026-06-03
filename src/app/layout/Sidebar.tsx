import {
  Box,
  Button,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import LogoutIcon from '@mui/icons-material/Logout';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { appModules } from '@modules/registry';
import { useAuth } from '@modules/auth';
import { LanguageSwitcher } from '@shared/ui';

const DRAWER_WIDTH = 240;

// Navigation is assembled from whatever modules are registered — the shell
// has no hard-coded knowledge of individual features.
const navItems = appModules.flatMap((m) => m.nav);

export default function Sidebar() {
  const { t } = useTranslation();
  const { user, logout } = useAuth();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box',
        },
      }}
    >
      <Toolbar sx={{ gap: 1 }}>
        <AccountBalanceWalletIcon color="primary" />
        <Typography variant="h6" noWrap component="div">
          {t('common.appName')}
        </Typography>
      </Toolbar>

      <Box sx={{ overflow: 'auto', flexGrow: 1 }}>
        <List>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <ListItemButton
                key={item.path}
                component={NavLink}
                to={item.path}
                sx={{
                  '&.active': {
                    bgcolor: 'action.selected',
                    fontWeight: 600,
                  },
                }}
              >
                {Icon && (
                  <ListItemIcon sx={{ minWidth: 40 }}>
                    <Icon />
                  </ListItemIcon>
                )}
                <ListItemText primary={t(item.labelKey)} />
              </ListItemButton>
            );
          })}
        </List>
      </Box>

      <Divider />
      <Stack spacing={1.5} sx={{ p: 2 }}>
        <LanguageSwitcher />
        {user && (
          <Tooltip title={user.email}>
            <Typography variant="caption" color="text.secondary" noWrap>
              {user.email}
            </Typography>
          </Tooltip>
        )}
        <Button
          variant="outlined"
          color="inherit"
          startIcon={<LogoutIcon />}
          onClick={logout}
          fullWidth
        >
          {t('common.signOut')}
        </Button>
      </Stack>
    </Drawer>
  );
}

export { DRAWER_WIDTH };
