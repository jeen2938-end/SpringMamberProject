package org.cloud.member.service;

import java.util.List;

import org.cloud.member.DTO.MemberDto;
import org.cloud.member.mapper.MemberMapper;
import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class MemberServiceImple implements MemberService {
	
	private final MemberMapper memberMapper; // MemberMapper.java 를 불러옴

	// 조회 기능 오버라이딩
	@Override
	public List<MemberDto> selectMemberList() throws Exception {
		return memberMapper.selectMemberList();
	}
	
	// 상세 조회 기능 오버라이딩
	@Override
	public MemberDto selectMemberDetail(String id) throws Exception {
		return memberMapper.selectMemberDetail(id);
	}

	// 등록 기능 오버라이딩
	@Override
	public void insertMember(MemberDto memberDto) throws Exception {
		memberMapper.insertMember(memberDto);
	}

	// 수정 기능 오버라이딩
	@Override
	public void updateMember(MemberDto memberDto) throws Exception {
		memberMapper.updateMember(memberDto);
	}

	// 삭제 기능 오버라이딩
	@Override
	public void deleteMember(String id) throws Exception {
		memberMapper.deleteMember(id);
		
	}
	
}
