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

// 부서 수정 화면 전용 CSS
import "./DeptEdit.css";

export default function DeptEdit() {
  const { deptno } = useParams<{ deptno: string }>();

  // 페이지 이동 기능
  const navigate = useNavigate();

  // 서버에서 받아온 부서 정보를 저장하는 상태 변수
  const [dept, setDept] = useState<Dept | null>(null);

  // 수정 요청 진행 여부
  const [isLoading, setIsLoading] = useState(false);

  // 화면이 나타나거나 부서 번호가 변경되면 기존 부서 정보 조회
  useEffect(() => {
    // URL에 부서 번호가 없으면 조회하지 않음
    if (!deptno) return;

    // Spring Boot에 기존 부서 정보 요청
    deptApi
      .getDetail(Number(deptno))
      .then((response) => {
        // 서버에서 받은 부서 정보를 상태 변수에 저장
        setDept(response.data);
      })
      .catch((error) => {
        // 조회 실패 시 오류 출력
        console.error("부서 정보 조회 실패:", error);
      });
  }, [deptno]);

  // 부서 정보 입력값 변경 처리 함수
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // 변경된 입력창의 이름과 값 가져오기
    const { name, value } = e.target;

    // 기존 부서 정보가 없으면 변경하지 않음
    if (!dept) return;

    // 기존 부서 정보를 유지하면서 변경된 항목만 수정
    setDept({
      ...dept,
      [name]: value,
    });
  };

  // 부서 수정 처리 함수
  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault(); // form 제출 시 페이지 새로고침 방지

    // 부서 정보가 없거나 이미 수정 중이면 실행하지 않음
    if (!dept || isLoading) return;

    // 부서 이름이 비어 있는지 확인
    if (!dept.dname.trim()) {
      alert("부서 이름을 입력해 주세요.");
      return;
    }

    try {
      setIsLoading(true); // 수정 시작

      // Spring Boot에 수정된 부서 정보 전송
      await deptApi.update(dept);

      alert("부서 정보가 수정되었습니다.");

      // 수정 완료 후 해당 부서 상세 화면으로 이동
      navigate(`/dept/detail/${dept.deptno}`);
    } catch (error) {
      // 수정 실패 시 오류 출력
      console.error("부서 수정 실패:", error);
      alert("부서 수정에 실패했습니다.");
    } finally {
      setIsLoading(false); // 수정 처리 종료
    }
  };

  // 기존 부서 정보를 불러오기 전
  if (!dept) {
    return <p>부서 정보를 불러오는 중이거나 찾을 수 없습니다.</p>;
  }

  // 부서 수정 화면
  return (
    <div className="dept-container dept-edit">
      <h2>부서 수정</h2>

      {/* 수정 버튼을 누르면 handleSubmit 실행 */}
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="deptno">부서 번호</label>
          <input id="deptno" type="number" value={dept.deptno} readOnly />
        </div>

        <div>
          <label htmlFor="dname">부서 이름</label>
          <input
            id="dname"
            name="dname"
            type="text"
            value={dept.dname}
            onChange={handleChange}
            maxLength={20}
            required
          />
        </div>

        <div>
          <label htmlFor="loc">부서 위치</label>
          <input
            id="loc"
            name="loc"
            type="text"
            value={dept.loc ?? ""}
            onChange={handleChange}
            maxLength={20}
          />
        </div>

        <button type="submit" disabled={isLoading}>
          {isLoading ? "수정 중..." : "수정 완료"}
        </button>

        <Link to={`/dept/detail/${dept.deptno}`}>취소</Link>
      </form>
    </div>
  );
}
