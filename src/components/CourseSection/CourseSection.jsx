
import CourseCard from "./ModuleCard/ModuleCard";
import "./course.css"
import sectionContent,{courseModules} from "../../../app/data/CourseSection/sectionContent";

export default function CourseSection() {
  return (
    <section id="course" className="course-section">
      <div className="container">

        <div className="course-header">
          <h2>
            {sectionContent.heading}<br/>
            {sectionContent.secondHeading}
          </h2>
          <p>{sectionContent.subtext}</p>
        </div>

        <div className="modules-grid">
          {courseModules.map((module) => (
            <CourseCard key={module.id} {...module} />
          ))}
        </div>

      </div>
    </section>
  );
}
