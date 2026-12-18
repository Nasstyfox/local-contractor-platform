# Platform Development Roadmap
## Phase 2–5: Onboarding, Public Directory, Client Leads & Subscription Billing

---

# Phase 2: The Interview & ID Check
### Contractor Onboarding & Verification

**Goal:** Allow contractors to join the platform while maintaining security, credibility, and trust by verifying their identities and qualifications.

### What We Built

- **Multi-Step Registration Form:** Contractors provide their business name, professional bio, and the geographical areas they serve.
- **Secure Document Upload:** Integration with Supabase Storage to securely upload and store contractor verification documents.
- **Admin Verification Dashboard:** A dedicated administrative interface for reviewing contractor applications and uploaded documents.

### How It Works

1. A contractor registers for an account on the platform.
2. They complete their business profile, including their business name, bio, trade, and service areas.
3. They upload the required verification documents, including:
   - A copy of their identification document (ID).
   - Their relevant trade certificate or qualification.
4. Once submitted, their application is assigned a **PENDING VERIFICATION** status.
5. The contractor enters the platform's verification queue (the "Waiting Room").
6. The administrator logs into the Admin Dashboard and securely reviews the contractor's submitted documents.
7. The administrator can approve or reject the application based on the verification results.

**Outcome:** Only contractors who have successfully passed the verification process are approved to access the platform's public directory.

---

# Phase 3: The Shop Window
### Public Contractor Directory

**Goal:** Provide potential clients with an accessible, user-friendly platform where they can discover and connect with verified contractors.

### What We Built

- **Public-Facing Homepage:** A professional homepage that visitors can access without creating an account or logging in.
- **Search & Filtering System:** Search functionality that allows clients to find contractors based on their trade and geographical location.
- **Individual Contractor Profiles:** Dedicated public profile pages displaying each contractor's professional information and services.

### How It Works

The public directory functions similarly to the traditional Yellow Pages, but in a modern digital format.

1. A potential client visits the platform's homepage without needing to log in.
2. They search for a particular service or trade, such as "Plumber in Sandton."
3. The platform filters the available contractors based on the selected trade and suburb.
4. A directory of matching, verified contractors is displayed.
5. The client can select a contractor to view their individual profile.
6. The profile displays relevant information, including:
   - Business name and professional bio.
   - Services offered.
   - Areas of operation.
   - Contact or quotation request options.

**Outcome:** Clients can easily discover verified contractors in their area, compare available service providers, and initiate contact directly through the platform.

---

# Phase 4: The Mailbox
### Client Inquiries & Lead Management

**Goal:** Establish a secure communication channel between clients and contractors while allowing the platform to track and manage incoming business leads.

### What We Built

- **Request a Quote Form:** A form integrated into each contractor's public profile, allowing potential clients to submit job requests.
- **Secure Backend Pipeline:** A server-side process that securely validates and routes client inquiries to the correct contractor.
- **Contractor Lead Management Inbox:** A dedicated "Your Job Leads" section within the contractor's private dashboard.

### How It Works

1. A potential client visits a contractor's public profile.
2. The client selects the **Request a Quote** option.
3. They complete a form containing their contact information and a description of the required work.
4. For example: "My geyser is leaking, and I need someone to repair it."
5. Once submitted, the platform securely processes the inquiry and associates it with the selected contractor.
6. The inquiry is delivered directly to that contractor's private dashboard.
7. The contractor logs into their account and accesses the **Your Job Leads** inbox.
8. They can view the client's details, including:
   - Client's name.
   - Contact number.
   - Job description and service requirements.

**Outcome:** Contractors receive relevant client inquiries directly through their dashboards, creating opportunities for new business while allowing the platform to monitor lead generation and contractor engagement.

---

# Phase 5: The Cash Register
### Subscription Billing & Payment Management

**Goal:** Introduce a recurring subscription model that requires contractors to pay **R100 per month** to maintain access to the platform and remain visible in the public directory.

### What We Built

- **Paystack Payment Integration:** Integration with Paystack to facilitate secure online card payments.
- **Secure Payment Verification:** A server-side payment verification action that confirms successful transactions directly with Paystack.
- **Account Subscription Status Management:** Automated account status transitions from TRIAL to ACTIVE following successful payment verification.

### How It Works

1. When a contractor registers and is approved, they receive access to a **30-day free trial**.
2. During this period, their account operates under the TRIAL subscription status.
3. Once the trial expires, the contractor is prompted to subscribe to continue using the platform.
4. The contractor is presented with a **Pay R100** payment button.
5. They click the button, which initiates a secure Paystack checkout experience.
6. The contractor completes the payment using their bank card.
7. Once the transaction is completed, the platform's backend communicates with Paystack to independently verify the payment.
8. If Paystack confirms that the payment was successful, the platform automatically updates the contractor's subscription status from TRIAL to ACTIVE.
9. The contractor retains access to the platform and remains eligible for visibility in the public contractor directory.

**Outcome:** The platform generates recurring subscription revenue through a monthly contractor membership fee of R100, while payment verification ensures that account activation is based on confirmed transactions rather than unverified payment attempts.

---

# Overall Platform Workflow

The five phases work together to create a complete contractor marketplace, from registration and verification to client acquisition and subscription monetisation.

| Phase | Module | Primary Purpose |
|---|---|---|
| Phase 2 | Onboarding & Verification | Register and verify contractors. |
| Phase 3 | Public Directory | Help clients discover verified contractors. |
| Phase 4 | Client Inquiries & Leads | Connect clients with contractors and manage leads. |
| Phase 5 | Billing & Subscriptions | Generate recurring revenue through contractor subscriptions. |

## End-to-End User Journey

**Contractor Journey:**

Registration → Profile Setup → Document Upload → Admin Verification → Approval → 30-Day Trial → Subscription Payment → ACTIVE Account

**Client Journey:**

Visit Homepage → Search for a Trade → Browse Contractors → View Contractor Profile → Request a Quote → Contractor Receives Lead

**Platform Administration Journey:**

Review Applications → Verify Documents → Approve or Reject Contractors → Monitor Platform Activity → Manage Subscriptions

---

## Final Objective

Together, these development phases establish the foundation of a digital contractor marketplace that prioritises trust, accessibility, lead generation, and sustainable revenue.

The platform provides contractors with an opportunity to promote their businesses and acquire new clients, while giving customers a convenient way to discover and contact verified service providers.

The R100 monthly subscription model creates a recurring revenue stream that supports the ongoing operation, maintenance, and growth of the platform.