 import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
 import { use } from "react";
import { AuthContext } from "../../components/Context/AuthContext";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const CreateNoteForm = () => {
  const { user } = use(AuthContext);
  const axiosSecure = useAxiosSecure();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const note = {
      email: user.email,
      title: data.title,
      description: data.description,
      createdAt: new Date(),
    };

    try {
      const res = await axiosSecure.post("/notes", note);
      if (res.data.insertedId) {
        Swal.fire("Success!", "Note created successfully", "success");
        reset();
      }
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Something went wrong", "error");
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white rounded-xl shadow-md p-6 mt-10">
      <h2 className="text-2xl font-bold text-center mb-6 text-indigo-700">Create a Note</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            value={user.email}
            readOnly
            className="w-full border px-3 py-2 rounded bg-gray-100 text-gray-600"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Title</label>
          <input
            type="text"
            {...register("title", { required: true })}
            className="w-full border px-3 py-2 rounded"
            placeholder="Enter note title"
          />
          {errors.title && <p className="text-red-500 text-sm">Title is required</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea
            {...register("description", { required: true })}
            className="w-full border px-3 py-2 rounded"
            rows="5"
            placeholder="Write your note..."
          />
          {errors.description && <p className="text-red-500 text-sm">Description is required</p>}
        </div>
        <button
          type="submit"
          className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 transition w-full"
        >
          Save Note
        </button>
      </form>
    </div>
  );
};

export default CreateNoteForm;
