import { useState } from "react";
import Authors from "./components/Authors";
import Books from "./components/Books";
import NewBook from "./components/NewBook";
import { ADD_BOOK, ALL_AUTHORS, ALL_BOOKS, EDIT_AUTHOR } from "./queries";
import { useQuery, useMutation } from "@apollo/client/react";

const App = () => {
  const [page, setPage] = useState("authors");

  const authors = useQuery(ALL_AUTHORS);
  const books = useQuery(ALL_BOOKS);
  const [addBook] = useMutation(ADD_BOOK, {
    refetchQueries: [{ query: ALL_AUTHORS }, { query: ALL_BOOKS }],
  });
  const [setBorn] = useMutation(EDIT_AUTHOR, {
    refetchQueries: [{ query: ALL_AUTHORS }],
  });

  const loading = authors.loading || books.loading;

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div>
        <button onClick={() => setPage("authors")}>authors</button>
        <button onClick={() => setPage("books")}>books</button>
        <button onClick={() => setPage("add")}>add book</button>
      </div>

      <Authors
        show={page === "authors"}
        data={authors.data.allAuthors}
        action={setBorn}
      />

      <Books show={page === "books"} data={books.data.allBooks} />

      <NewBook onSubmit={addBook} show={page === "add"} />
    </div>
  );
};

export default App;
