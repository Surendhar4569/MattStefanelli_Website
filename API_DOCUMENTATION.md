# REST API Documentation
## Dr. Matt Stefanelli — Premium Medical Platform

This document describes all API route handlers, request/response formats, security mechanisms, and status codes implemented in the platform.

---

## 1. Authentication Endpoints

### `POST /api/auth/login`
Authenticates an administrator or clinical coordinator and issues a secure `httpOnly` JWT session cookie.

- **Request Body**:
  ```json
  {
    "email": "admin@drstefanelli.com",
    "password": "Stefanelli2026!#"
  }
  ```
- **Response (200 OK)**:
  ```json
  {
    "success": true,
    "user": {
      "id": "cuid...",
      "email": "admin@drstefanelli.com",
      "name": "Medical Concierge Admin",
      "role": "SUPER_ADMIN"
    }
  }
  ```
- **Security**: Cookie named `admin_token`, `httpOnly: true`, `SameSite: lax`, 8-hour expiry.
- **Error (401 Unauthorized)**:
  ```json
  {
    "error": "Invalid medical portal credentials."
  }
  ```

### `POST /api/auth/logout`
Terminates the administrative session by clearing the `admin_token` cookie.

- **Response (200 OK)**:
  ```json
  {
    "success": true,
    "message": "Logged out successfully"
  }
  ```

---

## 2. Patient Consultation & Enquiries

### `POST /api/enquiries`
Submits a structured surgical consultation enquiry.

- **Request Body**:
  ```json
  {
    "fullName": "Sarah Jenkins",
    "email": "sarah.j@example.com",
    "phone": "+971 50 123 4567",
    "whatsapp": "+971 50 123 4567",
    "country": "United Arab Emirates",
    "preferredContactMethod": "WhatsApp",
    "preferredLanguage": "en",
    "treatmentId": "facelift",
    "consultationType": "IN_PERSON_DUBAI",
    "preferredDate": "2026-12-10",
    "preferredTime": "Morning (10:00 - 13:00)",
    "message": "Enquiring about deep SMAS facelift and neck lift.",
    "consentAgreed": true
  }
  ```
- **Response (201 Created)**:
  ```json
  {
    "success": true,
    "enquiryId": "cuid...",
    "message": "Consultation enquiry successfully received and logged for coordinator review."
  }
  ```
- **Validation**: Requires `fullName`, `email`, `phone`, and `consentAgreed === true`.

### `GET /api/enquiries`
Retrieves recent patient enquiries for administrative review.

- **Response (200 OK)**:
  ```json
  {
    "success": true,
    "count": 1,
    "data": [
      {
        "id": "cuid...",
        "fullName": "Sarah Jenkins",
        "email": "sarah.j@example.com",
        "phone": "+971 50 123 4567",
        "treatmentName": "Deep Plane & SMAS Facelift",
        "consultationType": "IN_PERSON_DUBAI",
        "status": "PENDING_REVIEW",
        "createdAt": "2026-11-27T06:55:00.000Z"
      }
    ]
  }
  ```

---

## 3. General Contact Inquiries

### `POST /api/contact`
Receives general questions or medical awareness correspondence.

- **Request Body**:
  ```json
  {
    "fullName": "Alexander Dubois",
    "email": "a.dubois@example.fr",
    "phone": "+33 6 12 34 56 78",
    "subject": "International Surgery Schedule",
    "message": "Would like to know Dr. Stefanelli's upcoming operating slots in Dubai for January."
  }
  ```
- **Response (201 Created)**:
  ```json
  {
    "success": true,
    "messageId": "cuid..."
  }
  ```
