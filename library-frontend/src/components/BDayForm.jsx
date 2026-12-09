import { useState } from "react";
const BDayForm = (props) => {
  const [name, setName] = useState("");
  const [born, setBorn] = useState("");

  const submit = async (event) => {
    event.preventDefault();

    props.onSubmit({ variables: { name, born: Number(born) } });

    setName("");
    setBorn("");
  };
  return (
    <div>
      <h2>Set Birthyear</h2>
      <form onSubmit={submit}>
        <div>
          <label htmlFor="name">name</label>
          <select
            name="name"
            id="name"
            value={name}
            onChange={({ target }) => setName(target.value)}
          >
            <option value="">Select an author</option>
            {props.authors.map((author) => (
              <option key={author.id}>{author.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="born">born</label>
          <input
            name="born"
            id="born"
            value={born}
            type="number"
            onChange={({ target }) => setBorn(target.value)}
          />
        </div>
        <button type="submit">Update Author</button>
      </form>
    </div>
  );
};

export default BDayForm;
