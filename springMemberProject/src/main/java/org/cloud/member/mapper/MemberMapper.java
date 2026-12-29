package org.cloud.member.mapper;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.cloud.member.DTO.MemberDto;

@Mapper
public interface MemberMapper {
	
	// MemberDto.javad의 값을 리스트로 만듬 + 조회 기능 메서드 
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
