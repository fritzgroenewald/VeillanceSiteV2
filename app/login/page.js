import { notFound } from 'next/navigation';

// This route intentionally does not exist on the public marketing site.
export default function Page() {
  notFound();
}
