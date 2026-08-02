import Container from '../../common/Container';
import SectionTitle from '../../common/SectionTitle';
import CourseCard from './CourseCard';
import { COURSES } from '../../../data/courses';

/**
 * Courses ("Explore Our Courses")
 * Dark section, eight-tile grid. id="courses" is the NavLinks
 * "Teach on bytherix" scroll target.
 */
export default function Courses() {
  return (
    <section id="courses" className="bg-surface-950 py-20 sm:py-28">
      <Container>
        <SectionTitle
          heading="Explore Our Courses"
          subtext="Learn in-demand skills with hands-on projects and industry-relevant content."
          light
        />

        <div className="mt-12 grid gap-6 grid-cols-2 lg:grid-cols-4">
          {COURSES.map((course, i) => (
            <CourseCard key={course.id} course={course} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
