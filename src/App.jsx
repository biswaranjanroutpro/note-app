import { useEffect, useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [notes, setNotes] = useState(() => {
    const stored = localStorage.getItem("notes");
    return stored ? JSON.parse(stored) : [];
  });

  const submitHandler = (e) => {
    e.preventDefault();

    const copyNotes = [...notes];

    copyNotes.push({ title, details });
    setNotes(copyNotes);
    console.log(notes);
    console.log("form submitted");
    setTitle("");
    setDetails("");
  };

  const deleteNote = (idx) => {
    const copyNotes = [...notes];
    copyNotes.splice(idx, 1);
    setNotes(copyNotes);
  };

  // get all store notes
  // useEffect(() => {
  //   const storeNotes = localStorage.getItem("notes");
  //   console.log(storeNotes);
  //   if (storeNotes) {
  //     setNotes(JSON.parse(storeNotes));
  //   }
  // }, []);

  // store notes in locale storage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  return (
    <div className="h-screen bg-black text-white lg:flex">
      <form
        className="gap-4 flex-col flex items-start p-10 lg:w-1/2"
        onSubmit={submitHandler}
      >
        <h1 className="text-4xl font-bold">Add Notes</h1>

        {/* First Input for heading */}
        <input
          className="outline-none w-full px-5 py-2 border-2 rounded font-medium"
          type="text"
          placeholder="Enter notes heading"
          name=""
          id=""
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* Details Input */}
        <textarea
          className="outline-none w-full px-5 py-2 border-2 rounded h-32 font-medium"
          type="text"
          placeholder="Write details"
          name=""
          id=""
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        ></textarea>

        <button className="cursor-pointer active:scale-95 outline-none w-full bg-white text-black rounded px-5 py-2 font-medium">
          Add Note
        </button>
      </form>

      <div className="p-10 bg-gray-900 lg:w-1/2 lg:border-l-2">
        <h1 className="text-4xl font-bold">Recent Notes</h1>
        <div className="flex flex-wrap gap-5 mt-5 overflow-auto h-full items-start justify-start">
          {notes.map((note, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between items-start relative h-52 w-40 rounded-2xl bg-[url('https://imgs.search.brave.com/sKuBL99HeDVjryf0DzbovRwbTVg3ULh0RRvnyHwZmrA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMzcv/MTUyLzY4NC9zbWFs/bC9zdGlja3ktbm90/ZS1wYXBlci1iYWNr/Z3JvdW5kLWZyZWUt/cG5nLnBuZw')] text-black pt-10 pb-4 px-4 bg-cover"
            >
              <div>
                <h3 className="leading-tight text-xl font-bold">
                  {note.title}
                </h3>
                <p className="mt-2 leading-tight font-semibold text-xs text-gray-600">
                  {note.details}
                </p>
              </div>
              <button
                className="w-full bg-red-600 text-white py-1 text-xs rounded font-bold cursor-pointer active:scale-95"
                onClick={() => deleteNote(idx)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
