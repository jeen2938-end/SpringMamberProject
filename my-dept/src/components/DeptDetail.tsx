// react 함수 가져오기
import { useEffect, useState } from "react";

// router 함수 가져오기
import { Link, useParams, useNavigate } from "react-router-dom";

// 부서 CRUD API 함수 가져오기
import { deptApi } from "../api/axiosInstance";

// 부서 데이터 타입 가져오기
import type { Dept } from "../types/Dept";

// 부서 목록 CSS 재사용
import "./DeptList.css";

// 부서 상세 화면 전용 CSS
import "./DeptDetail.css";

export default function DeptDetail() {
  // URL에서 부서 번호 가져오기
  const { deptno } = useParams<{ deptno: string }>();

  // 페이지 이동 기능
  const navigate = useNavigate();

  // 서버에서 받아온 부서 상세 정보를 저장하는 상태 변수
  const [dept, setDept] = useState<Dept | null>(null);

  // 상세 정보 조회 중인지 확인
  const [isLoading, setIsLoading] = useState(true);

  // 화면이 나타나거나 부서 번호가 변경되면 상세 조회
  useEffect(() => {
    // 부서 번호가 없으면(!deptno) 조회하지 않음
    if (!deptno) {
      setIsLoading(false);
      return;
    }

    // Spring Boot에 부서 상세 정보 요청
    deptApi
      .getDetail(Number(deptno))
      .then((response) => {
        // 서버에서 받은 부서 정보를 상태 변수에 저장
        setDept(response.data);
      })
      .catch((error) => {
        // 조회 실패 시 오류 출력
        console.error("부서 상세 조회 실패:", error);
      })
      .finally(() => {
        // 조회 처리 종료
        setIsLoading(false);
      });
  }, [deptno]);

  // 부서 삭제 처리 함수
  const handleDelete = async () => {
    // 부서 정보가 없으면 삭제하지 않음
    if (!dept) return;

    // 삭제 여부 확인
    const isConfirmed = window.confirm(
      `${dept.deptno}번 부서를 정말 삭제하시겠습니까?`,
    );

    // 취소 버튼을 누르면 삭제하지 않음
    if (!isConfirmed) return;

    try {
      // Spring Boot에 부서 삭제 요청
      await deptApi.delete(dept.deptno);

      alert("부서가 삭제되었습니다.");

      // 삭제 완료 후 부서 목록 화면으로 이동
      navigate("/dept/list");
    } catch (error) {
      // 삭제 실패 시 오류 출력
      console.error("부서 삭제 실패:", error);
      alert("부서 삭제에 실패했습니다.");
    }
  };

  // 상세 정보 조회 중 표시
  if (isLoading) {
    return <p>부서 정보를 불러오는 중...</p>;
  }

  // 조회된 부서가 없으면 안내 메시지 표시
  if (!dept) {
    return <p>부서 정보를 찾을 수 없습니다.</p>;
  }

  // 부서 상세 화면
  return (
    <div className="dept-container dept-detail">
      {/* 부서 상세정보 화면 영역 */}
      <h2>부서 상세 정보</h2>
      <table>
        <tbody>
          <tr>
            <th>부서 번호</th>
            <td>{dept.deptno}</td>
          </tr>

          <tr>
            <th>부서 이름</th>
            <td>{dept.dname}</td>
          </tr>

          <tr>
            <th>부서 위치</th>
            <td>{dept.loc}</td>
          </tr>
        </tbody>
      </table>

      {/* 부서 화면 이동 및 삭제 버튼 영역 */}
      <div className="dept-detail-actions">
        {/* 부서 목록 화면으로 이동 */}
        <Link to="/dept/list">목록</Link>

        {/* 부서 수정 화면으로 이동 */}
        <Link to={`/dept/edit/${dept.deptno}`}>수정</Link>

        {/* 부서 삭제 버튼 */}
        <button type="button" onClick={handleDelete}>
          삭제
        </button>
      </div>
    </div>
  );
}
