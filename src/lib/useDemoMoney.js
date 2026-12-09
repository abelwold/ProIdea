import { useTranslation } from 'react-i18next';

export function useDemoMoney() {
  const { i18n } = useTranslation();
  const formatter = new Intl.NumberFormat(i18n.resolvedLanguage === 'pl' ? 'pl-PL' : 'en-IE', {
    style: 'currency', currency: 'PLN', currencyDisplay: 'code',
  });
  return cents => formatter.format(cents / 100);
}
