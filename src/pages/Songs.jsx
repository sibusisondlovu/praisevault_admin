import { useState, useEffect } from 'react';
import api from '../services/api';
import AddSongModal from '../components/AddSongModal';
import AddArtistModal from '../components/AddArtistModal';
import AddAlbumModal from '../components/AddAlbumModal';
import {
    PlusIcon,
    MagnifyingGlassIcon,
    PencilSquareIcon,
    TrashIcon,
    PlayCircleIcon,
    UserGroupIcon,
    FolderIcon
} from '@heroicons/react/24/outline';

function Songs() {
    const [songs, setSongs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isSongModalOpen, setIsSongModalOpen] = useState(false);
    const [isArtistModalOpen, setIsArtistModalOpen] = useState(false);
    const [isAlbumModalOpen, setIsAlbumModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchSongs();
    }, []);

    const fetchSongs = async () => {
        try {
            const response = await api.get('/songs');
            setSongs(response.data);
        } catch (error) {
            console.error('Error fetching songs:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredSongs = songs.filter(song =>
        song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (song.Album?.Artist?.name || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return (
        <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
    );

    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Songs Library</h2>
                    <p className="text-gray-500">Manage your music collection</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setIsArtistModalOpen(true)}
                        className="flex items-center px-4 py-2.5 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl transition-all duration-200"
                    >
                        <UserGroupIcon className="w-5 h-5 mr-2 text-gray-500" />
                        New Artist
                    </button>
                    <button
                        onClick={() => setIsAlbumModalOpen(true)}
                        className="flex items-center px-4 py-2.5 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl transition-all duration-200"
                    >
                        <FolderIcon className="w-5 h-5 mr-2 text-gray-500" />
                        New Album
                    </button>
                    <button
                        onClick={() => setIsSongModalOpen(true)}
                        className="flex items-center px-4 py-2.5 bg-orange-600 hover:bg-orange-700 text-white rounded-xl shadow-lg shadow-orange-500/30 transition-all duration-200 active:scale-95"
                    >
                        <PlusIcon className="w-5 h-5 mr-2" />
                        Add Song
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {/* Search Bar */}
                <div className="p-4 border-b border-gray-100 bg-gray-50/50">
                    <div className="relative max-w-md">
                        <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search songs or artists..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-100">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Song Details</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Artist</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Album</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Duration</th>
                                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-100">
                            {filteredSongs.map((song) => (
                                <tr key={song.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <div className="h-10 w-10 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600 mr-4">
                                                <PlayCircleIcon className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <div className="text-sm font-semibold text-gray-900">{song.title}</div>
                                                <div className="text-xs text-gray-500">{song.genre || 'MP3'}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 font-medium">
                                        {song.Album?.Artist?.name || 'Unknown'}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {song.Album?.title || 'Single'}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {song.duration}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <div className="flex items-center justify-end gap-2">
                                            <button className="p-2 text-gray-400 hover:text-primary hover:bg-indigo-50 rounded-lg transition-colors">
                                                <PencilSquareIcon className="w-5 h-5" />
                                            </button>
                                            <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                                <TrashIcon className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {filteredSongs.length === 0 && (
                        <div className="p-8 text-center text-gray-500">
                            No songs found. Try adding new one.
                        </div>
                    )}
                </div>
            </div>

            <AddSongModal
                isOpen={isSongModalOpen}
                onClose={() => setIsSongModalOpen(false)}
                onSongAdded={fetchSongs}
            />
            <AddArtistModal
                isOpen={isArtistModalOpen}
                onClose={() => setIsArtistModalOpen(false)}
                onArtistAdded={() => { }}
            />
            <AddAlbumModal
                isOpen={isAlbumModalOpen}
                onClose={() => setIsAlbumModalOpen(false)}
                onAlbumAdded={() => { }}
            />
        </div>
    );
}

export default Songs;
