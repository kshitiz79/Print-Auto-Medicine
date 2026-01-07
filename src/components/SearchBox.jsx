import React, { useState, useRef, useEffect } from "react";

export default function SearchBox({ companies = [], onSelect }) {
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState([]);
  const ref = useRef(null);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    if (!query) return setFiltered([]);
    const q = query.trim().toLowerCase();
    const f = companies.filter((c) => c.title.toLowerCase().includes(q));
    setFiltered(f.slice(0, 30));
    setActiveIndex(-1);
  }, [query, companies]);

  useEffect(() => {
    function onDoc(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setFiltered([]);
      }
    }
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  function choose(c) {
    setQuery(c.title);
    setFiltered([]);
    onSelect(c);
  }

  // keyboard navigation
  function onKey(e) {
    if (!filtered.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0 && activeIndex < filtered.length) {
        choose(filtered[activeIndex]);
      }
    }
  }

  useEffect(() => {
    if (activeIndex >= 0 && activeIndex < filtered.length) {
      // optionally scroll into view - left to the browser native behavior in most simple UIs
    }
  }, [activeIndex, filtered]);

  return (
    <div ref={ref}>
      <label className="block text-sm font-medium text-gray-700 mb-2">Search Company</label>
      <input
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          onSelect(null); // clear selection until chosen
        }}
        onKeyDown={onKey}
        placeholder="Type company name..."
        className="w-full border rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-300"
      />

      {filtered.length > 0 && (
        <ul className="mt-1 bg-white border rounded-md max-h-60 overflow-auto shadow-lg z-30">
          {filtered.map((c, idx) => (
            <li
              key={c.rowIndex}
              onClick={() => choose(c)}
              className={`px-4 py-2 cursor-pointer hover:bg-indigo-50 ${
                idx === activeIndex ? "bg-indigo-100" : ""
              }`}
            >
              <div className="font-semibold">{c.title}</div>
              <div className="text-xs text-gray-500">Row {c.rowIndex + 1}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
