import { useState, type FormEvent } from 'react';
import './CreateProjectModal.css';

interface CreateProjectModalProps {
    onClose: () => void;
    onSubmit: (project: {title: string; description: string; clientName: string}) => void;
}

export default function CreateProjectModal({ onClose, onSubmit}: CreateProjectModalProps) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [clientName, setClientName] = useState('');

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        if (!title.trim() || !clientName.trim()) {
            alert('Please fill in all required fields.');
            return;
        }

        onSubmit({
            title: title.trim(),
            description: description.trim(),
            clientName: clientName.trim()
        });

        setTitle('');
        setDescription('');
        setClientName('');
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
                <h2>Create New Project</h2>
                <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="title">Project Title</label>
                <input
                    type="text"
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter project title"
                    required
                    /> 
            </div>

            <div className="form-group">
                <label htmlFor="clientName">Client Name</label>
                <input
                    type="text"
                    id="clientName"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Enter client name"
                    required
                    /> 
            </div>

            <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Enter project description (optional)"
                    rows={4}
                    />
            </div>

            <div className="modal-actions">
                <button type = "button" className="cancel-btn" onClick={onClose}>
                    Cancel
                </button>
                <button type="submit" className="submit-btn">
                    Create Project
                </button>
            </div>
        </form>
    </div>
</div>
    );
}