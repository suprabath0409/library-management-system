#!/bin/bash
set -e

echo "0. Seeding Data..."
# Create Book
curl -v -X POST http://localhost:8080/books \
-H "Content-Type: application/json" \
-d '{"title": "The Alchemist", "author": "Paulo Coelho", "isbn": "978-0062315007", "category": "Adventure", "availableCopies": 10}'
# Create Member
curl -v -X POST http://localhost:8080/members \
-H "Content-Type: application/json" \
-d '{"name": "Jane User", "email": "jane@example.com", "phone": "555-0199"}'
sleep 2

echo "1. Getting Initial Book Count (id=1)..."
curl -s http://localhost:8080/books/1 | jq '.availableCopies'

echo -e "\n2. Issuing Book (BookId=1, MemberId=1)..."
curl -s -X POST http://localhost:8080/issues \
-H "Content-Type: application/json" \
-d '{"bookId": 1, "memberId": 1}' | jq .

echo -e "\n3. Verifying Book Count Decreased..."
curl -s http://localhost:8080/books/1 | jq '.availableCopies'

echo -e "\n4. Getting Issues by Member (MemberId=1)..."
curl -s "http://localhost:8080/issues?memberId=1" | jq .

echo -e "\n5. Returning Book by Details (BookId=1, MemberId=1)..."
curl -s -X PUT http://localhost:8080/issues/return \
-H "Content-Type: application/json" \
-d '{"bookId": 1, "memberId": 1}' | jq .

echo -e "\n6. Verifying Book Count Incremented..."
curl -s http://localhost:8080/books/1 | jq '.availableCopies'
