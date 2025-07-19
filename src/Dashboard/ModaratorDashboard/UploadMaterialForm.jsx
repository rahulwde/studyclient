import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

const UploadMaterialModal = ({ isOpen, onClose, session, user }) => {
  const [title, setTitle] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [link, setLink] = useState('');

  const handleUpload = async () => {
    if (!imageFile || !link || !title) {
      return Swal.fire("❌", "All fields are required!", "error");
    }

    const formData = new FormData();
    formData.append('image', imageFile);

    try {
      const imgbbRes = await axios.post(
        `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_API_KEY}`,
        formData
      );

      const imageUrl = imgbbRes.data.data.url;

      const materialData = {
        sessionId: session._id,
        tutorEmail: user.email,
        title,
        image: imageUrl,
        link,
      };

      const res = await axios.post('http://localhost:5000/materials', materialData);
      if (res.data.insertedId) {
        Swal.fire("✅ Success", "Materials uploaded successfully!", "success");
        onClose();
      }
    } catch (error) {
      console.error(error);
      Swal.fire("❌ Error", "Upload failed", "error");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
      <div className="bg-[#1e293b] p-6 rounded-xl shadow-2xl w-[400px] text-white">
        <h3 className="text-2xl font-semibold mb-4 text-center text-[#38bdf8]">📤 Upload Materials</h3>
        
        <input
          type="text"
          placeholder="Material Title"
          className="input input-bordered w-full mb-3 bg-[#0f172a] border-[#38bdf8] text-white placeholder-gray-300"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          value={session._id}
          readOnly
          className="input input-bordered w-full mb-3 bg-[#0f172a] border-[#64748b] text-gray-400"
        />

        <input
          type="email"
          value={user.email}
          readOnly
          className="input input-bordered w-full mb-3 bg-[#0f172a] border-[#64748b] text-gray-400"
        />

        <input
          type="file"
          className="file-input file-input-bordered w-full mb-3 bg-[#0f172a] border-[#38bdf8] text-white"
          onChange={(e) => setImageFile(e.target.files[0])}
        />

        <input
          type="text"
          placeholder="Google Drive Link"
          className="input input-bordered w-full mb-4 bg-[#0f172a] border-[#38bdf8] text-white placeholder-gray-300"
          value={link}
          onChange={(e) => setLink(e.target.value)}
        />

        <button onClick={handleUpload} className="btn bg-[#22c55e] hover:bg-[#16a34a] text-white w-full">Upload</button>
        <button onClick={onClose} className="btn btn-outline border-[#38bdf8] text-[#38bdf8] mt-3 w-full">Close</button>
      </div>
    </div>
  );
};

export default UploadMaterialModal;
