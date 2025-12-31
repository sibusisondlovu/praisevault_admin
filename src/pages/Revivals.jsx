import { useState, useEffect } from 'react';
import api from '../services/api';
import {
    FireIcon,
    CalendarIcon,
    MapPinIcon,
    VideoCameraIcon,
    PlusIcon
} from '@heroicons/react/24/outline';

function Revivals() {
    const [revivals, setRevivals] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRevivals();
    }, []);

    const fetchRevivals = async () => {
        try {
            const response = await api.get('/revivals');
            setRevivals(response.data);
        } catch (error) {
            console.error('Error fetching revivals:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return (
        <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
        </div>
    );

    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Revival Events</h2>
                    <p className="text-gray-500">Upcoming spiritual gatherings</p>
                </div>
                <button className="flex items-center px-4 py-2.5 bg-orange-600 hover:bg-orange-700 text-white rounded-xl shadow-lg shadow-orange-500/30 transition-all duration-200 active:scale-95">
                    <PlusIcon className="w-5 h-5 mr-2" />
                    Add Event
                </button>
            </div>

            <div className="space-y-4">
                {revivals.map((revival) => (
                    <div key={revival.id} className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 flex flex-col md:flex-row items-start md:items-center gap-6">
                        <div className="w-16 h-16 rounded-2xl bg-orange-100 flex-shrink-0 flex items-center justify-center text-orange-600">
                            <FireIcon className="w-8 h-8" />
                        </div>

                        <div className="flex-1">
                            <h3 className="text-lg font-bold text-gray-900 mb-1">{revival.title}</h3>
                            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                                <div className="flex items-center">
                                    <CalendarIcon className="w-4 h-4 mr-1.5 text-gray-400" />
                                    {revival.date}
                                </div>
                                <div className="flex items-center">
                                    <MapPinIcon className="w-4 h-4 mr-1.5 text-gray-400" />
                                    {revival.location}
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 w-full md:w-auto">
                            <a
                                href={revival.liveLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 md:flex-none flex items-center justify-center px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
                            >
                                <VideoCameraIcon className="w-4 h-4 mr-2" />
                                Watch
                            </a>
                            <button className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium hover:bg-primary hover:text-white transition-colors">
                                Edit Details
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Revivals;
