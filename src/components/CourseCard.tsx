"use client";

import { useState } from "react";

interface CourseCardProps {
  code: string;
  title: string;
  units: number;
}

export default function CourseCard({ code, title, units }: CourseCardProps) {
  const [isEnrolled, setIsEnrolled] = useState(false);

  return (
    <article className="course-card" data-enrolled={isEnrolled}>
      <div className="course-meta">
        <span className="course-code">{code}</span>
        <span className="course-units">{units} units</span>
      </div>
      <h2>{title}</h2>
      <button
        type="button"
        className="enrollment-button"
        aria-pressed={isEnrolled}
        onClick={() => setIsEnrolled((previous) => !previous)}
      >
        {isEnrolled ? "Enrolled (Click to Drop)" : "Enroll Now"}
      </button>
    </article>
  );
}
