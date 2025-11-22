import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useProjects } from '../components/ProjectsList';
import NotesBox from '../components/Notesbox';
import ImageUploadBox from '../components/ImageUploadBox';
import { orderFilesApi, notesApi, commentsApi } from '../services'; ``

export default function ProjectPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProjectById, deleteProject } = useProjects();

  // Get project data from backend as job object
  const projectData = getProjectById(id || '');

  type BackendComment = {
    id: string;
    job_id: string;
    user_id: string | null;
    order_file_id?: string | null;
    content: string;
    resolved: boolean;
    created_at: string;
    author_name: string | null;
  };


  const [comments, setComments] = useState<BackendComment[]>([]);
  const [newComment, setNewComment] = useState<string>("");

  const handleAddComment = async () => {
    if (!projectData) return;
    if (!newComment.trim()) return;

    const created = await commentsApi.create({
      job_id: projectData.id,
      content: newComment,
    });

    setComments(prev => [...prev, created]);
    setNewComment("");
  };




  // --- Image upload state ---
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadedFileId, setUploadedFileId] = useState<string | null>(null);
  // --- Real backend-loaded state ---
  const [orderFiles, setOrderFiles] = useState<any[]>([]);
  type Note = {
    id: string;
    text: string;
    author: string;
    created_at: string;
  };

  const [notes, setNotes] = useState<Note[]>([]);

  const [loading, setLoading] = useState(true);

  // Load all project data from backend
  useEffect(() => {
    if (!id) return;
    loadProjectData(id);
  }, [id]);

  async function loadProjectData(jobId: string) {
    setLoading(true);
    try {
      // files
      const files = await orderFilesApi.getByJob(jobId);
      setOrderFiles(files);

      // notes
      const notesList = await notesApi.getForJob(jobId);
      setNotes(notesList);

      // comments
      const commentsList = await commentsApi.getForJob(jobId);
      setComments(commentsList);

    } finally {
      setLoading(false);
    }
  }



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

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-600">
        Loading project…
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

            {/* Customer Portal Link Button */}
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              Share Link
            </button>
            <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition">
              {projectData.locked ? 'Unlock Project' : 'Lock Project'}
            </button>
            <button
              onClick={async () => {
                await deleteProject(projectData.id);
                navigate('/dashboard');
              }}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              Delete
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
              onImageSelect={(file) => {
                setSelectedFile(file);
                setUploadedFileId(null);
              }}
            />

            {/* Existing upload UI here */}

            {selectedFile && (
              <button
                onClick={async () => {
                  const uploaded = await orderFilesApi.upload(projectData.id, selectedFile);
                  setUploadedFileId(uploaded.id);
                }}
                className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Upload Image to Project
              </button>
            )}

            {uploadedFileId && (
              <img
                src={orderFilesApi.getDownloadUrl(uploadedFileId)}
                className="mt-4 w-full rounded border"
                alt="Uploaded Artwork"
              />
            )}


            {/* === NEW: DISPLAY BACKEND FILES === */}
            {orderFiles.length > 0 && (
              <div className="mt-6">
                <h3 className="text-md font-semibold mb-2 text-gray-800">Uploaded Files</h3>

                <div className="space-y-3">
                  {orderFiles.map(file => (
                    <div key={file.id} className="border p-3 rounded bg-gray-50">
                      <p className="text-sm font-medium">{file.filename}</p>

                      {/* Render image preview */}
                      <img
                        src={orderFilesApi.getDownloadUrl(file.id)}
                        alt={file.filename}
                        className="mt-2 rounded border"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Notes Box */}
          <NotesBox
            notes={notes}
            onAddNote={async (text) => {
              await notesApi.create(projectData.id, text, "System");
              const updated = await notesApi.getForJob(projectData.id);
              setNotes(updated);
            }}
            onDeleteNote={async (noteId) => {
              await notesApi.delete(projectData.id, noteId);
              setNotes(await notesApi.getForJob(projectData.id));
            }}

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
                <span className={`inline-block px-3 py-1 rounded-full text-sm ${projectData.status === 'DRAFT' ? 'bg-gray-100 text-gray-800' :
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
                    className="p-3 rounded-lg bg-gray-50 border border-gray-200"
                  >
                    <div className="flex items-start justify-between mb-1">
                      <span className="font-medium text-sm text-gray-900">
                        {comment.author_name || "User"}

                      </span>

                      <span className="text-xs text-gray-500">
                        {new Date(comment.created_at).toLocaleString()}
                      </span>
                    </div>

                    <p className="text-sm text-gray-700">{comment.content}</p>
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