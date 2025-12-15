package com.library.issueservice.repository;

import com.library.issueservice.entity.IssueRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface IssueRepository extends JpaRepository<IssueRecord, Long> {
    List<IssueRecord> findByMemberId(Long memberId);
    List<IssueRecord> findByBookId(Long bookId);
    Optional<IssueRecord> findByBookIdAndMemberIdAndStatus(Long bookId, Long memberId, String status);
}
