import CourseCard from "@/components/CourseCard";
import CourseSearch from "@/components/CourseSearch";

const courses = [
  { id: "c1", code: "CPEPE361", title: "Software Dev 1", units: 3 },
  { id: "c2", code: "CPE363", title: "Software Design", units: 3 },
  { id: "c3", code: "ES085", title: "Computer Prog 2", units: 2 },
  { id: "c4", code: "CPE463", title: "Computer Arch", units: 4 },
];

export default function CoursesPage() {
  const entries = courses.map((course) => ({
    id: course.id,
    searchText: `${course.code} ${course.title}`,
    card: (
      <CourseCard
        key={course.id}
        code={course.code}
        title={course.title}
        units={course.units}
      />
    ),
  }));

  return (
    <main>
      <header className="page-header">
        <div className="shell">
          <p className="program">CIT-U Computer Engineering · First semester</p>
          <h1>Course Load Planner</h1>
        </div>
      </header>
      <div className="shell catalog">
        <CourseSearch entries={entries} />
      </div>
    </main>
  );
}
