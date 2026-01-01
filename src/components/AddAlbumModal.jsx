import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

function AddAlbumModal({ isOpen, onClose, onAlbumAdded }) {
    const [artists, setArtists] = useState([]);
    const [title, setTitle] = useState('');
    const [artistId, setArtistId] = useState('');
    const [coverFile, setCoverFile] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isOpen) {
            fetchArtists();
        }
    }, [isOpen]);

    const fetchArtists = async () => {
        try {
            const response = await api.get('/artists');
            setArtists(response.data);
        } catch (error) {
            console.error('Error fetching artists:', error);
        }
    };

    const handleFileChange = (e) => {
        setCoverFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const data = new FormData();
        data.append('title', title);
        data.append('ArtistId', artistId);
        if (coverFile) data.append('cover', coverFile);

        try {
            await api.post('/albums', data, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            toast.success('Album added successfully!');
            onAlbumAdded();
            onClose();
            setTitle('');
            setArtistId('');
            setCoverFile(null);
        } catch (error) {
            console.error('Error adding album:', error);
            toast.error('Failed to add album');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-2xl w-full max-w-sm shadow-2xl">
                <h2 className="text-xl font-bold mb-4 text-gray-800">Add New Album</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-2">Artist</label>
                        <select
                            value={artistId}
                            onChange={(e) => setArtistId(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white"
                            required
                        >
                            <option value="">Select Artist</option>
                            {artists.map(artist => (
                                <option key={artist.id} value={artist.id}>{artist.name}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-2">Album Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-2">Cover Image</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
                        />
                    </div>

                    <div className="flex justify-end space-x-2 pt-4">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium">Cancel</button>
                        <button type="submit" disabled={loading} className="px-4 py-2 bg-orange-600 text-white rounded-xl hover:bg-orange-700 font-medium shadow-lg shadow-orange-500/30 transition-all">{loading ? 'Saving...' : 'Add Album'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddAlbumModal;
