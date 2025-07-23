// StudyMaterialsBySession.jsx
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const StudyMaterialsBySession = ({ sessionId }) => {
  const axiosSecure = useAxiosSecure();

  const { data: materials = [], isLoading } = useQuery({
    queryKey: ["materials", sessionId],
    queryFn: async () => {
      const res = await axiosSecure.get(`/materials?sessionId=${sessionId}`);
      return res.data;
    },
    enabled: !!sessionId,
  });

  if (isLoading) return <p className="mt-4 text-gray-300">Loading materials...</p>;

  return (
    <div>
      <h3 className="text-xl font-bold text-white mb-4">📁 Study Materials</h3>
      {materials.length === 0 ? (
        <p className="text-gray-400">No materials found for this session.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {materials.map((item) => (
            <div key={item._id} className="bg-[#1f1f1f] p-4 rounded shadow">
              <h4 className="text-white font-semibold mb-2">{item.title}</h4>
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-40 object-cover rounded mb-2"
              />
              <div className="flex flex-wrap gap-2 mt-2">
                <a
                  href={item.image}
                  download
                  className="px-3 py-1 bg-green-600 text-white rounded"
                >
                  Download Image
                </a>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 bg-blue-600 text-white rounded"
                >
                  Visit Drive Link
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudyMaterialsBySession;
