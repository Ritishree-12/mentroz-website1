import React, { useState, useEffect } from "react";
import Nodata from "../../../assets/nodata.jpg";
import Scholar from "../../../assets/scholar1.jpg";
import { useSelector } from "react-redux";

const Scholarship = () => {
    const [scholarships, setScholarships] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedClass, setSelectedClass] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("");

    const storeToken = useSelector((state) => state.auth.token);

    const getStatus = (lastDate) => {
        const today = new Date();
        const scholarshipDate = new Date(lastDate);
        return scholarshipDate >= today ? "upcoming" : "expired";
    };

    useEffect(() => {
        const fetchScholarships = async () => {
            try {
                const response = await fetch("https://mentroz-node-stage-env-vsfli.ondigitalocean.app/v1/scholarship/getAllScholarship", {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: storeToken,
                    },
                });

                const result = await response.json();

                if (result.status === "1") {
                    setScholarships(result.data.scholarships);
                } else {
                    setError("Failed to fetch scholarships");
                }
            } catch (error) {
                setError("Error fetching data");
            } finally {
                setLoading(false);
            }
        };

        fetchScholarships();
    }, []);

    const filteredScholarships = scholarships.filter((scholarship) => {
        const matchesClass = selectedClass === "" || scholarship.classes.includes(selectedClass);
        const matchesStatus = selectedStatus === "" || getStatus(scholarship.lastDate) === selectedStatus;
        return matchesClass && matchesStatus;
    });

    if (loading) return <p className="text-center text-lg">Loading...</p>;
    if (error) return <p className="text-red-500 text-center text-lg">{error}</p>;

    return (
        <>
            {/* <Navbar /> */}

        <div className="container mx-auto p-4">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <label className="block text-lg font-semibold">Class:</label>
                    <select
                        value={selectedClass}
                        onChange={(e) => setSelectedClass(e.target.value)}
                        className="border rounded-md p-2"
                    >
                        <option value="">All Classes</option>
                        <option value="std-1">Class 1</option>
                        <option value="std-2">Class 2</option>
                        <option value="8">Class 8</option>
                        <option value="9">Class 9</option>
                        <option value="11">Class 11</option>
                    </select>
                </div>

                <div>
                    <label className="block text-lg font-semibold">Status:</label>
                    <select
                        value={selectedStatus}
                        onChange={(e) => setSelectedStatus(e.target.value)}
                        className="border rounded-md p-2"
                    >
                        <option value="">Select Status</option>
                        <option value="upcoming">Upcoming</option>
                        <option value="expired">Expired</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredScholarships.length > 0 ? (
                    filteredScholarships.map((scholarship) => (
                        <div key={scholarship.id} className="border rounded-lg shadow-md p-4">
                            <img src={Scholar} alt="Scholarship" className="w-full h-40 object-cover rounded-md" />
                            <h3 className="text-xl font-bold text-center mt-2">{scholarship.scholarshipName}</h3>
                            <p className="text-center text-green-700 font-semibold">{scholarship.description}</p>
                            <p><strong>Code:</strong> {scholarship.scholarshipCode}</p>
                            <p><strong>Last Date:</strong> {new Date(scholarship.lastDate).toLocaleDateString()}</p>
                            <p><strong>Classes:</strong> {scholarship.classes.join(", ")}</p>
                            <p><strong>Status:</strong> {getStatus(scholarship.lastDate).toUpperCase()}</p>
                            <p>
                                <strong>Link:</strong> {scholarship.link !== "no link available" ? (
                                    <a href={scholarship.link} target="_blank" rel="noopener noreferrer" className="text-blue-500">Apply Here</a>
                                ) : "Not Available"}
                            </p>
                        </div>
                    ))
                ) : (
                    <div className="flex flex-col items-center">
                        <p className="text-lg font-semibold">No scholarships available for the selected criteria.</p>
                        <img src={Nodata} alt="No Data" className="w-1/2 md:w-1/3 mt-4" />
                    </div>
                )}
            </div>
        </div>
        </>
    );
};

export default Scholarship;
