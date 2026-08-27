export function generateStaticParams() {
  return [{ handle: '__static__' }];
}

export default function ArtistRouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
