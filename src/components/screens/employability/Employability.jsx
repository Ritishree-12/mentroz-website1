import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setContentCode } from "../../../features/authSlice";
import { FaLock } from "react-icons/fa"; // Import lock icon

const Employability = () => {
    const [contents, setContents] = useState([]);
    const navigate = useNavigate();
    const storeToken = useSelector((state) => state.auth.token);
    const subscriptionType = useSelector((state) => state.auth.subscriptionType);
    console.log('Employability', subscriptionType)
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch("https://mentroz-node-stage-env-vsfli.ondigitalocean.app/v1/content/getContents", {
                    method: "GET",
                    headers: {
                        "Authorization": storeToken,
                        "Content-Type": "application/json",
                    },
                });

                const data = await response.json();
                if (data.status === "1" && data.data.contents.length > 0) {
                    setContents(data.data.contents);
                    dispatch(setContentCode(data.data.contents[0].contentCode));
                }
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };

        fetchData();
    }, [dispatch, storeToken]);

    return (
        <div>
            <p className="text-xl font-semibold text-center mb-4">Program</p>

            <div className=" p-2 rounded-lg mb-6 text-center" style={{ backgroundColor: "#3562fd", marginBottom:20 , }}>
                <p className="font-semibold" style={{color:"#fff"}}>Chapter completed: 0/34</p>
                <p style={{color:"#fff"}}>Average score: --</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
                {contents.map((card, index) => {
                    const isUnlocked = subscriptionType === "PAID" || index < 2;

                    return (
                        <div
                            key={index}
                            className={`relative p-4 rounded-lg w-full overflow-hidden ${
                                isUnlocked ? "bg-blue-100" : "bg-gray-400 text-gray-700"
                            }`}
                        >
                            <h2 className="font-semibold text-lg" style={{fontSize:22, fontWeight:"bold"}}>{card.title}</h2>
                            <p className="text-sm mt-2">{card.description}</p>

                            {isUnlocked ? (
                                <div className="flex flex-col sm:flex-row gap-2 mt-4" style={{}}>
                                    <a href={card.url} target="_blank" rel="noopener noreferrer">
                                        <button 
                                            className="text-white px-4 rounded w-full sm:w-auto"
                                            style={{backgroundColor:"blue",fontSize:12}}
                                        >
                                            Lesson
                                        </button>
                                    </a>
                                    <button
                                        onClick={() => navigate('/main-layout/assessment')}
                                        className="text-white rounded w-full sm:w-auto"
                                        style={{backgroundColor:"blue", width:"100px", fontSize:12}}
                                    >
                                        Assessment
                                    </button>
                                </div>
                            ) : (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <FaLock className="text-white text-3xl" />
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Employability;
