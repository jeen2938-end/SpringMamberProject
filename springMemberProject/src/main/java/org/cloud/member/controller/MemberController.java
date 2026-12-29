package org.cloud.member.controller;

import java.util.List;

import org.cloud.member.DTO.MemberDto;
import org.cloud.member.service.MemberService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

import lombok.RequiredArgsConstructor;

@Controller
@RequestMapping("/member") // localhost:8080/member
@RequiredArgsConstructor
public class MemberController {

	private final MemberService memberService; // MemberService.java 와 연결

	// 조회 기능 메서드
	@RequestMapping("/openMemberList.do") // localhost:8080/member/openMemberList.do
	public String selectMemberList(Model model) throws Exception {
		List<MemberDto> memberList = memberService.selectMemberList(); // 정보를 모아둘 리스트
		model.addAttribute("memberList", memberList);
		return "member/memberList"; // 조회 화면(src/main/resources/templates/member/memberList.html)과 연결
	}
	
	// 상세 조회 메서드
	@RequestMapping("/memberDetail.do") // localhost:8080/member/memberDetail.do
	public String selectMemberDetail(@RequestParam("id") String id, Model model) throws Exception {
		MemberDto member = memberService.selectMemberDetail(id);
		model.addAttribute("member", member);
		return "member/memberDetail";
	}
	
	// 회원 등록 화면 열기
	@GetMapping("/openMemberInsert.do")
	public String openMemberInsert() {
	    return "member/memberInsert";
	}
	
	// 등록 기능 메서드
	@PostMapping("/insertMember.do")
	public String insertMember(MemberDto member) throws Exception {
	    memberService.insertMember(member);
	    return "redirect:/member/openMemberList.do";
	}
	
	// 수정 기능 메서드
	@PostMapping("/updateMember.do")
	public String updateMember(MemberDto member) throws Exception {
	    memberService.updateMember(member);
	    return "redirect:/member/openMemberList.do";
	}
	
	// 삭제 기능 메서드
	@GetMapping("/deleteMember.do")
	public String deleteMember(@RequestParam("id") String id) throws Exception {
		 memberService.deleteMember(id);
		 return "redirect:/member/openMemberList.do";
	}
}
