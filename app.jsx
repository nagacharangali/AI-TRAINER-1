import { useState } from "react";

export default function App() { const [tab, setTab] = useState("short"); const [input, setInput] = useState(""); const [notes, setNotes] = useState("");

const generateNotes = () => { if (!input.trim()) return;

const sentences = input.split(".");
const shortNotes = sentences
  .filter((_, i) => i % 2 === 0)
  .join(". ");

setNotes(shortNotes);

};

const flashcards = input ? input.split(".").slice(0, 5).map((s, i) => ({ q: Q${i + 1}: Key concept?, a: s.trim(), })) : [];

const pyqs = [ "Explain important concept from chapter", "Write 2-mark questions", "Most expected exam questions", ];

return ( <div className="min-h-screen bg-slate-900 text-white p-4"> <h1 className="text-2xl font-bold text-center"> 📘 NAGACHARAN'S SELF STUDY AI HUB </h1>

<textarea
    className="w-full mt-4 p-2 text-black rounded"
    rows="6"
    placeholder="Paste your study content here..."
    value={input}
    onChange={(e) => setInput(e.target.value)}
  />

  <button
    onClick={generateNotes}
    className="bg-cyan-400 text-black px-4 py-2 mt-2 rounded"
  >
    Generate Study Material
  </button>

  <div className="flex justify-around mt-4">
    <button onClick={() => setTab("short")}>Short Notes</button>
    <button onClick={() => setTab("revision")}>Revision</button>
    <button onClick={() => setTab("flash")}>Flashcards</button>
    <button onClick={() => setTab("pyq")}>PYQs</button>
  </div>

  <div className="mt-4 bg-slate-800 p-4 rounded">
    {tab === "short" && (
      <div>
        <h2 className="font-bold">📌 Short Notes</h2>
        <p>{notes || "Generate to see notes"}</p>
      </div>
    )}

    {tab === "revision" && (
      <div>
        <h2 className="font-bold">🔁 Revision Notes</h2>
        <p>
          {notes
            ? "• " + notes.split(".").join("\n• ")
            : "Generate to see revision notes"}
        </p>
      </div>
    )}

    {tab === "flash" && (
      <div>
        <h2 className="font-bold">🧠 Flash Cards</h2>
        {flashcards.length ? (
          flashcards.map((f, i) => (
            <div key={i} className="mb-2">
              <p><b>{f.q}</b></p>
              <p>{f.a}</p>
            </div>
          ))
        ) : (
          <p>Generate to see flashcards</p>
        )}
      </div>
    )}

    {tab === "pyq" && (
      <div>
        <h2 className="font-bold">📝 Previous Year Questions</h2>
        <ul className="list-disc ml-6">
          {pyqs.map((q, i) => (
            <li key={i}>{q}</li>
          ))}
        </ul>
      </div>
    )}
  </div>
</div>

); }
