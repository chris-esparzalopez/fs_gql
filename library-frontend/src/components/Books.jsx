const Books = (props) => {
  if (!props.show) {
    return null;
  }

  const books = props.data.books;
  const genres = props.data.genres;

  return (
    <div>
      <h2>{props.onFilter ? "books" : "recommendations"}</h2>
      {props.data.selected && (
        <p>
          {props.onFilter ? "in genre " : "books in your favorite genre "}
          <b>{props.data.selected}</b>
        </p>
      )}
      <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>published</th>
          </tr>
          {books.map((a) => (
            <tr key={a.id}>
              <td>{a.title}</td>
              <td>{a.author.name}</td>
              <td>{a.published}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {genres && (
        <div>
          {genres.map((genre) => (
            <button key={genre} onClick={() => props.onFilter(genre)}>
              {genre}
            </button>
          ))}
          <button onClick={() => props.onFilter("")}>All genres</button>
        </div>
      )}
    </div>
  );
};

export default Books;
