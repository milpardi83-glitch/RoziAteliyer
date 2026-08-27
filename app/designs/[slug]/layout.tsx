export function generateStaticParams() {
  return [{ slug: '__static__' }];
}

export default function DesignRouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
