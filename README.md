# 🚀 Serverless Student Management System (AWS)

---

## 📌 Project Overview

This project demonstrates a **serverless AWS architecture** used to build a student management web application.

The system allows users to **add student records and retrieve them dynamically** through a web interface hosted on AWS.

The application is designed using **fully managed AWS services**, eliminating the need to manage servers while ensuring scalability and cost efficiency.

Key objectives of this project include:

- Building a serverless backend using AWS Lambda  
- Creating REST APIs using Amazon API Gateway  
- Hosting a static frontend using Amazon S3  
- Storing application data using Amazon DynamoDB  
- Integrating frontend and backend using JavaScript Fetch API  

**Region:** ap-south-1 (Mumbai)

---

## 🧩 Architecture Summary

- Static frontend hosted using Amazon S3  
- REST APIs created using Amazon API Gateway  
- Backend logic executed using AWS Lambda functions  
- Student data stored in Amazon DynamoDB  
- Frontend communicates with backend APIs using Fetch API  
- Lambda Proxy Integration used for request handling  

📐 **Architecture diagram available in:**  
`architecture/architecture.png`

---

## ⚙️ Key Features

### ✅ Serverless Architecture
- Fully serverless application design  
- No server management required  
- Event-driven backend using AWS Lambda  

### ✅ Student Record Management
- Add student records using a web form  
- Retrieve student records dynamically  
- Real-time updates from DynamoDB  

### ✅ API Integration
- REST APIs implemented using Amazon API Gateway  
- GET and POST endpoints used for application communication  
- Secure connection between frontend and backend  

### ✅ Scalable Data Storage
- DynamoDB used as NoSQL database  
- Partition key design for efficient data retrieval  
- Highly scalable and low latency database  

---

## ☁️ AWS Services Used

- Amazon S3 (Static Website Hosting)  
- Amazon API Gateway (REST APIs)  
- AWS Lambda (Backend Compute)  
- Amazon DynamoDB (NoSQL Database)  
- AWS IAM (Roles and Permissions)

---

## 🔄 Application Workflow

### Add Student Flow

- User enters student details in the web form  
- Frontend sends a POST request to API Gateway  
- API Gateway invokes the Lambda function  
- Lambda processes the request and stores data in DynamoDB  

### Fetch Students Flow

- Frontend sends a GET request to API Gateway  
- API Gateway invokes the Lambda function  
- Lambda retrieves student data from DynamoDB  
- Data is returned to the frontend and displayed  

### DynamoDB

- Student records stored in the **studentData table**  
- Uses `studentid` as the partition key  
- Enables fast read and write operations  

---

## 🛡️ Issue Faced & Resolution

During development, an issue occurred where student records were not being stored in DynamoDB even though the API returned a success response.

### Root Cause

The Lambda function expected the request payload in:

`event['body']`

However, **Lambda Proxy Integration was disabled in API Gateway**, causing the request body to not be passed correctly to the Lambda function.

### Solution

- Enabled **Lambda Proxy Integration** in API Gateway  
- Redeployed the API stage  
- Lambda began receiving the correct request structure  

After enabling proxy integration, the system successfully stored student data in DynamoDB.

---

## 📊 Project Screenshots

Project screenshots include:

- Dashboard interface  
- Student registration form  
- Student directory view  
- API Gateway configuration  
- DynamoDB table records  

Available in:

`screenshots/`

---

## 🧠 Learning Outcomes

- Built a complete **serverless web application on AWS**  
- Integrated frontend applications with cloud APIs  
- Implemented REST APIs using API Gateway  
- Developed backend functions using AWS Lambda  
- Designed scalable NoSQL databases using DynamoDB  
- Configured CORS and Lambda Proxy Integration  
- Debugged real-world cloud integration issues  

---

## 👤 Author

**Satvik Bodke**  
Aspiring AWS Cloud Engineer  

GitHub: https://github.com/satvik55  
LinkedIn: https://linkedin.com/in/satvik-bodke-b9a229194  

---

## 📁 Project Folder Structure

```text
serverless-student-management/

|-- index.html
|-- add_student.html
|-- fetch_all_students.html
|-- scripts.js
|
|-- lambda/
|   |-- getStudents.py
|   |-- insertStudentData.py
|
|-- aws-config/
|   |-- BucketPolicy.txt
|   |-- s3-CORS Policy.txt
|
|-- screenshots/
|
|-- architecture/
|   |-- architecture.png
|   |-- architecture.pdf
|
|-- README.md