import { NavLink } from 'react-router-dom';

import { ROUTES } from '@/constants';
import { useToast } from '@/hooks';
import { useLogout } from '@/hooks/mutations';
import { useAuthStore } from '@/stores';

import { NAV_ITEMS } from './Sidebar.constants';

export const Sidebar = () => {
  const { user } = useAuthStore();
  const { mutate: logout } = useLogout();
  const { toast } = useToast();

  const handleOpenLogoutModal = () => {
    const modal = document.getElementById('logout_modal') as HTMLDialogElement;
    modal.showModal();
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
  };

  return (
    <aside className="w-60">
      <div className="card border-base-300 sticky top-20 h-full max-h-[80vh] rounded-3xl border py-2">
        {/* Branding */}
        <div className="p-4">
          <NavLink to={ROUTES.HOME} className="text-primary text-2xl font-bold">
            Todo App
          </NavLink>
        </div>

        <div className="flex h-full flex-col justify-between">
          {/* Navigation */}
          <nav className="menu w-full p-4">
            <ul className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-lg px-4 py-3 transition-colors ${
                        isActive
                          ? 'bg-primary text-primary-content active'
                          : 'hover:bg-base-300'
                      }`
                    }
                  >
                    <item.icon size={20} />
                    <span className="font-medium">{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Footer */}
          <div className="flex flex-col gap-2 p-4">
            <button
              className="btn btn-outline btn-error w-full"
              onClick={handleOpenLogoutModal}
            >
              Logout
            </button>

            <div className="tooltip" data-tip={user?.name}>
              <div className="bg-base-200 rounded-lg p-4">
                <p className="w-full truncate text-center text-xl font-bold">
                  {user?.name}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <dialog id="logout_modal" className="modal">
        <div className="modal-box">
          <h3 className="text-lg font-bold">Logout</h3>
          <p className="py-4">Are you sure you want to logout?</p>

          <div className="modal-action">
            <form method="dialog">
              <button className="btn">Close</button>
            </form>

            <button className="btn btn-error" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </dialog>
    </aside>
  );
};
