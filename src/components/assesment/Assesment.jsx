import React, { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const API_URL = "https://mentroz-node-stage-env-vsfli.ondigitalocean.app/v1/question/getAllQuestions";

const Assessment = () => {
  const [questions, setQuestions] = useState([]);
  const [userAnswers, setUserAnswers] = useState([]);
  const [score, setScore] = useState(null);
  const [showCorrectAnswers, setShowCorrectAnswers] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const storeToken = useSelector((state) => state.auth.token);
  const contentCode = useSelector((state) => state.auth.contentCode);

  useEffect(() => {
    const fetchQuestions = async () => {
      if (!contentCode) {
        setError("No content selected");
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(`${API_URL}?contentCode=${contentCode}`, {
          headers: { Authorization: storeToken },
        });

        if (response.data.status === "1") {
          const fetchedQuestions = response.data.data.map((q) => ({
            question: q.question,
            options: q.options.map((opt) => opt.text), // Ensure correct mapping
            answer: q.correct_option_index, // Ensure correct answer indexing
          }));
          setQuestions(fetchedQuestions);
          setUserAnswers(Array(fetchedQuestions.length).fill(null));
        } else {
          setError("Failed to fetch questions");
        }
      } catch (err) {
        setError("Error fetching questions");
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [contentCode]); // Dependency added

  const handleOptionChange = (questionIndex, optionIndex) => {
    const newAnswers = [...userAnswers];
    newAnswers[questionIndex] = optionIndex;
    setUserAnswers(newAnswers);
  };

  const handleSubmit = () => {
    if (!questions.length) return;

    const calculatedScore = userAnswers.reduce(
      (acc, answer, index) => (answer === questions[index].answer ? acc + 1 : acc),
      0
    );

    setScore(calculatedScore);
    setShowCorrectAnswers(true);
  };

  if (loading) return <p>Loading questions...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        width: "100%",
        maxHeight: "430px",
        display: "flex",
        flexDirection: "column",
        marginBottom: 20,
        alignItems: "center",
      }}
    >
      <h2 style={{ fontWeight: "bold", color: "#3661fe", textAlign: "center" }}>Assessment</h2>
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          paddingRight: "10px",
          marginBottom: "10px",
          width: "100%",
        }}
      >
        {questions.length > 0 ? (
          questions.map((q, index) => (
            <div key={index} style={{ marginBottom: "15px" }}>
              <p>
                <strong>
                  {index + 1}. {q.question}
                </strong>
              </p>
              {q.options.map((option, i) => {
                let backgroundColor = "";
                if (showCorrectAnswers) {
                  if (i === q.answer) {
                    backgroundColor = "lightgreen";
                  } else if (userAnswers[index] === i && userAnswers[index] !== q.answer) {
                    backgroundColor = "lightcoral";
                  }
                }
                return (
                  <label
                    key={i}
                    style={{
                      display: "block",
                      marginBottom: "5px",
                      padding: "5px",
                      backgroundColor,
                      borderRadius: "5px",
                    }}
                  >
                    <input
                      type="radio"
                      name={`question-${index}`}
                      value={i}
                      checked={userAnswers[index] === i}
                      onChange={() => handleOptionChange(index, i)}
                    />
                    {option}
                  </label>
                );
              })}
            </div>
          ))
        ) : (
          <p>No questions available.</p>
        )}
      </div>
      <button
        onClick={handleSubmit}
        style={{
          padding: "10px 20px",
          backgroundColor: "blue",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Submit
      </button>
      {score !== null && <h3>Your Score: {score} / {questions.length}</h3>}
    </div>
  );
};

export default Assessment;
