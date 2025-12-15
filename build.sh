#!/bin/bash
set -e
echo "Building all services..."

(cd eureka-server && mvn clean package -DskipTests)
(cd api-gateway && mvn clean package -DskipTests)
(cd book-service && mvn clean package -DskipTests)
(cd member-service && mvn clean package -DskipTests)
(cd issue-service && mvn clean package -DskipTests)

echo "All services built successfully!"
echo "Run 'docker-compose up --build' to start."
