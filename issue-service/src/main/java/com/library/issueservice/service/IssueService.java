package com.library.issueservice.service;

import com.library.issueservice.client.BookClient;
import com.library.issueservice.client.MemberClient;
import com.library.issueservice.dto.BookResponse;
import com.library.issueservice.dto.IssueResponse;
import com.library.issueservice.dto.MemberResponse;
import com.library.issueservice.entity.IssueRecord;
import com.library.issueservice.repository.IssueRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class IssueService {
    @Autowired
    private IssueRepository issueRepository;

    @Autowired
    private BookClient bookClient;

    @Autowired
    private MemberClient memberClient;

    public IssueResponse issueBook(IssueRecord issueRecord) {
        // Validate Member
        MemberResponse member = memberClient.getMemberById(issueRecord.getMemberId());
        if (member == null) {
            throw new RuntimeException("Member not found");
        }

        // Validate Book
        BookResponse book = bookClient.getBookById(issueRecord.getBookId());
        if (book == null || book.getAvailableCopies() <= 0) {
            throw new RuntimeException("Book not available");
        }

        // Decrease available copies
        book.setAvailableCopies(book.getAvailableCopies() - 1);
        bookClient.updateBook(book.getId(), book);

        issueRecord.setIssueDate(LocalDate.now());
        issueRecord.setStatus("ISSUED");
        IssueRecord savedRecord = issueRepository.save(issueRecord);
        
        return mapToResponse(savedRecord, book, member);
    }

    public List<IssueResponse> getAllIssues() {
        return issueRepository.findAll().stream()
                .map(this::mapToResponse)
                .toList();
    }

    public IssueResponse getIssueById(Long id) {
        return issueRepository.findById(id)
                .map(this::mapToResponse)
                .orElse(null);
    }

    public IssueResponse returnBook(Long id) {
        IssueRecord issueRecord = issueRepository.findById(id).orElse(null);
        return processReturn(issueRecord);
    }

    public IssueResponse returnBookByDetails(Long bookId, Long memberId) {
        IssueRecord issueRecord = issueRepository.findByBookIdAndMemberIdAndStatus(bookId, memberId, "ISSUED")
                .orElseThrow(() -> new RuntimeException("No active issue found for this book and member"));
        return processReturn(issueRecord);
    }

    private IssueResponse processReturn(IssueRecord issueRecord) {
        if (issueRecord != null && "ISSUED".equals(issueRecord.getStatus())) {
            issueRecord.setReturnDate(LocalDate.now());
            issueRecord.setStatus("RETURNED");

            // Increase available copies
            BookResponse book = bookClient.getBookById(issueRecord.getBookId());
            if (book != null) {
                book.setAvailableCopies(book.getAvailableCopies() + 1);
                bookClient.updateBook(book.getId(), book);
            }

            IssueRecord saved = issueRepository.save(issueRecord);
            return mapToResponse(saved, book, null);
        }
        return null;
    }

    public void deleteIssue(Long id) {
        issueRepository.deleteById(id);
    }
    
    public List<IssueResponse> getIssuesByMember(Long memberId) {
        return issueRepository.findByMemberId(memberId).stream()
                .map(this::mapToResponse)
                .toList();
    }
    
    public List<IssueResponse> getIssuesByBook(Long bookId) {
        return issueRepository.findByBookId(bookId).stream()
                .map(this::mapToResponse)
                .toList();
    }

    private IssueResponse mapToResponse(IssueRecord record) {
        BookResponse book = bookClient.getBookById(record.getBookId());
        MemberResponse member = memberClient.getMemberById(record.getMemberId());
        return mapToResponse(record, book, member);
    }

    private IssueResponse mapToResponse(IssueRecord record, BookResponse book, MemberResponse member) {
        String bookTitle = (book != null) ? book.getTitle() : "Unknown Book";
        String memberName = (member != null) ? member.getName() : "Unknown Member";
        
        // If member is null but we need it (e.g. in return flow where we didn't fetch it explicitly), fetch it
        if (member == null) {
             try {
                MemberResponse m = memberClient.getMemberById(record.getMemberId());
                if (m != null) memberName = m.getName();
             } catch (Exception e) {
                 // ignore
             }
        }

        return new IssueResponse(
                record.getId(),
                record.getBookId(),
                bookTitle,
                record.getMemberId(),
                memberName,
                record.getIssueDate(),
                record.getReturnDate(),
                record.getStatus()
        );
    }
}
