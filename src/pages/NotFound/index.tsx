import { Link, useLocation } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { profile } from '../../data/profile';
import { useSeo } from '../../utils/seo';

export default function NotFound() {
  const { pathname } = useLocation();
  useSeo(
    'Page not found — ' + profile.name,
    'Find projects and experience on the portfolio home page.',
    pathname,
  );
  return (
    <section className="shell not-found">
      <p className="eyebrow">
        <i />
        404
      </p>
      <h1>Page not found.</h1>
      <Link to="/" className="button primary">
        <ArrowLeft size={18} /> Back to home
      </Link>
    </section>
  );
}
