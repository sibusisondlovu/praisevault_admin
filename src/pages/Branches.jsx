import { useState, useEffect } from 'react';
import api from '../services/api';
import {
    BuildingLibraryIcon,
    MapPinIcon,
    PhoneIcon,
    UserIcon,
    PlusIcon,
    PencilSquareIcon,
    TrashIcon
} from '@heroicons/react/24/outline';

function Branches() {
    const [branches, setBranches] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBranches();
    }, []);

    const fetchBranches = async () => {
        try {
            const response = await api.get('/branches');
            setBranches(response.data);
        } catch (error) {
            console.error('Error fetching branches:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return (
        <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-secondary"></div>
        </div>
    );

    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Our Branches</h2>
                    <p className="text-gray-500">Manage church locations</p>
                </div>
                <button className="flex items-center px-4 py-2.5 bg-secondary hover:bg-emerald-600 text-white rounded-xl shadow-lg shadow-emerald-500/30 transition-all duration-200 active:scale-95">
                    <PlusIcon className="w-5 h-5 mr-2" />
                    Add Branch
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {branches.map((branch) => (
                    <div key={branch.id} className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                                <BuildingLibraryIcon className="w-6 h-6" />
                            </div>
                            <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-1.5 text-gray-400 hover:text-primary hover:bg-indigo-50 rounded-lg transition-colors">
                                    <PencilSquareIcon className="w-4 h-4" />
                                </button>
                                <button className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                    <TrashIcon className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        <h3 className="text-xl font-bold text-gray-900 mb-2">{branch.name}</h3>

                        <div className="space-y-3 mb-6">
                            <div className="flex items-start text-sm text-gray-600">
                                <MapPinIcon className="w-4 h-4 mr-2 mt-0.5 text-gray-400" />
                                <span>{branch.address}</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                                <UserIcon className="w-4 h-4 mr-2 text-gray-400" />
                                <span>Pastor: <span className="font-medium text-gray-900">{branch.pastor}</span></span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                                <PhoneIcon className="w-4 h-4 mr-2 text-gray-400" />
                                <span>{branch.phone}</span>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-gray-100">
                            <button className="w-full py-2 text-sm font-medium text-emerald-600 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors">
                                View Details
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Branches;
