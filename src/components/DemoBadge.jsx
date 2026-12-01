import { useLang } from '../context/LangContext';
import { BRAND } from '../data/brand';

export default function DemoBadge() {
  const { t } = useLang();
  if (!BRAND.demo?.enabled) return null;

  return (
    <a className="demo-badge" href={BRAND.demo.url} target="_blank" rel="noopener noreferrer">
      <span className="demo-badge-dot" aria-hidden="true" />
      {t.demoBadge}
    </a>
  );
}
