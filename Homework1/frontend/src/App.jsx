import './App.css'
import { useEffect, useState } from 'react'

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      const d = await fetch("http://localhost:3000/api/data");
      const json = await d.json();
      setData(json.data);
    }
    catch (err) {
      console.error(err);
      setError("Failed to load data");
    }
    finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) return <h2>Loading...</h2>
  if (error) return <h2>{error}</h2>
  if (!data) return <h2>No data found</h2>


  const promptsObj = data.prompts?.[0] || {};
  const resultsObj = data.results?.[0] || {};

  const result1 = resultsObj.result1;
  const result2 = resultsObj.result2;
  const result3 = resultsObj.result3;

  return (
    <div className="container">
      <h1 className="title">Homework Viewer</h1>

      {/* Prompts */}
      <section className="section">
        <h2 className="section-title">Prompts</h2>
        <ol className="prompts-list">
          {promptsObj.challenge1 && <li>{promptsObj.challenge1}</li>}
          {promptsObj.challenge2 && <li>{promptsObj.challenge2}</li>}
          {promptsObj.challenge3 && <li>{promptsObj.challenge3}</li>}
        </ol>
      </section>

      {/* Story */}
      {result1 && (
        <section className="section">
          <h2 className="section-title">Result 1 – Short Story</h2>
          <h3 className="story-title">{result1.title}</h3>
          <p className="story-text">{result1.text}</p>
        </section>
      )}

      {/* Result 2 */}
      {result2 && (
        <section className="section">
          <h2 className="section-title">Result 2 – “I’m a student” Contexts</h2>
          <p className="paragraph">{result2.initial}</p>
          <ul className="plain-list">
            <li><strong>Professor:</strong> {result2.professor}</li>
            <hr />
            <li><strong>Friend:</strong> {result2.friend}</li>
            <hr />
            <li><strong>Interview:</strong> {result2.interview}</li>
          </ul>
        </section>
      )}

      {result3 && (
        <section className="section">
          <h2 className="section-title">Result 3 – Weekly Meal Plan</h2>
          <p className="paragraph">{result3.initial}</p>

          <div className="meal-list">
            {Object.entries(result3.meals || {}).map(([day, info]) => {
              const { breakfast, lunch, dinner, veganOption, snacks } = info;

              const renderItems = (items) =>
                Array.isArray(items) ? items.join(" ") : items;

              return (
                <div className="meal-card" key={day}>
                  <h3 className="meal-day">{day}</h3>

                  {breakfast && (
                    <p>
                      <strong>Breakfast ({breakfast.calories} cal):</strong>{" "}
                      {renderItems(breakfast.items)}
                    </p>
                  )}

                  {veganOption && (
                    <p>
                      <strong>Vegan Option:</strong>{" "}
                      {renderItems(veganOption.description)}
                    </p>
                  )}

                  {lunch && (
                    <p>
                      <strong>Lunch ({lunch.calories} cal):</strong>{" "}
                      {renderItems(lunch.items)}
                    </p>
                  )}

                  {dinner && (
                    <p>
                      <strong>Dinner ({dinner.calories} cal):</strong>{" "}
                      {renderItems(dinner.items)}
                    </p>
                  )}

                  {snacks && (
                    <div style={{ marginTop: "0.5rem" }}>
                      <p>
                        <strong>
                          Snacks ({snacks.caloriesPerSnack} cal each):
                        </strong>
                      </p>
                      <ul className="plain-list">
                        {snacks.items.map((snack, i) => (
                          <li key={i}>{snack}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

export default App
