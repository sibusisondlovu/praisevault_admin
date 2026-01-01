import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../services/api';

function AddArtistModal({ isOpen, onClose, onArtistAdded }) {
    const [name, setName] = useState('');
    const [bio, setBio] = useState('');
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/artists', { name, bio });
            toast.success('Artist added successfully!');
            onArtistAdded();
            onClose();
            setName('');
            setBio('');
        } catch (error) {
            console.error('Error adding artist:', error);
            toast.error('Failed to add artist');
        } finally {
            setLoading(false);
        }
    };
    // ... (render part)
    <div className="flex justify-end space-x-2 pt-4">
        <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium">Cancel</button>
        <button type="submit" disabled={loading} className="px-4 py-2 bg-orange-600 text-white rounded-xl hover:bg-orange-700 font-medium shadow-lg shadow-orange-500/30 transition-all">{loading ? 'Saving...' : 'Add Artist'}</button>
    </div>

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-2xl w-full max-w-sm shadow-2xl">
                <h2 className="text-xl font-bold mb-4 text-gray-800">Add New Artist</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-2">Artist Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-2">Bio (Optional)</label>
                        <textarea
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
                            rows="3"
                        ></textarea>
                    </div>
                    <div className="flex justify-end space-x-2 pt-4">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium">Cancel</button>
                        <button type="submit" disabled={loading} className="px-4 py-2 bg-orange-600 text-white rounded-xl hover:bg-orange-700 font-medium shadow-lg shadow-orange-500/30 transition-all">{loading ? 'Saving...' : 'Add Artist'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddArtistModal;
