import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useProjects } from '../components/ProjectsList';
import NotesBox from '../components/Notesbox';
import ImageUploadBox from '../components/ImageUploadBox';

export default function ProjectPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProjectById } = useProjects();

  // Get project data from backend as job object
  const projectData = getProjectById(id || '');
  
  // Comments state - starts empty
  const [comments, setComments] = useState<Array<{
    id: number;
    author: string;
    text: string;
    timestamp: string;
    isCustomer: boolean;
  }>>([]);
  
  const [newComment, setNewComment] = useState("");
  
  const handleAddComment = () => {
    if (!newComment.trim()) return;
    
    const comment = {
      id: comments.length + 1,
      author: "Shop",
      text: newComment,
      timestamp: new Date().toLocaleString(),
      isCustomer: false
    };
    
    setComments([...comments, comment]); 
    setNewComment("");
  };

  // Show "not found" if project doesn't exist
  if (!projectData) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Project Not Found</h2>
          <p className="text-gray-600 mb-4">The project you're looking for doesn't exist.</p>
          <button 
            onClick={() => navigate('/dashboard')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-6">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition"
          >
            <span>←</span>
            <span>Back to Dashboard</span>
          </button>
          
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              Share Link
            </button>
            <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition">
              {projectData.locked ? 'Unlock Project' : 'Lock Project'}
            </button>
          </div>
        </div>
        
        {/* Title = order_number from backend */}
        <h1 className="text-3xl font-bold text-gray-900 mt-4">
          {projectData.order_number || projectData.title || 'Untitled Project'}
        </h1>
        <p className="text-gray-500">Project ID: {projectData.id}</p>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column - Image Preview and Details */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Image Preview */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold mb-4 text-gray-900">Design Preview</h2>
            <ImageUploadBox
            onImageSelect = {(file) => console.log('Selected:', file)} />
          </div>

          {/* Notes Box */}
          <NotesBox
            jobId={projectData.id}
            initialNotes={ ''} // Add notes data when backend supports it
            />

          {/* Project Details */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold mb-4 text-gray-900">Project Details</h2>
            <div className="space-y-3">
              
              {/* Company/Customer */}
              {projectData.company && (
                <div className="flex items-start">
                  <span className="font-medium text-gray-600 w-32">Customer:</span>
                  <span className="text-gray-900">{projectData.company}</span>
                </div>
              )}
              
              {/* Status */}
              <div className="flex items-start">
                <span className="font-medium text-gray-600 w-32">Status:</span>
                <span className={`inline-block px-3 py-1 rounded-full text-sm ${
                  projectData.status === 'DRAFT' ? 'bg-gray-100 text-gray-800' :
                  projectData.status === 'REVIEWED' ? 'bg-blue-100 text-blue-800' :
                  projectData.status === 'MODIFIED' ? 'bg-yellow-100 text-yellow-800' :
                  projectData.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                  projectData.status === 'FULFILLED' ? 'bg-purple-100 text-purple-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {projectData.status}
                </span>
              </div>
              
              {/* Locked Status */}
              <div className="flex items-start">
                <span className="font-medium text-gray-600 w-32">Locked:</span>
                <span className="text-gray-900">
                  {projectData.locked ? (
                    <span className="text-red-600 font-medium">🔒 Yes</span>
                  ) : (
                    <span className="text-green-600">🔓 No</span>
                  )}
                </span>
              </div>
              
              {/* Created Date */}
              <div className="flex items-start">
                <span className="font-medium text-gray-600 w-32">Created:</span>
                <span className="text-gray-900">
                  {new Date(projectData.created_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
              
              {/* Updated Date */}
              {projectData.updated_at && (
                <div className="flex items-start">
                  <span className="font-medium text-gray-600 w-32">Last Updated:</span>
                  <span className="text-gray-900">
                    {new Date(projectData.updated_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
              )}

              {/* Description (if it exists in your data) */}
              {projectData.description && (
                <div className="flex items-start pt-2">
                  <span className="font-medium text-gray-600 w-32">Description:</span>
                  <p className="text-gray-900 flex-1">{projectData.description}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Comments */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 h-fit lg:sticky lg:top-6">
            <h2 className="text-lg font-semibold mb-4 text-gray-900">Comments</h2>
            
            {/* Comments List */}
            <div className="space-y-4 mb-4 max-h-96 overflow-y-auto">
              {comments.length === 0 ? (
                <p className="text-gray-500 text-sm text-center py-8">No comments yet</p>
              ) : (
                comments.map(comment => (
                  <div 
                    key={comment.id} 
                    className={`p-3 rounded-lg ${
                      comment.isCustomer 
                        ? 'bg-blue-50 border border-blue-200' 
                        : 'bg-gray-50 border border-gray-200'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-1">
                      <span className="font-medium text-sm text-gray-900">
                        {comment.author}
                      </span>
                      <span className="text-xs text-gray-500">
                        {comment.timestamp}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700">{comment.text}</p>
                  </div>
                ))
              )}
            </div>

            {/* Add Comment Section */}
            <div className="border-t pt-4">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
              />
              <button 
                onClick={handleAddComment}
                className="mt-2 w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
              >
                Add Comment
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}