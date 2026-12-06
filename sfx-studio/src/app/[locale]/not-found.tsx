import { NotFoundView } from '@/components/layout/NotFoundView';

// Rendered for `notFound()` calls inside localized pages. Unknown URLs are
// handled by app/global-not-found.tsx.
export default function NotFound() {
  return <NotFoundView />;
}
