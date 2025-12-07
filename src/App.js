import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

const questions = [
  {
    question: "Which protocol is used to fetch resources on the web?",
    options: ["FTP", "HTTP", "SMTP", "SSH"],
    answer: "HTTP",
  },
  {
    question: "What does API stand for?",
    options: [
      "Applied Program Internet",
      "Application Programming Interface",
      "Advanced Protocol Integration",
      "Automated Process Input",
    ],
    answer: "Application Programming Interface",
  },
  {
    question: "Which language is used to style web pages?",
    options: ["HTML", "CSS", "Python", "C#"],
    answer: "CSS",
  },
  {
    question: "JavaScript is a ______ language?",
    options: ["Markup", "Styling", "Programming", "Database"],
    answer: "Programming",
  },
  {
    question: "Which tag is used to display images?",
    options: ["<img>", "<image>", "<pic>", "<media>"],
    answer: "<img>",
  },
];

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [timer, setTimer] = useState(20);

  const handleLogin = () => {
    setLoggedIn(true);
   
    setIndex(0);
    setSelected("");
    setScore(0);
    setFinished(false);
    setTimer(20);
  };

  const handleNext = () => {
    if (index + 1 === questions.length) {
      setFinished(true);
    } else {
      setIndex((prev) => prev + 1);
      setSelected("");
      setTimer(20);
    }
  };

  const handleSubmit = () => {
    if (selected === questions[index].answer) {
      setScore((s) => s + 1);
    }
    handleNext();
  };


  useEffect(() => {
    if (!loggedIn || finished) return;

    if (timer === 0) {
      handleNext();
      return;
    }

    const id = setInterval(() => setTimer((t) => t - 1), 2000);
    return () => clearInterval(id);
   
  }, [timer, loggedIn, finished]);

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      {!loggedIn ? (
        <div className="text-center start-card">
          <h1 className="mb-4">Start Exam</h1>
          <button className="btn btn-primary px-4 py-2" onClick={handleLogin}>
            Start
          </button>
        </div>
      ) : finished ? (
        <div className="text-center end-card">
          <h1 className="mb-3">Exam Finished</h1>
          <h3>
            Your Score: {score} / {questions.length}
          </h3>
        </div>
      ) : (
        <div className="card p-4 shadow-lg border border-primary" style={{ width: "450px" }}>
          <h3 className="text-center mb-1">
            Question {index + 1} / {questions.length}
          </h3>

          <div className="text-center mb-2">
            <small className="fw-semibold ">Time left: </small>
            <span className="fw-bold">{timer}s</span>
          </div>

          <p className="text-center fw-bold">{questions[index].question}</p>

          <div className="row mt-2">
            {questions[index].options.map((opt, i) => (
              <div key={i} className="col-6 mb-3 d-flex justify-content-center">
                <label className="option-box d-flex align-items-center gap-2 w-100">
                  <input
                    type="radio"
                    name="answer"
                    value={opt}
                    checked={selected === opt}
                    onChange={() => setSelected(opt)}
                    className="hidden-radio"
                  />
                  <span>{opt}</span>
                </label>
              </div>
            ))}
          </div>

          <button
            className="btn btn-success w-100 mt-3"
            onClick={handleSubmit}
            disabled={!selected}
          >
            Submit
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
