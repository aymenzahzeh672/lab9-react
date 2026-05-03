import { useState, useEffect } from "react";

/*
 Warm-up

Q: Where does real data come from?
A: APIs (servers).

Q: Problems?
A: Slow loading, errors, no connection.

Q: Fetch on every keystroke?
A: No → better to control it.
*/

// Step 1 – API base
const API_BASE = "https://hn.algolia.com/api/v1/search?query=";

// Reusable input
const InputWithLabel = ({ id, value, onInputChange, children }) => (
  <div>
    <label htmlFor={id}>{children}</label>
    <input
      id={id}
      type="text"
      value={value}
      onChange={(e) => onInputChange(e.target.value)}
    />
  </div>
);

// Item
const Item = ({ story, onRemoveItem }) => (
  <div>
    <h3>
      <a href={story.url} target="_blank" rel="noreferrer">
        {story.title}
      </a>
    </h3>
    <p>{story.author}</p>
    <button onClick={() => onRemoveItem(story.objectID)}>Delete</button>
  </div>
);

// List
const List = ({ stories, onRemoveItem }) => (
  <div>
    {stories.map((story) => (
      <Item key={story.objectID} story={story} onRemoveItem={onRemoveItem} />
    ))}
  </div>
);

const App = () => {
  // search input
  const [searchTerm, setSearchTerm] = useState("");

  // Step 13 – URL state
  const [url, setUrl] = useState(API_BASE + "react");

  // stories state
  const [stories, setStories] = useState([]);

  // Step 7 – loading
  const [isLoading, setIsLoading] = useState(false);

  // Step 9 – error
  const [isError, setIsError] = useState(false);

  // Step 2 + 15 – fetch with useEffect
  useEffect(() => {
    if (!url) return;

    setIsLoading(true);
    setIsError(false);

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setStories(data.hits); // Step 4
        setIsLoading(false);
      })
      .catch(() => {
        setIsError(true);
        setIsLoading(false);
      });
  }, [url]);

  // Step 14 – submit handler
  const handleSubmit = () => {
    if (searchTerm === "") return;
    setUrl(API_BASE + searchTerm);
  };

  // delete
  const handleRemove = (id) => {
    setStories(stories.filter((story) => story.objectID !== id));
  };

  return (
    <div>
      <h1>🚀 Hacker News API</h1>

      <InputWithLabel
        id="search"
        value={searchTerm}
        onInputChange={setSearchTerm}
      >
        Search:
      </InputWithLabel>

      {/* Step 12 – button */}
      <button onClick={handleSubmit} disabled={!searchTerm}>
        Submit
      </button>

      {/* Step 10 – error */}
      {isError && <p>Something went wrong...</p>}

      {/* Step 8 – loading */}
      {isLoading ? (
        <p>Loading ...</p>
      ) : (
        <List stories={stories} onRemoveItem={handleRemove} />
      )}
    </div>
  );
};

export default App;

/*
🧠 ANSWERS

Step 1:
Q: Why separate API?
A: Cleaner and reusable.

--------------------------------

Step 2:
Q: When effect runs?
A: When url changes.

--------------------------------

Step 4:
Q: API structure?
A: data.hits (array).

--------------------------------

Step 5:
Q: Why no filtering?
A: API already filters.

--------------------------------

Step 8:
Q: During fetch?
A: Show loading.

--------------------------------

Step 9:
Q: Error?
A: Show message.

--------------------------------

Step 14:
Q: Why separate searchTerm & url?
A: Control when fetch happens.

--------------------------------

Step 17:

Q: Why useEffect?
A: To handle async side effects.

Q: Loading vs error?
A: Loading = waiting, Error = failed.

Q: Why control fetch?
A: Avoid unnecessary requests.
*/