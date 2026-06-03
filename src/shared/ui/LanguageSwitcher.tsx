import { MenuItem, TextField } from '@mui/material';
import TranslateIcon from '@mui/icons-material/Translate';
import { InputAdornment } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES } from '@shared/i18n';

/** Compact language selector. Persists the choice via i18next's detector. */
export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const current = (i18n.resolvedLanguage ?? 'en').slice(0, 2);

  return (
    <TextField
      select
      size="small"
      fullWidth
      value={SUPPORTED_LANGUAGES.includes(current as never) ? current : 'en'}
      onChange={(e) => i18n.changeLanguage(e.target.value)}
      aria-label={t('common.language')}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <TranslateIcon fontSize="small" />
          </InputAdornment>
        ),
      }}
    >
      {SUPPORTED_LANGUAGES.map((lng) => (
        <MenuItem key={lng} value={lng}>
          {t(`common.languages.${lng}`)}
        </MenuItem>
      ))}
    </TextField>
  );
}
