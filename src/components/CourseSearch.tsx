"use client";

import { useState } from "react";
import type { ReactNode } from "react";

interface CourseSearchProps {
  entries: { id: string; searchText: string; card: ReactNode }[];
}

export default function CourseSearch({ entries }: CourseSearchProps) {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const matches = entries.filter(({ searchText }) =>
    searchText.toLowerCase().includes(term),
  );
  const matchingIds = new Set(matches.map(({ id }) => id));

  return (
    <>
      <div className="catalog-controls">
        <div className="search-field">
          <label htmlFor="course-search">Search courses</label>
          <input
            id="course-search"
            type="search"
            placeholder="Course code or title"
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <p className="result-count" role="status">
          {matches.length} of {entries.length} courses
        </p>
      </div>
      {matches.length === 0 && (
        <p className="empty-message">No courses match your search. Try another code or title.</p>
      )}
      <ul className="course-grid" aria-label="Courses">
        {entries.map(({ id, card }) => (
          <li key={id} hidden={!matchingIds.has(id)}>
            {card}
          </li>
        ))}
      </ul>
    </>
  );
}
