import { Outlet } from 'react-router-dom';

import { Sidebar } from '@/containers/Sidebar';

export const PrivateLayout = () => (
  <div className="bg-base-100 mx-auto flex min-h-screen max-w-[1024px] py-20">
    <Sidebar />

    <main className="flex-1 p-8">
      <Outlet />
    </main>
  </div>
);
