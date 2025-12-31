import {
    MusicalNoteIcon,
    BuildingLibraryIcon,
    FireIcon,
    ArrowTrendingUpIcon
} from '@heroicons/react/24/outline';

function Dashboard() {
    const stats = [
        { title: 'Total Songs', value: '12', icon: MusicalNoteIcon, color: 'bg-indigo-500', trend: '+2 this week' },
        { title: 'Branches', value: '5', icon: BuildingLibraryIcon, color: 'bg-emerald-500', trend: 'Stable' },
        { title: 'Revivals', value: '3', icon: FireIcon, color: 'bg-orange-500', trend: 'Upcoming event' },
    ];

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard Overview</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {stats.map((stat) => (
                    <div key={stat.title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center text-white shadow-lg shadow-gray-200`}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                            <span className={`text-xs font-medium px-2 py-1 rounded-full ${stat.trend.includes('+') ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'}`}>
                                {stat.trend}
                            </span>
                        </div>
                        <h3 className="text-gray-500 text-sm font-medium">{stat.title}</h3>
                        <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                        <div className="mt-4 flex items-center text-sm text-gray-400">
                            <ArrowTrendingUpIcon className="w-4 h-4 mr-1" />
                            <span>Updated just now</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h3>
                <div className="flex gap-4">
                    <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors">Add New Song</button>
                    <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">Manage Branches</button>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
