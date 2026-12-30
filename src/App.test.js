import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Devcamp CourseList with CourseCard items', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { level: 2, name: 'Danh sách khóa học' })
  ).toBeInTheDocument();
  expect(screen.getByText('Chọn khóa học phù hợp với bạn')).toBeInTheDocument();
  expect(screen.getAllByText('Khóa nổi bật').length).toBeGreaterThanOrEqual(1);
  expect(
    screen.getByText(/Phù hợp cho người mới bắt đầu/i)
  ).toBeInTheDocument();
  expect(
    screen.getByText('Lập trình Web cơ bản với HTML, CSS & JS')
  ).toBeInTheDocument();
  expect(
    screen.getByText('ReactJS Thực Chiến Từ Zero Đến Hero')
  ).toBeInTheDocument();
  expect(
    screen.getByText('Node.js & Express Xây Dựng REST API')
  ).toBeInTheDocument();
});
