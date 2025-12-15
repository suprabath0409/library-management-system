package com.library.issueservice.client;

import com.library.issueservice.dto.BookResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "book-service")
public interface BookClient {
    @GetMapping("/books/{id}")
    BookResponse getBookById(@PathVariable("id") Long id);

    @PutMapping("/books/{id}")
    BookResponse updateBook(@PathVariable("id") Long id, @RequestBody BookResponse book);
}
