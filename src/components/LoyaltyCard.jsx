import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FiCheck, FiCoffee } from 'react-icons/fi';

const goal = 5;
const initial = 4;
export default function LoyaltyCard({ interactive = false }) {
  const { t } = useTranslation();
  const [loyalty, setLoyalty] = useState({ count: initial, redeemed: false });
  const control = useRef(null);
  const count = loyalty.count;
  function change(action) {
    setLoyalty(current => {
      if (action === 'reset') return { count: initial, redeemed: false };
      if (current.count < goal) return { count: current.count + 1, redeemed: false };
      return { count: 0, redeemed: true };
    });
    control.current?.focus();
  }

  return (
    <div className={`loyalty-card${interactive ? ' loyalty-interactive' : ''}`}>
      <div className="loyalty-top">
        <span className="coffee-icon"><FiCoffee aria-hidden="true" /></span>
        <div><strong>Corner Café</strong><small>{t('studio.demo.sample')}</small></div>
        <span className="tag">{t('studio.demo.badge')}</span>
      </div>
      <div className="loyalty-inner">
        <div className="loyalty-label"><strong>{t('studio.demo.coffeeCard')}</strong><span>{t('studio.demo.count', { count, goal })}</span></div>
        <div className="stamp-grid" aria-hidden="true">
          {Array.from({ length: goal }, (_, index) => (
            <span className={index < count ? 'stamp collected' : 'stamp'} key={index}>{index < count ? <FiCheck /> : index + 1}</span>
          ))}
        </div>
        <small>{t('studio.demo.reward')}</small>
      </div>
      {interactive ? (
        <>
          <p className="loyalty-status" role="status">{t(`studio.demo.${loyalty.redeemed ? 'redeemed' : count === goal ? 'ready' : 'remaining'}`, { count: goal - count })}</p>
          <div className="button-row">
            <button type="button" className="button button-primary" ref={control} onClick={() => change('advance')}>
              {t(count === goal ? 'studio.demo.redeem' : 'studio.demo.add')}
            </button>
            <button type="button" className="button button-outline" onClick={() => change('reset')}>{t('studio.demo.reset')}</button>
          </div>
        </>
      ) : <p className="loyalty-caption">{t('studio.demo.remaining', { count: 1 })}</p>}
    </div>
  );
}
