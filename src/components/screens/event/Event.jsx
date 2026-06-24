import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Nodata from "../../../assets/nodata2.jpg";
import { useSelector, useDispatch } from "react-redux";

const Event = () => {
    const { id, eventCode } = useParams();
    const [selectedClass, setSelectedClass] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("");
    const [eventData, setEventData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [classes, setClasses] = useState([]);

    const storeToken = useSelector((state) => state.auth.token);

    useEffect(() => {
        const fetchEventData = async () => {
            try {
                const response = await fetch("https://mentroz-node-stage-env-vsfli.ondigitalocean.app/v1/event/getAllEvents", {
                    method: "GET",
                    headers: {
                        "Authorization": storeToken,
                        "Content-Type": "application/json"
                    }
                });

                if (!response.ok) {
                    throw new Error("Failed to fetch event data");
                }

                const data = await response.json();
                setEventData(data.data.events);

                // Extract unique classes from events
                const extractedClasses = [...new Set(data.data.events.flatMap(event => JSON.parse(event.classes)))];
                setClasses(extractedClasses);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchEventData();
    }, [id, eventCode]);

    // Filter events based on selected class and status
    const filteredEvents = eventData.filter(event =>
        (selectedClass ? JSON.parse(event.classes).includes(selectedClass) : true) &&
        (selectedStatus ? event.status.toLowerCase() === selectedStatus.toLowerCase() : true)
    );

    return (
        // <div className="mt-4">
          <div className="p-4">
            {/* Dropdown Filters */}
            <div className="flex justify-between items-center w-full gap-4 mb-4">
                <select
                    className="border p-2 rounded"
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                >
                    <option value="">All Classes</option>
                    {classes.map((cls, index) => (
                        <option key={index} value={cls}>{cls}</option>
                    ))}
                </select>

                <select
                    className="border p-2 rounded"
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                >
                    <option value="">Select Status</option>
                    <option value="Upcoming">Upcoming</option>
                    <option value="Expired">Expired</option>
                </select>
            </div>
        {loading ? (
            <p>Loading event data...</p>
        ) : error ? (
            <div className="flex flex-col items-center w-full gap-4 justify-center mt-6">
                <img src={Nodata} alt="Error occurred" className="w-54 h-54" />
                <p className="text-red-500 mt-2">Error: {error}</p>
            </div>
        ) : filteredEvents.length > 0 ? (
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {filteredEvents.map((event) => (
                    <div key={event.id} className="border p-4 rounded shadow-md flex flex-col">
                        <h2 className="text-lg font-bold">{event.event_name}</h2>
                        <p>{event.description}</p>
                        <p><strong>Type:</strong> {event.event_type}</p>
                        <p><strong>Location:</strong> {event.location}</p>
                        <p><strong>Start Date:</strong> {new Date(event.start_date).toDateString()}</p>
                        <p><strong>End Date:</strong> {new Date(event.end_date).toDateString()}</p>
                        <p><strong>Status:</strong> {event.status}</p>
    
                        {/* Join Event Button */}
                        <a href={event.link} target="_blank" rel="noopener noreferrer" className="mt-auto">
                            <button className="text-white px-4 py-2 rounded mt-4 hover:bg-blue-600 transition duration-300 w-full" style={{backgroundColor:"#4174dd"}}>
                                Join Event
                            </button>
                        </a>
                    </div>
                ))}
            </div>
        ) : (
            <div className="flex flex-col items-center w-full gap-4 justify-center mt-6">
                <img src={Nodata} alt="No Data Available" className="w-150 h-94" />
                <p className="text-gray-500 mt-2">No events found.</p>
            </div>
        )}
    </div>
    
    );
};

export default Event;
