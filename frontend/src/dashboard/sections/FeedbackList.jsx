import { useState, useEffect } from "react";
import axios from "axios";
import { MessageSquare, Bug, Lightbulb } from "lucide-react";

const FeedbackList = () => {
    const [feedbacks, setFeedbacks] = useState([]);
    const [selectedFeedback, setSelectedFeedback] = useState(null);
    const [expandedImage, setExpandedImage] = useState(null);
    const [loading, setLoading] = useState(false);

    // 🔹 FETCH FROM BACKEND
    const fetchFeedbacks = async () => {
        try {
            setLoading(true);
            const res = await axios.get(
                "http://localhost:3000/api/feedback/all",
                { withCredentials: true }
            );
            setFeedbacks(res.data.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFeedbacks();
    }, []);

    // 🔹 RESOLVE FEEDBACK
    const handleResolve = async (id) => {
        try {
            await axios.put(
                `http://localhost:3000/api/feedback/update-status/${id}`,
                { status: "Resolved" },
                { withCredentials: true }
            );

            // refresh list
            fetchFeedbacks();
        } catch (error) {
            console.error(error);
        }
    };

    const getIcon = (type) => {
        if (type === "bug") return <Bug size={18} className="text-red-500" />;
        if (type === "suggestion")
            return <Lightbulb size={18} className="text-yellow-500" />;
        return <MessageSquare size={18} />;
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "Pending":
                return "bg-yellow-100 text-yellow-700";
            case "In Progress":
                return "bg-blue-100 text-blue-700";
            case "Resolved":
                return "bg-green-100 text-green-700";
            default:
                return "bg-gray-100 text-gray-600";
        }
    };

    return (
        <div className="mt-10 flex justify-center bg-gray-100 min-h-screen">
            <div className="w-full max-w-6xl bg-white shadow-xl rounded-2xl p-10">

                <h2 className="text-2xl font-semibold text-gray-800 mb-8">
                    Feedback Dashboard
                </h2>

                {loading && (
                    <p className="text-center text-gray-500">Loading...</p>
                )}

                {!loading && feedbacks.length === 0 && (
                    <p className="text-gray-500 text-center">
                        No feedback available
                    </p>
                )}

                {/* Cards */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {feedbacks.map((item) => (
                        <div
                            key={item._id}
                            className="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300"
                        >
                            {/* Top */}
                            <div className="flex justify-between items-center mb-3">
                                <div className="flex items-center gap-2">
                                    {getIcon(item.type)}
                                    <span className="text-sm text-gray-500 capitalize">
                                        {item.type}
                                    </span>
                                </div>

                                <span
                                    className={`text-xs px-2 py-1 rounded-full ${getStatusColor(
                                        item.status
                                    )}`}
                                >
                                    {item.status}
                                </span>
                            </div>

                            {/* Title */}
                            <h3 className="text-lg font-semibold text-gray-800">
                                {item.title}
                            </h3>

                            {/* Description */}
                            <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                                {item.description}
                            </p>

                            {/* Screenshot */}
                            {item.screenshots?.length > 0 && (
                                <div className="relative mt-4">
                                    <img
                                        src={item.screenshots[0]}
                                        alt="preview"
                                        onClick={() => setExpandedImage(item.screenshots[0])}
                                        className="w-full h-36 object-cover rounded-lg cursor-pointer hover:scale-105 transition"
                                    />

                                    {item.screenshots.length > 1 && (
                                        <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center text-white text-sm font-medium">
                                            +{item.screenshots.length - 1} more
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Footer */}
                            <div className="flex justify-between items-center mt-4 text-sm">
                                <span className="text-gray-400">
                                    {new Date(item.createdAt).toLocaleDateString()}
                                </span>

                                <div className="flex gap-3 items-center">
                                    {item.screenshots?.length > 1 && (
                                        <button
                                            onClick={() => setSelectedFeedback(item)}
                                            className="text-blue-500 hover:underline"
                                        >
                                            View Details
                                        </button>
                                    )}

                                    <button
                                        onClick={() => handleResolve(item._id)}
                                        className="bg-green-100 text-green-700 px-4 py-1.5 rounded-full font-medium hover:bg-green-200 transition"
                                    >
                                        Resolved
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* MODAL */}
                {selectedFeedback && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                        <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl p-6 relative max-h-[90vh] overflow-y-auto">

                            <button
                                onClick={() => setSelectedFeedback(null)}
                                className="absolute top-4 right-4 text-gray-500 hover:text-black text-lg"
                            >
                                ✕
                            </button>

                            <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                                {selectedFeedback.title}
                            </h3>

                            <p className="text-gray-500 mb-4">
                                {selectedFeedback.description}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {selectedFeedback.screenshots.map((img, index) => (
                                    <img
                                        key={index}
                                        src={img}
                                        alt="preview"
                                        onClick={() => setExpandedImage(img)}
                                        className="w-full rounded-xl shadow-sm hover:shadow-md transition cursor-pointer hover:scale-105"
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* FULL IMAGE */}
                {expandedImage && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
                        <div className="relative max-w-3xl w-full p-4">

                            <button
                                onClick={() => setExpandedImage(null)}
                                className="absolute top-2 right-2 text-white text-2xl"
                            >
                                ✕
                            </button>

                            <img
                                src={expandedImage}
                                alt="expanded"
                                className="w-full max-h-[80vh] object-contain rounded-xl shadow-xl"
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default FeedbackList;