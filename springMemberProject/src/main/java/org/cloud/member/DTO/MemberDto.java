package org.cloud.member.DTO;

import lombok.Data;

@Data //Lombok 사용 = get/set 만들 필요 없음
public class MemberDto {
	private String id;
	private String pwd;
	private String addr;
	private String tel;
}
