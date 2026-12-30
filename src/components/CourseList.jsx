import SectionTitle from './SectionTitle';
import CourseCard from './CourseCard';

const courses = [
  {
    id: 1,
    title: 'Lập trình Web cơ bản với HTML, CSS & JS',
    teacher: 'Nguyễn Minh Quân',
    duration: '8 tuần',
    level: 'Beginner',
    isFeatured: true,
  },
  {
    id: 2,
    title: 'ReactJS Thực Chiến Từ Zero Đến Hero',
    teacher: 'Trần Lan Anh',
    duration: '10 tuần',
    level: 'Intermediate',
    isFeatured: true,
  },
  {
    id: 3,
    title: 'Node.js & Express Xây Dựng REST API',
    teacher: 'Lê Hoàng Nam',
    duration: '12 tuần',
    level: 'Advanced',
    isFeatured: false,
  },
];

function CourseList() {
  return (
    <section>
      <SectionTitle />
      <div>
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
}

export default CourseList;
