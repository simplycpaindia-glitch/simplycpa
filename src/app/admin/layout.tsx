export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
      {children}
    </main>
  );
}
