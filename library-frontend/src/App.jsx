import { useState } from "react";
import Authors from "./components/Authors";
import Books from "./components/Books";
import NewBook from "./components/NewBook";
import {
  ADD_BOOK,
  ALL_AUTHORS,
  ALL_BOOKS,
  ALL_GENRES,
  EDIT_AUTHOR,
  ME,
} from "./queries";
import { useApolloClient, useQuery, useMutation } from "@apollo/client/react";
import Notify from "./components/Notify";
import Login from "./components/Login";

const App = () => {
  const [page, setPage] = useState("authors");
  const [token, setToken] = useState(
    localStorage.getItem("library-user-token"),
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [genreQuery, setGenreQuery] = useState("");

  const authors = useQuery(ALL_AUTHORS);
  const books = useQuery(ALL_BOOKS, { variables: { genre: genreQuery } });
  console.log(
    "genreQuery:",
    JSON.stringify(genreQuery),
    "books:",
    books.data?.allBooks.length,
  );
  const genres = useQuery(ALL_GENRES);
  const [addBook] = useMutation(ADD_BOOK, {
    refetchQueries: [{ query: ALL_AUTHORS }, { query: ALL_GENRES }],
    update(cache) {
      cache.evict({ fieldName: "allBooks" });
    },
  });
  const [setBorn] = useMutation(EDIT_AUTHOR, {
    refetchQueries: [{ query: ALL_AUTHORS }],
  });

  const user = useQuery(ME, { skip: !token });

  const client = useApolloClient();

  const loading = authors.loading || books.loading || genres.loading;

  const notify = (message) => {
    setErrorMessage(message);
    setTimeout(() => {
      setErrorMessage(null);
    }, 10000);
  };

  const onLogout = () => {
    setToken(null);
    localStorage.clear();
    client.resetStore();
  };

  const onFilter = (value) => {
    setGenreQuery(value);
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div>
        <button onClick={() => setPage("authors")}>authors</button>
        <button
          onClick={() => {
            setPage("books");
            setGenreQuery("");
          }}
        >
          books
        </button>
        {token && <button onClick={() => setPage("add")}>add book</button>}
        <button
          onClick={() => {
            setPage("recommend");
            setGenreQuery(user.data.me.favoriteGenre);
          }}
        >
          recommend
        </button>
        {token ? (
          <button onClick={onLogout}>logout</button>
        ) : (
          <button onClick={() => setPage("login")}>login</button>
        )}
      </div>
      {errorMessage && <Notify errorMessage={errorMessage} />}

      <Authors
        show={page === "authors"}
        data={authors.data.allAuthors}
        action={setBorn}
        token={token}
      />

      <Books
        show={page === "books"}
        data={{
          books: books.data.allBooks,
          genres: genres.data.allGenres,
          selected: genreQuery,
        }}
        onFilter={onFilter}
      />

      <Books
        show={page === "recommend"}
        data={{
          books: books.data.allBooks,
          selected: genreQuery,
        }}
      />

      <NewBook onSubmit={addBook} show={page === "add"} />
      <Login
        onSubmit={setToken}
        setError={notify}
        show={page === "login"}
        setPage={setPage}
      />
    </div>
  );
};

export default App;
