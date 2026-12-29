// Axios 라이브러리 가져오기
import axios from "axios";

// 부서 데이터 타입 가져오기
import type { Dept } from "../types/Dept";

// 부서 등록 및 수정 시 사용할 데이터 타입
type DeptInput = Dept;

// Spring Boot 서버와 통신할 Axios 객체 생성
const api = axios.create({
  baseURL: "http://localhost:8080/dept",
  headers: {
    "Content-Type": "application/json",
  },
});

// 부서 관련 API 기능을 하나의 객체로 관리
export const deptApi = {
  // 부서 목록 조회
  // GET http://localhost:8080/dept/list
  getList: () => api.get<Dept[]>("/list"),

  // 부서 상세 조회
  // GET http://localhost:8080/dept/detail/{deptno}
  getDetail: (deptno: number) => api.get<Dept>(`/detail/${deptno}`),

  // 부서 등록
  // POST http://localhost:8080/dept/insert
  insert: (data: DeptInput) => api.post<void>("/insert", data),

  // 부서 수정
  // PUT http://localhost:8080/dept/update
  update: (data: Dept) => api.put<void>("/update", data),

  // 부서 삭제
  // DELETE http://localhost:8080/dept/delete/{deptno}
  delete: (deptno: number) => api.delete<void>(`/delete/${deptno}`),
};

// 다른 파일에서도 사용할 수 있도록 내보내기
export default api;
