import { useEffect, useState } from "react";
import axios from "axios";

export default function ResumeHistory() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/resumes");
        // If backend sends { success: true, data: [...] }
        setResumes(res.data.data || []);
      } catch (err) {
        console.error(err);
        setResumes([]);
      } finally {
        setLoading(false);
      }
    };
    fetchResumes();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (!Array.isArray(resumes) || resumes.length === 0) return <p>No resumes uploaded yet.</p>;

  return (
    <div className="space-y-2">
      {resumes.map((resume) => (
        <div key={resume._id} className="border p-2 rounded">
          <p><strong>File:</strong> {resume.filename}</p>
          <p><strong>Uploaded At:</strong> {new Date(resume.uploadedAt).toLocaleString()}</p>
          <a
            href={`http://localhost:5000/${resume.filepath}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline"
          >
            View File
          </a>
        </div>
      ))}
    </div>
  );
}
