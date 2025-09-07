import { useState } from "react";
import UploadResume from "./components/UploadResume";
import ResumeHistory from "./components/ResumeHistory";

function App() {
  const [activeTab, setActiveTab] = useState("upload");
  const [refresh, setRefresh] = useState(false);

  return (
    <div className="max-w-2xl mx-auto mt-10">
      {/* Tabs */}
      <div className="flex border-b mb-4">
        <button
          className={`px-4 py-2 ${activeTab === "upload" ? "border-b-2 border-blue-500 font-bold" : ""}`}
          onClick={() => setActiveTab("upload")}
        >
          Upload Resume
        </button>
        <button
          className={`px-4 py-2 ${activeTab === "history" ? "border-b-2 border-blue-500 font-bold" : ""}`}
          onClick={() => setActiveTab("history")}
        >
          Resume History
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "upload" && <UploadResume onUploadSuccess={() => setRefresh(!refresh)} />}
      {activeTab === "history" && <ResumeHistory key={refresh} />}
    </div>
  );
}

export default App;
