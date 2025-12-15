#!/bin/bash
set -x

echo "1. Creating a Book..."
curl -v -X POST http://localhost:8080/books \
-H "Content-Type: application/json" \
-d '{"title": "The Great Gatsby", "author": "F. Scott Fitzgerald", "isbn": "9780743273565", "category": "Fiction", "availableCopies": 5}'

echo -e "\n\n2. Creating a Member..."
curl -v -X POST http://localhost:8080/members \
-H "Content-Type: application/json" \
-d '{"name": "John Doe", "email": "john@example.com", "phone": "1234567890"}'

echo -e "\n\nWaiting for services to sync..."
sleep 5

echo -e "\n\n3. Issuing a Book (BookId=1, MemberId=1)..."
curl -v -X POST http://localhost:8080/issues \
-H "Content-Type: application/json" \
-d '{"bookId": 1, "memberId": 1}'

echo -e "\n\n4. Checking Issue Status..."
curl -v http://localhost:8080/issues/1

echo -e "\n\n5. Returning the Book..."
curl -v -X PUT http://localhost:8080/issues/1/return

echo -e "\n\nVerification Complete!"
