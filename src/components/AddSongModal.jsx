import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

function AddSongModal({ isOpen, onClose, onSongAdded }) {
    const [artists, setArtists] = useState([]);
    const [albums, setAlbums] = useState([]);

    const [formData, setFormData] = useState({
        title: '',
        genre: '',
        duration: '',
        artistId: '',
        albumId: ''
    });
    const [audioFile, setAudioFile] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isOpen) {
            fetchArtists();
        }
    }, [isOpen]);

    useEffect(() => {
        if (formData.artistId) {
            fetchAlbums(formData.artistId);
        } else {
            setAlbums([]);
        }
    }, [formData.artistId]);

    const fetchArtists = async () => {
        try {
            const response = await api.get('/artists');
            setArtists(response.data);
        } catch (error) {
            console.error('Error fetching artists:', error);
        }
    };

    const fetchAlbums = async (artistId) => {
        try {
            const response = await api.get(`/albums?artistId=${artistId}`);
            setAlbums(response.data);
        } catch (error) {
            console.error('Error fetching albums:', error);
        }
    };

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        setAudioFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const data = new FormData();
        data.append('title', formData.title);
        data.append('genre', formData.genre);
        data.append('duration', formData.duration);
        data.append('AlbumId', formData.albumId);
        if (audioFile) data.append('audio', audioFile);

        try {
            await api.post('/songs', data, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            toast.success('Song added successfully!');
            onSongAdded();
            onClose();
        } catch (error) {
            console.error('Error adding song:', error);
            toast.error('Failed to add song');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-2xl w-full max-w-lg shadow-2xl transform transition-all">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">Add New Song</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-gray-700 text-sm font-semibold mb-2">Artist</label>
                            <select
                                name="artistId"
                                value={formData.artistId}
                                onChange={handleChange}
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
                            <label className="block text-gray-700 text-sm font-semibold mb-2">Album</label>
                            <select
                                name="albumId"
                                value={formData.albumId}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white"
                                required
                                disabled={!formData.artistId}
                            >
                                <option value="">Select Album</option>
                                {albums.map(album => (
                                    <option key={album.id} value={album.id}>{album.title}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-2">Song Title</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="e.g. Kuyosulw inyembezi"
                            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-gray-700 placeholder-gray-400"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-gray-700 text-sm font-semibold mb-2">Genre</label>
                            <input
                                type="text"
                                name="genre"
                                value={formData.genre}
                                onChange={handleChange}
                                placeholder="e.g. Gospel"
                                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-gray-700 placeholder-gray-400"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 text-sm font-semibold mb-2">Duration</label>
                            <input
                                type="text"
                                name="duration"
                                value={formData.duration}
                                onChange={handleChange}
                                placeholder="e.g. 4:32"
                                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-gray-700 placeholder-gray-400"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-2">Audio File (MP3)</label>
                        <div className="relative">
                            <input
                                type="file"
                                name="audio"
                                accept="audio/*"
                                onChange={handleFileChange}
                                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
                                required
                            />
                        </div>
                    </div>

                    <div className="flex justify-end space-x-3 mt-6 pt-4 border-t border-gray-100">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2.5 text-gray-600 hover:text-gray-800 font-medium transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-6 py-2.5 bg-orange-600 text-white rounded-xl hover:bg-orange-700 font-medium shadow-lg shadow-orange-500/30 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Uploading...' : 'Save Song'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddSongModal;
