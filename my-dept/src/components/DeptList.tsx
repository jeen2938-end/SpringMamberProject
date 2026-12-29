import { useEffect, useState } from "react";
import { deptApi } from "../api/axiosInstance";
import type { Dept } from "../types/Dept";
import { Link } from "react-router-dom";
import "./DeptList.css";

export default function DeptList() {
  // 서버에서 받아온 부서 목록을 저장하는 상태 변수
  const [dept, setDept] = useState<Dept[]>([]);

  // 화면이 처음 나타날 때 부서 목록 조회
  useEffect(() => {
    // Spring Boot에 부서 목록 요청
    deptApi
      .getList()
      .then((response) => {
        // 서버에서 받은 부서 목록을 상태 변수에 저장
        setDept(response.data);
      })
      .catch((error) => {
        // 조회 실패 시 오류 출력
        console.error("부서 목록 조회 실패:", error);
      });
  }, []);

  return (
    // 부서 목록 화면의 전체 영역
    // DeptList.css의 .dept-container와 연결
    <div className="dept-container">
      {/* 부서 목록 제목 */}
      <h2>부서 목록</h2>

      {/* 부서 목록 테이블 */}
      <table>
        {/* 테이블 제목 영역 */}
        <thead>
          {/* 제목 행 */}
          <tr>
            {/* 각 열의 제목 */}
            <th>부서 번호</th>
            <th>부서 이름</th>
            <th>부서 위치</th>
          </tr>
        </thead>

        {/* 테이블 데이터 영역 */}
        <tbody>
          {/* dept 배열에 들어 있는 부서들을 반복 출력 */}
          {dept.map((item) => (
            // 부서 하나당 테이블 행 하나 생성
            // key는 React가 각 행을 구별하는 고유값
            <tr key={item.deptno}>
              {/* 부서 번호 출력 */}
              <td>{item.deptno}</td>

              {/* 부서 이름 출력 및 상세 화면 링크 */}
              <td>
                <Link to={`/dept/detail/${item.deptno}`}>{item.dname}</Link>
                {/* 예시: item.deptno가 10일 경우 = /dept/detail/10*/}
              </td>

              {/* 부서 위치 출력 */}
              <td>{item.loc}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 부서 등록 화면으로 이동 */}
      <Link to="/dept/write">부서 등록</Link>
    </div>
  );
}
