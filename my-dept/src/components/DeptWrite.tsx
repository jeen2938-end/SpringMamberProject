import { useState } from "react";
import type { SubmitEvent } from "react";
import { useNavigate } from "react-router-dom";

// 부서 CRUD API 함수 가져오기
import { deptApi } from "../api/axiosInstance";

// 부서 목록의 공통 카드 스타일 재사용
import "./DeptList.css";

// 부서 등록 화면 전용 CSS
import "./DeptWrite.css";

export default function DeptWrite() {
  const navigate = useNavigate();

  // 부서 입력값을 저장하는 상태 변수
  const [deptno, setDeptno] = useState("");
  const [dname, setDname] = useState("");
  const [loc, setLoc] = useState("");

  // 등록 요청 진행 여부
  const [isLoading, setIsLoading] = useState(false);

  // 부서 등록 처리 함수
  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault(); // form 제출 시 페이지 새로고침 방지

    // 부서 번호와 이름이 입력되었는지 확인
    if (!deptno.trim() || !dname.trim()) {
      alert("부서 번호와 부서 이름을 입력해 주세요.");
      return;
    }

    // 부서 번호가 올바른 정수인지 확인
    const deptNumber = Number(deptno);

    if (!Number.isSafeInteger(deptNumber) || deptNumber <= 0) {
      alert("부서 번호는 양의 정수로 입력해 주세요.");
      return;
    }

    // 등록 요청 중에는 중복 제출 방지
    if (isLoading) return;

    try {
      setIsLoading(true); // 등록 시작

      // Spring Boot에 부서 등록 요청
      await deptApi.insert({
        deptno: deptNumber,
        dname: dname,
        loc: loc,
      });

      alert("부서가 등록되었습니다.");

      // 등록 성공 후 부서 목록 화면으로 이동
      navigate("/dept/list");
    } catch (error) {
      // 등록 실패 시 오류 출력
      console.error("부서 등록 실패:", error);
      alert("부서 등록에 실패했습니다.");
    } finally {
      setIsLoading(false); // 등록 처리 종료
    }
  };

  // 부서 등록 화면
  return (
    // <div className="dept-container">
    // 공통 카드 디자인과 등록 화면 전용 CSS 적용
    <div className="dept-container dept-write">
      {/* 부서 등록 화면의 제목 */}
      <h2>부서 등록</h2>

      {/* 등록 버튼을 누르면 handleSubmit 실행 */}
      <form onSubmit={handleSubmit}>
        {/* 부서 번호 입력 영역 */}
        <div>
          {/* 입력창의 제목 */}
          <label htmlFor="deptno">부서 번호</label>

          <input
            id="deptno" // label의 htmlFor와 연결
            type="number" // 숫자 입력창
            value={deptno} // 상태 변수의 값을 입력창에 표시
            onChange={(e) => setDeptno(e.target.value)}
            required // 필수 입력
          />
        </div>

        {/* 부서 이름 입력 영역 */}
        <div>
          <label htmlFor="dname">부서 이름</label>

          <input
            id="dname"
            type="text" // 문자 입력창
            value={dname}
            onChange={(e) => setDname(e.target.value)}
            maxLength={20} // 최대 20글자
            required
          />
        </div>

        {/* 부서 위치 입력 영역 */}
        <div>
          <label htmlFor="loc">부서 위치</label>

          <input
            id="loc"
            type="text"
            value={loc}
            onChange={(e) => setLoc(e.target.value)}
            maxLength={20}
          />
        </div>

        {/* 부서 등록 버튼 */}
        <button type="submit" disabled={isLoading}>
          {isLoading ? "등록 중..." : "부서 등록"}
        </button>

        {/* 부서 목록 화면("http://localhost:5173/dept/list")으로 돌아가는 버튼 */}
        <button type="button" onClick={() => navigate("/dept/list")}>
          목록으로
        </button>
      </form>
    </div>
  );
}
