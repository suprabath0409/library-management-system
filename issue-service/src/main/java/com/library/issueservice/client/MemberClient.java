package com.library.issueservice.client;

import com.library.issueservice.dto.MemberResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "member-service")
public interface MemberClient {
    @GetMapping("/members/{id}")
    MemberResponse getMemberById(@PathVariable("id") Long id);
}
