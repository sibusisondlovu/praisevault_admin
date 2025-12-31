import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

function AddAlbumModal({ isOpen, onClose, onAlbumAdded }) {
    const [artists, setArtists] = useState([]);
    // ...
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
        } catch (error) {
            console.error('Error adding album:', error);
            toast.error('Failed to add album');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-2xl w-full max-w-sm shadow-2xl">
                <h2 className="text-xl font-bold mb-4 text-gray-800">Add New Album</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* ... form fields ... */}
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
