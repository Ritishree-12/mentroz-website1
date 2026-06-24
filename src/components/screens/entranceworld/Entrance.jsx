import React, { useState, useEffect } from "react";
import Ent from '../../../assets/en1.jpg';
import NoDataImage from '../../../assets/nodata2.jpg';
import { useSelector, useDispatch } from "react-redux";

const Entrance = () => {
    const [entrances, setEntrances] = useState([]);
    const [classes, setClasses] = useState([]);
    const [selectedClass, setSelectedClass] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("");

    const storeToken = useSelector((state) => state.auth.token);
    
    useEffect(() => {
        fetchEntrances();
    }, []);

    const fetchEntrances = async () => {
        try {
            const response = await fetch("https://mentroz-node-stage-env-vsfli.ondigitalocean.app/v1/entrance/getAllEntrances", {
                method: "GET",
                headers: {
                    Authorization:storeToken,
                    "Content-Type": "application/json",
                },
            });
            const data = await response.json();
            if (data.status === "1") {
                setEntrances(data.data.data);
                extractClasses(data.data.data);
            }
        } catch (error) {
            console.error("Error fetching entrances:", error);
        }
    };

    const extractClasses = (entrances) => {
        const allClasses = new Set();
        entrances.forEach((exam) => {
            exam.class.forEach((cls) => allClasses.add(cls));
        });
        setClasses(Array.from(allClasses));
    };

    const filterExams = () => {
        return entrances.filter((exam) => {
            const matchesClass = selectedClass ? exam.class.includes(selectedClass) : true;
            const isUpcoming = new Date(exam.entranceDate) > new Date();
            const matchesStatus = selectedStatus === "upcoming" ? isUpcoming : selectedStatus === "expired" ? !isUpcoming : true;
            return matchesClass && matchesStatus;
        });
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.heading}>Entrance Exams</h2>
            <div style={styles.filterContainer}>
                <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)} style={styles.dropdown}>
                    <option value="">All Classes</option>
                    {classes.map((cls, index) => (
                        <option key={index} value={cls}>{cls}</option>
                    ))}
                </select>
                <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} style={styles.dropdown}>
                    <option value="">All Status</option>
                    <option value="upcoming">Upcoming</option>
                    <option value="expired">Expired</option>
                </select>
            </div>
            {filterExams().length > 0 ? (
                <div style={styles.cardContainer}>
                    {filterExams().map((exam) => (
                        <div key={exam.id} style={styles.card}>
                            <img src={Ent} alt="image" style={styles.image} />
                            <div style={styles.cardContent}>
                                <h3 style={{textAlign:"center", fontSize:'22px', fontWeight:"bold", color:"#0d12fe"}}>{exam.entranceName}</h3>
                                <p style={{textAlign:"center", fontSize:'16px', fontWeight:"600", color:"#2b8b0f"}}>{exam.details}</p>
                                <p><strong>Last Date to Apply:</strong> {new Date(exam.lastDateApply).toLocaleDateString()}</p>
                                <p><strong>Exam Date:</strong> {new Date(exam.entranceDate).toLocaleDateString()}</p>
                                <p ><strong>Eligible Classes:</strong> <span style={{color:"#2c2cfe"}}>{exam.class.join(", ")}</span></p>
                               
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div style={styles.noDataContainer}>
                    <img src={NoDataImage} alt="No data found" style={styles.noDataImage} />
                    <p>No Entrance Exams Found</p>
                </div>
            )}
        </div>
    );
};

const styles = {
    container: {
        textAlign: "center",
        padding: "20px",
    },
    heading: {
        marginBottom: "20px",
    },
    filterContainer: {
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        marginBottom: "20px",
    },
    dropdown: {
        padding: "8px",
        borderRadius: "5px",
        border: "1px solid #ccc",
    },
    cardContainer: {
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "20px",
    },
    card: {
        border: "1px solid #ddd",
        borderRadius: "10px",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        backgroundColor: "#fff",
    },
    image: {
        width: "100%",
        height: "150px",
        objectFit: "cover",
    },
    cardContent: {
        textAlign: "left",
        marginTop: "10px",
        padding: "15px",
    },
    noDataContainer: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        marginTop: "20px",
    },
    noDataImage: {
        width: "300px",
        height: "auto",
    },
};

export default Entrance;
