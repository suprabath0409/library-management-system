#!/bin/bash
echo "Deploying to Kubernetes..."

# Apply manifests
kubectl apply -f k8s/db-deployment.yaml
echo "Waiting for Databases..."
sleep 10

kubectl apply -f k8s/eureka-deployment.yaml
echo "Waiting for Eureka..."
sleep 20

kubectl apply -f k8s/gateway-deployment.yaml
kubectl apply -f k8s/book-deployment.yaml
kubectl apply -f k8s/member-deployment.yaml
kubectl apply -f k8s/issue-deployment.yaml
kubectl apply -f k8s/frontend-deployment.yaml

echo "Deployment submitted! Check status with 'kubectl get pods'"
