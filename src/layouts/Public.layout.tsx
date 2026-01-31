type PublicLayoutProps = {
  children: React.ReactNode;
};

export const PublicLayout = ({ children }: PublicLayoutProps) => (
  <main className="bg-base-200 flex min-h-screen items-center justify-center px-4 py-12">
    <div className="w-full max-w-md">{children}</div>
  </main>
);
