import { useState, useEffect } from 'react';
import { jobsApi } from '../services/jobsApi';

interface NotesBoxProps {
  jobId: string;
  initialNotes?: string;
  onNotesUpdate?: (notes: string) => void;
}

export default function NotesBox({ jobId, initialNotes = '', onNotesUpdate }: NotesBoxProps) {
  const [notes, setNotes] = useState(initialNotes);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    setNotes(initialNotes);
  }, [initialNotes]);

  const handleSave = async () => {
    try {
      setIsSaving(true);
      
      await jobsApi.update(jobId, {
        // notes: notes, need to update backend for a notes section
      });

      setLastSaved(new Date());
      setHasChanges(false);
      
      if (onNotesUpdate) {
        onNotesUpdate(notes);
      }
    } catch (error) {
      console.error('Failed to save notes:', error);
      alert('Failed to save notes. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleChange = (value: string) => {
    setNotes(value);
    setHasChanges(true);
  };

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '8px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      padding: '1.5rem',
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '1rem'
      }}>
        <div>
          <h2 style={{ 
            fontSize: '1.125rem', 
            fontWeight: '600',
            color: '#1f2937',
            margin: 0
          }}>
            Internal Notes
          </h2>
          <p style={{ 
            fontSize: '0.75rem', 
            color: '#6b7280',
            margin: '0.25rem 0 0 0'
          }}>
            Only visible to shop employees
          </p>
        </div>
        
        {lastSaved && (
          <span style={{ 
            fontSize: '0.75rem', 
            color: '#10b981' 
          }}>
            ✓ Saved {lastSaved.toLocaleTimeString()}
          </span>
        )}
      </div>

      <textarea
        value={notes}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="Add notes about this project (materials needed, special instructions, etc.)..."
        style={{
          width: '100%',
          minHeight: '150px',
          padding: '0.75rem',
          border: '1px solid #d1d5db',
          borderRadius: '6px',
          fontSize: '0.875rem',
          resize: 'vertical',
          fontFamily: 'inherit',
          lineHeight: '1.5'
        }}
        disabled={isSaving}
      />

      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '0.75rem'
      }}>
        <span style={{ 
          fontSize: '0.75rem', 
          color: hasChanges ? '#f59e0b' : '#6b7280' 
        }}>
          {hasChanges ? '⚠️ Unsaved changes' : ''}
        </span>
        
        <button
          onClick={handleSave}
          disabled={!hasChanges || isSaving}
          style={{
            padding: '0.5rem 1.5rem',
            backgroundColor: hasChanges && !isSaving ? '#3b82f6' : '#9ca3af',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '0.875rem',
            fontWeight: '500',
            cursor: hasChanges && !isSaving ? 'pointer' : 'not-allowed',
            transition: 'background-color 0.2s'
          }}
        >
          {isSaving ? 'Saving...' : 'Save Notes'}
        </button>
      </div>
    </div>
  );
}