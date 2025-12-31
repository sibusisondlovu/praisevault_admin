import { Link, Outlet, useLocation } from 'react-router-dom';
import {
    HomeIcon,
    MusicalNoteIcon,
    BuildingLibraryIcon,
    FireIcon,
    UserCircleIcon,
    ArrowRightOnRectangleIcon
} from '@heroicons/react/24/outline';

function Layout() {
    const location = useLocation();

    const navigation = [
        { name: 'Dashboard', href: '/', icon: HomeIcon },
        { name: 'Songs', href: '/songs', icon: MusicalNoteIcon },
        { name: 'Branches', href: '/branches', icon: BuildingLibraryIcon },
        { name: 'Revivals', href: '/revivals', icon: FireIcon },
    ];

    return (
        <div className="flex h-screen bg-gray-50 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat bg-fixed">
            <div className="absolute inset-0 bg-white/90 backdrop-blur-sm"></div>

            {/* Sidebar */}
            <aside className="relative z-10 w-64 glass border-r border-white/20 hidden md:flex flex-col">
                <div className="p-8">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary-dark flex items-center justify-center text-white shadow-lg shadow-primary/30">
                            <MusicalNoteIcon className="w-6 h-6" />
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">PraiseVault</h1>
                    </div>
                </div>

                <nav className="mt-6 flex-1 px-4 space-y-2">
                    {navigation.map((item) => {
                        const isActive = location.pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                to={item.href}
                                className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group ${isActive
                                        ? 'bg-primary text-white shadow-lg shadow-primary/30'
                                        : 'text-gray-600 hover:bg-white/50 hover:text-primary-dark'
                                    }`}
                            >
                                <item.icon
                                    className={`mr-3 h-5 w-5 transition-colors ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-primary-dark'
                                        }`}
                                    aria-hidden="true"
                                />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-gray-200/50">
                    <button className="flex items-center w-full px-4 py-3 text-sm font-medium text-gray-600 rounded-xl hover:bg-red-50 hover:text-red-600 transition-colors">
                        <ArrowRightOnRectangleIcon className="mr-3 h-5 w-5" />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="relative z-10 flex-1 flex flex-col overflow-hidden">
                {/* Top Header */}
                <header className="h-16 glass border-b border-white/20 flex items-center justify-between px-8">
                    <h2 className="text-xl font-semibold text-gray-800">
                        {navigation.find(n => n.href === location.pathname)?.name || 'Dashboard'}
                    </h2>
                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-medium text-gray-900">Admin User</p>
                            <p className="text-xs text-gray-500">admin@praisevault.com</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 border-2 border-white shadow-sm">
                            <UserCircleIcon className="w-6 h-6" />
                        </div>
                    </div>
                </header>

                {/* Scrollable Content */}
                <main className="flex-1 overflow-y-auto p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default Layout;
