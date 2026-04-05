import { useState } from "react";

const Feedback = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    screenshots: [],
  });

  const [previews, setPreviews] = useState([]);

  // Convert image to base64
  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleChange = async (e) => {
    const { name, value, files } = e.target;

    if (name === "screenshots") {
      const fileArray = Array.from(files);

      // convert all images to base64
      const base64Images = await Promise.all(
        fileArray.map((file) => convertToBase64(file))
      );

      setFormData({ ...formData, screenshots: base64Images });
      setPreviews(base64Images);
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // get old data
    const existingData =
      JSON.parse(localStorage.getItem("feedbacks")) || [];

    // new feedback object
    const newFeedback = {
      id: Date.now(),
      title: formData.title,
      description: formData.description,
      screenshots: formData.screenshots,
      type: "suggestion", // default (you can change later)
      status: "Pending",
      date: new Date().toLocaleDateString(),
    };

    // save to localStorage
    const updatedData = [newFeedback, ...existingData];
    localStorage.setItem("feedbacks", JSON.stringify(updatedData));

    alert("Feedback submitted!");

    // reset form
    setFormData({
      title: "",
      description: "",
      screenshots: [],
    });
    setPreviews([]);
  };

  return (
    <div className="mt-10 flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-4xl bg-white shadow-lg rounded-2xl p-10 border border-gray-200">

        <h2 className="text-2xl font-semibold mb-6 text-gray-800">
          Submit Feedback
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Title */}
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-600">
              Title
            </label>
            <input
              type="text"
              name="title"
              placeholder="Enter feedback title"
              value={formData.title}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-600">
              Description
            </label>
            <textarea
              name="description"
              placeholder="Describe your issue or suggestion..."
              value={formData.description}
              onChange={handleChange}
              rows="5"
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-400"
              required
            ></textarea>
          </div>

          {/* Screenshots Upload */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-600">
              Upload Screenshots
            </label>
            <input
              type="file"
              name="screenshots"
              accept="image/*"
              multiple
              onChange={handleChange}
              className="w-full"
            />

            {/* Preview Grid */}
            {previews.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                {previews.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt="preview"
                    className="w-full h-32 object-cover rounded-lg border"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Submit */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Submit Feedback
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Feedback;