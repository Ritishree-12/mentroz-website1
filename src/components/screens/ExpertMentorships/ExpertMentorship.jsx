import React, { useState, useEffect } from 'react';
import './ExpertMentorship.css';
import { useSelector, useDispatch } from "react-redux";

const MentorSession = ({ session, sessionNumber }) => {
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    // const [confirmedDate, setConfirmedDate] = useState('');
    // const [confirmedTime, setConfirmedTime] = useState('');
    const [updatedDate, setUpdatedDate] = useState('Will Be Updated Soon');
    const [updatedTime, setUpdatedTime] = useState('Will Be Updated Soon');
    const [meetingLink, setMeetingLink] = useState(null);
    const [requested, setRequested] = useState(false);
    const [loading, setLoading] = useState(false);

    const storeToken = useSelector((state) => state.auth.token);
  

    // Fetch the scheduled date & time when the component mounts
    useEffect(() => {
        const fetchScheduledDate = async () => {
            try {
                const response = await fetch(
                    'https://mentroz-node-stage-env-vsfli.ondigitalocean.app/v1/mentor/getMentorById',
                    {
                        method: 'GET',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': storeToken,
                        }
                    }
                );

                const data = await response.json();
                console.log('updated dataaaaaaaaaaaa', data)
                if (response.ok && data.status === "1") {
                    const sessionData = data.data.find(item => item.session === sessionNumber);

                    if (sessionData) {
                        setUpdatedDate(sessionData.scheduledDate 
                            ? new Date(sessionData.scheduledDate).toLocaleDateString() 
                            : "Will Be Updated Soon");

                        setUpdatedTime(sessionData.scheduledDate 
                            ? new Date(sessionData.scheduledDate).toLocaleTimeString() 
                            : "Will Be Updated Soon");

                        setMeetingLink(sessionData.meetingLink);
                        setRequested(true); // Mark as requested if scheduledDate exists
                    }
                }
            } catch (error) {
                console.error('Error fetching scheduled date:', error);
            }
        };

        fetchScheduledDate();
    }, [sessionNumber]);

    const handleRequest = async () => {
        if (!date || !time) {
            alert('Please select both date and time.');
            return;
        }

        const requestData = {
            requestedDate: new Date(`${date}T${time}:00Z`).toISOString(),
            sessionNumber: sessionNumber
        };

        try {
            setLoading(true);
            const response = await fetch(
                'https://mentroz-node-stage-env-vsfli.ondigitalocean.app/v1/mentor/requestForExpertMentor',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': storeToken
                    },
                    body: JSON.stringify(requestData)
                }
            );

            const data = await response.json();
            setLoading(false);

            if (response.ok && data.status === "1") {
                const requestedDate = new Date(data.data.requestedDate);
                setConfirmedDate(requestedDate.toLocaleDateString());
                setConfirmedTime(requestedDate.toLocaleTimeString());
                alert('Session request sent successfully!');
            } else {
                alert(`Error: ${data.message || 'Failed to request session'}`);
            }
        } catch (error) {
            setLoading(false);
            alert('Something went wrong. Please try again.');
        }
    };

    const handleCopyLink = () => {
        if (!meetingLink) {
            alert('Meeting link is not available yet.');
            return;
        }
        navigator.clipboard.writeText(meetingLink);
        alert('Session link copied!');
    };

    return (
        <div className="card">
            {!requested ? (
                <>
                    <h3 style={{ textAlign: 'center' }}>{session}</h3>
                    <p className="expected-session">Expected session</p>
                    <div className="input-container">
                        <input 
                            type="date" 
                            value={date} 
                            onChange={(e) => setDate(e.target.value)} 
                        />
                        <span className="icon">📅</span>
                    </div>
                    <div className="input-container">
                        <input 
                            type="time" 
                            value={time} 
                            onChange={(e) => setTime(e.target.value)} 
                        />
                        <span className="icon">⏰</span>
                    </div>
                    <button className="request-button" onClick={handleRequest} disabled={loading}>
                        {loading ? 'Requesting...' : 'Request'}
                    </button>
                </>
            ) : (
                <>
                    <p><strong>Updated Date & Time</strong></p>
                    <p>Date ➝ {updatedDate}</p>
                    <p>Time ➝ {updatedTime}</p>

                    <p className="session-description" style={{ fontWeight: '600' }}>
                        Please join the session sharp on the confirmed date & time.
                    </p>

                    <div className="button-container">
                        <button className="copy-link-button" onClick={handleCopyLink} style={{whiteSpace:"nowrap"}}>
                            Copy Link 📋
                        </button>
                        {meetingLink ? (
                            <a href={meetingLink} target="_blank" rel="noopener noreferrer">
                                <button className="join-button" style={{whiteSpace:"nowrap"}}>
                                    Join
                                </button>
                            </a>
                        ) : (
                            <button className="join-button" disabled>
                                Join
                            </button>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

const ExpertMentorship = () => {
    return (
        <div className="container">
            <MentorSession session="Mentor Session 1" sessionNumber={1} />
            <MentorSession session="Mentor Session 2" sessionNumber={2} />
            <MentorSession session="Mentor Session 3" sessionNumber={3} />
        </div>
    );
};

export default ExpertMentorship;
