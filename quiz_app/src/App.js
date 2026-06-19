import { useEffect, useState } from "react";

function App() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/questions")
      .then(res => res.json())
      .then(data => setQuestions(data));
  }, []);

  const answer = (ans) => {
    if (ans === questions[current].correct) {
      setScore(score + 1);
    }

    const next = current + 1;

    if (next < questions.length) {
      setCurrent(next);
    } else {
      setFinished(true);
    }
  };

  const saveScore = () => {
    fetch("http://localhost:5000/scores", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, score })
    });
  };

  if (questions.length === 0) return <h2>Loading...</h2>;

  return (
    <div style={{ textAlign: "center", padding: 20 }}>
      <h1>Quiz App</h1>

      {!finished ? (
        <div>
          <h2>{questions[current].question}</h2>

          {questions[current].answers.map((a, i) => (
            <button key={i} onClick={() => answer(a)} style={{ margin: 5 }}>
              {a}
            </button>
          ))}
        </div>
      ) : (
        <div>
          <h2>Finished!</h2>
          <p>Score: {score}/{questions.length}</p>

          <input
            placeholder="Ime"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <button onClick={saveScore}>Save</button>
        </div>
      )}
    </div>
  );
}

export default App;