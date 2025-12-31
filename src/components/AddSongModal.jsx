import { useState } from 'react';
import api from '../services/api';

function AddSongModal({ isOpen, onClose, onSongAdded }) {
    const [formData, setFormData] = useState({
        title: '',
        artist: '',
        duration: '',
    });
    const [audioFile, setAudioFile] = useState(null);
    const [coverFile, setCoverFile] = useState(null);
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const { name, files } = e.target;
        if (name === 'audio') setAudioFile(files[0]);
        if (name === 'cover') setCoverFile(files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const data = new FormData();
        data.append('title', formData.title);
        data.append('artist', formData.artist);
        data.append('duration', formData.duration);
        if (audioFile) data.append('audio', audioFile);
        if (coverFile) data.append('cover', coverFile);

        try {
            await api.post('/songs', data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            onSongAdded();
            onClose();
        } catch (error) {
            console.error('Error adding song:', error);
            alert('Failed to add song');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg w-full max-w-md">
                <h2 className="text-xl font-bold mb-4">Add New Song</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">Title</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border rounded text-gray-700 focus:outline-none focus:border-primary"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">Artist</label>
                        <input
                            type="text"
                            name="artist"
                            value={formData.artist}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border rounded text-gray-700 focus:outline-none focus:border-primary"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">Duration</label>
                        <input
                            type="text"
                            name="duration"
                            value={formData.duration}
                            onChange={handleChange}
                            placeholder="e.g. 4:32"
                            className="w-full px-3 py-2 border rounded text-gray-700 focus:outline-none focus:border-primary"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">Audio File (MP3)</label>
                        <input
                            type="file"
                            name="audio"
                            accept="audio/*"
                            onChange={handleFileChange}
                            className="w-full text-gray-700"
                            required
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2">Cover Image</label>
                        <input
                            type="file"
                            name="cover"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="w-full text-gray-700"
                            required
                        />
                    </div>
                    <div className="flex justify-end space-x-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-gray-600 hover:text-gray-800"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-4 py-2 bg-primary text-white rounded hover:bg-indigo-600 disabled:opacity-50"
                        >
                            {loading ? 'Uploading...' : 'Add Song'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddSongModal;
