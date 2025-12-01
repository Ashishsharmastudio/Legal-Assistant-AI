import { useState } from "react";
import { api } from "../services/api";

export default function AdminUpload() {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");

  return (
    <div className="min-h-screen bg-legal-50 p-8 flex items-center justify-center">
      <div className="bg-white p-8 rounded-3xl shadow-elegant border border-legal-200 max-w-md w-full">
        <h2 className="text-2xl font-bold mb-6 font-serif text-legal-900 text-center">Upload Legal Document</h2>
        <p className="text-legal-600 mb-6 text-center text-sm">Upload PDF documents to index them into the Legal Assistant knowledge base.</p>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setMsg("");
            if (!file) return;
            try {
              const res = await api.uploadPdf(file);
              setMsg(`Uploaded ${res.file}. Indexing triggered.`);
            } catch (e) {
              setMsg(e.message);
            }
          }}
          className="space-y-6"
        >
          <div className="border-2 border-dashed border-legal-300 rounded-xl p-8 text-center hover:bg-legal-50 transition-colors cursor-pointer relative">
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <div className="text-4xl mb-2">📄</div>
            <p className="text-legal-700 font-medium">{file ? file.name : "Click or drag PDF here"}</p>
          </div>

          <button className="w-full py-3 bg-legal-600 text-white rounded-xl font-bold hover:bg-legal-700 transition-all shadow-md hover:shadow-lg">
            Upload & Index
          </button>
        </form>
        {msg && (
          <div className={`mt-4 p-3 rounded-lg text-sm text-center ${msg.includes('Uploaded') ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
            {msg}
          </div>
        )}
      </div>
    </div>
  );
}
