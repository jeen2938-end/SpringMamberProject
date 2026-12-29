package org.cloud.member.service;

import java.util.List;

import org.cloud.member.DTO.MemberDto;

public interface MemberService {
	
	// MemberDto.java의 데이터를 담을 리스트 생성 + 조회 기능 메서드
	List<MemberDto> selectMemberList() throws Exception;
	
	// 상세 조회 기능 메서드
	MemberDto selectMemberDetail(String id) throws Exception;
	
	// 등록 기능 메서드
	void insertMember(MemberDto memberDto) throws Exception;
	
	// 수정 기능 메서드
	void updateMember(MemberDto memberDto) throws Exception;
	
	// 삭제 기능 메서드
	void deleteMember(String id) throws Exception;
}
