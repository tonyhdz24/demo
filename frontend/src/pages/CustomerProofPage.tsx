import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import ImageUploadBox from '../components/ImageUploadBox';
import { orderFilesApi, commentsApi, jobsApi } from '../services';

export default function CustomerProofPage() {
  const { id } = useParams();

  const [projectData, setProjectData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Comments
  type BackendComment = {
    id: string;
    job_id: string;
    user_id: string | null;
    content: string;
    resolved: boolean;
    created_at: string;
    author_name: string | null;
  };

  const [comments, setComments] = useState<BackendComment[]>([]);
  const [newComment, setNewComment] = useState("");

  // Files
  const [orderFiles, setOrderFiles] = useState<any[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const locked = projectData?.locked === true;

  // Load customer project payload
  useEffect(() => {
    if (!id) return;
    loadProject(id);
  }, [id]);

  async function loadProject(jobId: string) {
    setLoading(true);
    try {
      const job = await jobsApi.getById(jobId);
      setProjectData(job);

      const files = await orderFilesApi.getByJob(jobId);
      setOrderFiles(files);

      const commentsList = await commentsApi.getForJob(jobId);
      setComments(commentsList);
    } catch (err) {
      console.error("Load error:", err);
      setProjectData(null);
    } finally {
      setLoading(false);
    }
  }

  // Customer comment submission
  const handleAddComment = async () => {
    if (locked) return;
    if (!projectData || !newComment.trim()) return;

    const created = await commentsApi.create({
      job_id: projectData.id,
      content: newComment,
    });

    setComments(prev => [...prev, created]);
    setNewComment("");
  };

  // Customer image upload
  const handleUploadFile = async () => {
    if (locked) return;
    if (!projectData || !selectedFile) return;

    const uploaded = await orderFilesApi.upload(projectData.id, selectedFile);

    setOrderFiles(prev => [...prev, uploaded]);
    setSelectedFile(null);
  };


  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
        <p className="text-gray-600">Loading…</p>
      </div>
    );
  }

  // Invalid link
  if (!projectData) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Invalid Link</h2>
          <p className="text-gray-600">This proof link is invalid or expired.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            {projectData.order_number || "Design Proof Review"}
          </h1>

          {/* Lock indicator */}
          <p className="text-sm text-gray-600 mt-2">
            {locked
              ? "This proof has been approved and is now locked."
              : "Provide feedback or upload adjustments before approving."}
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">

            {/* Design Preview */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Design Preview</h2>

              {/* Upload disabled when locked */}
              <ImageUploadBox
                onImageSelect={(file) => {
                  if (!locked) setSelectedFile(file);
                }}
                disabled={locked}
              />

              {/* Upload button */}
              {selectedFile && !locked && (
                <button
                  onClick={handleUploadFile}
                  className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                  Upload Image
                </button>
              )}

              {/* Files */}
              {orderFiles.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-md font-semibold text-gray-800 mb-2">
                    Uploaded Files
                  </h3>

                  <div className="space-y-3">
                    {orderFiles.map(file => (
                      <div key={file.id} className="border p-3 rounded bg-gray-50">
                        <p className="text-sm font-medium">{file.filename}</p>

                        <img
                          src={orderFilesApi.getDownloadUrl(file.id)}
                          alt={file.filename}
                          className="mt-2 rounded border w-full"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Comments */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 h-fit lg:sticky lg:top-6">

              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Comments
              </h2>

              <div className="space-y-4 mb-4 max-h-96 overflow-y-auto">
                {comments.length === 0 ? (
                  <p className="text-gray-500 text-sm text-center py-8">No comments yet</p>
                ) : (
                  comments.map(c => (
                    <div
                      key={c.id}
                      className="bg-gray-50 p-3 rounded border border-gray-200"
                    >
                      <div className="flex items-start justify-between mb-1">
                        <span className="font-medium text-sm text-gray-900">
                          {c.author_name || "User"}
                        </span>
                        <span className="text-xs text-gray-500">
                          {new Date(c.created_at).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700">{c.content}</p>
                    </div>
                  ))
                )}
              </div>

              {/* Add Comment — disabled when locked */}
              <div className="border-t pt-4">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder={
                    locked
                      ? "This proof is locked. Comments disabled."
                      : "Add your feedback…"
                  }
                  disabled={locked}
                  className={`w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 
                    ${locked ? "bg-gray-100 cursor-not-allowed" : ""}`}
                  rows={3}
                />

                {!locked && (
                  <button
                    onClick={handleAddComment}
                    className="mt-2 w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                  >
                    Submit Feedback
                  </button>
                )}
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
