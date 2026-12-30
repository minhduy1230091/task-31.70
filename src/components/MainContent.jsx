import PageTitle from './PageTitle';
import CourseList from './CourseList';

function MainContent() {
  return (
    <main>
      <PageTitle />
      <p>
        Devcamp là nền tảng học tập trực tuyến giúp bạn nâng cao kỹ năng và phát
        triển sự nghiệp một cách hiệu quả.
      </p>
      <CourseList />
    </main>
  );
}

export default MainContent;
