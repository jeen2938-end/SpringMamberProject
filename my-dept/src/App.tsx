// React Router에서 화면 경로를 설정하는 기능 가져오기
import { Routes, Route } from "react-router-dom";

// 부서 목록 컴포넌트 가져오기
import DeptList from "./components/DeptList";

// 부서 등록 컴포넌트 가져오기
import DeptWrite from "./components/DeptWrite";

// 부서 상세 컴포넌트 가져오기
import DeptDetail from "./components/DeptDetail";

// 부서 수정 컴포넌트 가져오기
import DeptEdit from "./components/DeptEdit";

// React 최상위 화면 컴포넌트
function App() {
  return (
    <Routes>
      {/* 기본 주소로 접속하면 부서 목록 화면 표시 */}
      {/* http://localhost:5173/ */}
      <Route path="/" element={<DeptList />} />

      {/* 부서 목록 화면 */}
      {/* http://localhost:5173/dept/list */}
      <Route path="/dept/list" element={<DeptList />} />

      {/* 부서 등록 화면 */}
      {/* http://localhost:5173/dept/write */}
      <Route path="/dept/write" element={<DeptWrite />} />

      {/* 부서 상세 화면 */}
      {/* http://localhost:5173/dept/detail/50 */}
      <Route path="/dept/detail/:deptno" element={<DeptDetail />} />

      {/* 부서 수정 화면 */}
      {/* http://localhost:5173/dept/edit/50 */}
      <Route path="/dept/edit/:deptno" element={<DeptEdit />} />
    </Routes>
  );
}

// 다른 파일에서도 App 컴포넌트를 사용할 수 있도록 내보내기
export default App;
