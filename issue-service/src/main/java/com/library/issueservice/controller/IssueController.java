package com.library.issueservice.controller;

import com.library.issueservice.dto.IssueResponse;
import com.library.issueservice.entity.IssueRecord;
import com.library.issueservice.service.IssueService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/issues")
public class IssueController {
    @Autowired
    private IssueService issueService;

    @PostMapping
    public IssueResponse issueBook(@RequestBody IssueRecord issueRecord) {
        return issueService.issueBook(issueRecord);
    }

    @GetMapping
    public List<IssueResponse> getAllIssues(
            @RequestParam(required = false) Long memberId,
            @RequestParam(required = false) Long bookId) {
        if (memberId != null) {
            return issueService.getIssuesByMember(memberId);
        }
        if (bookId != null) {
            return issueService.getIssuesByBook(bookId);
        }
        return issueService.getAllIssues();
    }

    @GetMapping("/{id}")
    public IssueResponse getIssueById(@PathVariable Long id) {
        return issueService.getIssueById(id);
    }

    @PutMapping("/{id}/return")
    public IssueResponse returnBook(@PathVariable Long id) {
        return issueService.returnBook(id);
    }
    
    @PutMapping("/return")
    public IssueResponse returnBookByDetails(@RequestBody IssueRecord request) {
        return issueService.returnBookByDetails(request.getBookId(), request.getMemberId());
    }

    @DeleteMapping("/{id}")
    public void deleteIssue(@PathVariable Long id) {
        issueService.deleteIssue(id);
    }
}
