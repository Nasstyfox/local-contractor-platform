# Platform Enhancements & Development Execution Plan

## 1. Homepage

### 1.1 Contractor Sorting Logic

**Objective:** Prioritise featured contractors, followed by paying contractors, and then free/trial contractors.

The homepage should display contractors in the following order:

1. **Featured Contractors** – Contractors with featured status appear first.
2. **Paying Contractors** – Active subscribers who are not featured.
3. **Free/Trial Contractors** – Contractors currently using the free trial.

**Technical Implementation:**

The current database tracks:
- `is_featured` – Boolean indicating whether a contractor is featured.
- `status` – Tracks the contractor's subscription state (`trial` or `active`).
- `created_at` – Records when the contractor's profile was created.

The proposed sorting logic is:

```sql
ORDER BY
    is_featured DESC,
    CASE
        WHEN status = 'active' THEN 1
        ELSE 0
    END DESC,
    created_at DESC;
```

This ensures that:
- Featured contractors receive the highest visibility.
- Active paying contractors appear next.
- Trial contractors appear last.
- Newer profiles appear first within each group.

### 1.2 New Service Categories

Add the following categories to the existing `categories` database table:

- Outdoor and Maintenance
- Construction

**Implementation:**

Execute the appropriate SQL `INSERT` statements to add the new categories without duplicating existing records.

### 1.3 Database-Driven Typeahead Search

Replace large static dropdown lists with a database-driven typeahead search component.

**Requirements:**
- Retrieve available options directly from the database.
- Display relevant suggestions as users type.
- Allow users to select an existing result.
- Provide a clean and responsive search experience.
- Avoid loading unnecessarily large datasets into the frontend.

**Expected Outcome:**

A more professional, scalable and user-friendly search experience.

---

## 2. Client Dashboard & User Flow

### 2.1 Three Inline Dashboard Cards

The client dashboard will feature three primary cards:

1. My Details
2. My Service Request
3. History (Receipts)

This layout provides clients with immediate access to their essential account functions without presenting them with an empty dashboard.

### 2.2 My Details

**Objective:** Allow clients to view and manage their personal information.

**Requirements:**
- Display existing profile information.
- Allow clients to edit their personal details.
- Allow clients to update their email address.
- Save changes securely.

**Important Technical Consideration:**

When a client changes their email address, the update must also be reflected in Supabase Authentication (`auth.users`), not only in the `profiles` table.

This is necessary to ensure that the client's login credentials remain consistent.

Email changes must be handled securely through the Supabase Auth functionality.

### 2.3 My Service Request

**Objective:** Provide clients with a dedicated interface for submitting new service requests.

**Implementation:**

Build a dedicated **Create Request** page.

**Requirements:**
- Service/category selection using the database-driven typeahead component.
- Service request description.
- Urgency dropdown.
- Submission and confirmation functionality.
- Appropriate validation before submission.

### 2.4 History & Receipts

**Objective:** Give clients access to their previous service requests and associated contractor information.

**Requirements:**

Build a clean, receipt-style interface displaying:

- Service/job information.
- Date of the request.
- Contractor details.
- Relevant job information.
- Request or job status, where applicable.

**Expected Outcome:**

Clients can easily review their previous service requests and maintain a clear record of their activity on the platform.

### 2.5 Embedded Contractor Search

**Objective:** Allow clients to search for contractors directly from their dashboard.

**Implementation:**

Reuse the existing homepage search component and integrate it into the client dashboard.

**Requirements:**
- Reuse the existing search functionality.
- Display matching contractor cards.
- Allow clients to browse available service providers.
- Avoid redirecting clients back to the homepage.

**Expected Outcome:**

A seamless experience that allows clients to discover contractors without leaving their dashboard.

---

## 3. Contractor Dashboard & User Flow

### 3.1 Vertical Stack of Dashboard Cards

Redesign the contractor dashboard using a vertical stack of cards.

The dashboard will contain the following sections:

1. Verification Card
2. Trial/Tier Card
3. Details Tab
4. Billing Card
5. Daily Grind / Lead Inbox

This creates a modern, app-like interface while keeping contractor information and tools organised.

### 3.2 Verification Card

**Objective:** Display the contractor's current verification status.

**Requirements:**
- Display verification progress and status.
- Show relevant verification information.
- Display the card conditionally when the contractor's status is `pending_verification`.
- Provide appropriate instructions for outstanding verification requirements.

### 3.3 Trial/Tier Card

**Objective:** Display the contractor's current subscription or trial information.

**Requirements:**
- Display the current subscription tier.
- Show whether the contractor is on a trial or active subscription.
- Display relevant subscription information.
- Provide access to subscription upgrade or billing functionality.

### 3.4 Details Tab & Re-verification System

**Objective:** Allow contractors to update their business and personal information while maintaining platform verification standards.

Contractors must be able to update important information, including:

- Personal details.
- Business information.
- Trade certificates.
- Identification documents.

**Critical Verification Logic:**

If a contractor changes or replaces their Trade Certificate or ID document:

1. The contractor submits the updated information or document.
2. The system changes their verification status to `pending_verification`.
3. Their public contractor profile is temporarily hidden.
4. The Admin receives the updated verification submission.
5. The Admin reviews the new documentation.
6. Once approved, the contractor's verification status is restored.
7. Their public profile becomes visible again, provided all other account requirements are satisfied.

**Technical Requirements:**
- Build a dedicated document upload form.
- Store updated verification documents securely.
- Track verification status changes.
- Ensure that unverified contractors cannot remain publicly visible.
- Maintain a clear distinction between pending, approved and rejected verification submissions.

### 3.5 Billing Card

**Objective:** Give contractors access to their payment and subscription management functionality.

**Implementation:**

Move the existing Paystack billing components into the redesigned contractor dashboard.

### 3.6 Daily Grind / Lead Inbox

**Objective:** Allow contractors to manage incoming service enquiries and leads.

**Implementation:**

Move the existing Lead Inbox components into the new dashboard card layout.

Preserve existing functionality while improving the organisation and presentation of the interface.

---

## 4. Admin Dashboard

### 4.1 User Directory & Search

**Objective:** Provide administrators with a centralised directory of all platform users.

The directory must include:

- Clients.
- Contractors.

**Implementation:**

Build a searchable user directory using the existing `profiles` table.

**Search Requirements:**

Allow administrators to search across:

- Full name.
- Email address.
- Phone number.

**Expected Outcome:**

Administrators can quickly locate any registered user without navigating through multiple sections.

### 4.2 Detailed User Profiles

**Objective:** Give administrators comprehensive visibility into individual user accounts.

When an administrator selects a user from the directory, the system should open a detailed user profile.

**Contractor Profile View:**

Display:
- Personal information.
- Business information.
- Verification status.
- Uploaded verification documents.
- Service categories.
- Leads and relevant activity.
- Subscription and billing information.

**Client Profile View:**

Display:
- Personal information.
- Contact details.
- Service request history.
- Previous job information.
- Relevant account activity.

**Expected Outcome:**

Administrators have centralised visibility and control over client and contractor accounts, making it easier to manage the platform and resolve issues.

---

## 5. Second Stage – Future Enhancements

The following features are planned enhancements. However, password reset functionality should be prioritised and moved into the MVP scope.

### 5.1 Password Reset – MVP Priority

**Objective:** Allow users to recover access to their accounts if they forget their passwords.

**Implementation:**

Use Supabase Authentication's built-in password recovery functionality.

**Requirements:**
- Add a "Forgot Password?" option to the login page.
- Allow users to submit their registered email address.
- Send a secure password recovery email.
- Provide a password reset page.
- Allow users to create a new password.
- Validate password requirements.
- Display appropriate success and error messages.

**Priority:** High – Essential MVP functionality.

### 5.2 WhatsApp API Integration – Phase 2

**Objective:** Automate communication between the platform and its users through WhatsApp.

One proposed use case is automatically checking whether a contractor has completed a service request.

**Example Workflow:**

1. A client submits a service request.
2. A contractor receives and accepts the lead.
3. The contractor completes the job.
4. The platform sends an automated WhatsApp message asking the client whether the job was completed.
5. The client's response is recorded in the platform.

**Requirements:**
- Integrate the WhatsApp Business API.
- Automate relevant message triggers.
- Track outgoing messages.
- Capture client responses.
- Update relevant job statuses where appropriate.

**Business Value:**

Once the platform reaches approximately 50 or more jobs, automated WhatsApp communication could significantly reduce manual follow-ups and administrative work.

**Priority:** Phase 2 – Future enhancement.

---

# 6. Development Execution Plan

To minimise the risk of breaking existing functionality, development will be divided into manageable implementation phases.

Each phase should be completed, tested and verified before moving to the next.

## Phase A: Database & Data Preparation

**Objective:** Prepare the database and supporting data structures before implementing frontend changes.

**Tasks:**

- [ ] Add the new service categories.
- [ ] Add an `address` column to the `profiles` table.
- [ ] Update and organise suburb/location data.
- [ ] Verify existing database relationships.
- [ ] Review contractor subscription and verification fields.
- [ ] Ensure the database supports the proposed homepage sorting logic.
- [ ] Check for duplicate categories and location records.

**Completion Criteria:**

The database must support all the new features before frontend development begins.

## Phase B: Homepage Improvements

**Objective:** Improve contractor visibility and search functionality.

**Tasks:**

- [ ] Implement Featured → Paying → Free contractor sorting.
- [ ] Verify the sorting logic against actual database records.
- [ ] Integrate the database-driven typeahead component.
- [ ] Connect the typeahead to the relevant database tables.
- [ ] Test search results and suggestions.
- [ ] Verify homepage responsiveness.
- [ ] Confirm that existing homepage functionality remains operational.

**Completion Criteria:**

The homepage must correctly prioritise contractors and provide a functional, database-driven search experience.

## Phase C: Client Dashboard

**Objective:** Build a complete client dashboard with essential account management and service-request functionality.

**Tasks:**

- [ ] Implement the three inline dashboard cards.
- [ ] Build the My Details interface.
- [ ] Implement secure profile editing.
- [ ] Implement email updates through Supabase Auth.
- [ ] Build the dedicated Create Request page.
- [ ] Integrate the typeahead component into service requests.
- [ ] Implement the urgency dropdown.
- [ ] Build the History and Receipts interface.
- [ ] Embed the existing homepage contractor search.
- [ ] Display contractor cards within the dashboard.
- [ ] Implement password reset functionality.
- [ ] Test the complete client journey.

**Completion Criteria:**

Clients must be able to manage their profiles, discover contractors, submit service requests and review their history without leaving their dashboard.

## Phase D: Contractor Dashboard

**Objective:** Redesign the contractor dashboard and implement the updated verification workflow.

**Tasks:**

- [ ] Implement the vertical card layout.
- [ ] Build the Verification Card.
- [ ] Implement conditional verification status rendering.
- [ ] Build the Trial/Tier Card.
- [ ] Implement the Details Tab.
- [ ] Build the document update and upload form.
- [ ] Implement automatic re-verification when ID or Trade Certificate documents change.
- [ ] Hide profiles while verification is pending.
- [ ] Implement the Admin approval workflow.
- [ ] Restore public visibility after successful approval.
- [ ] Integrate existing Paystack billing components.
- [ ] Integrate the existing Lead Inbox.
- [ ] Test the complete contractor journey.

**Completion Criteria:**

Contractors must be able to manage their accounts, update verification documents, monitor subscriptions and manage leads through the redesigned dashboard.

## Phase E: Admin Dashboard

**Objective:** Give administrators centralised control and visibility over platform users.

**Tasks:**

- [ ] Build the master User Directory.
- [ ] Display both clients and contractors.
- [ ] Implement search by name, email and phone number.
- [ ] Build detailed user profile views.
- [ ] Display contractor verification documents.
- [ ] Display contractor leads and relevant account information.
- [ ] Display client service request history.
- [ ] Implement administrative verification review functionality.
- [ ] Test user navigation and administrative permissions.

**Completion Criteria:**

Administrators must be able to locate users, inspect their accounts and manage verification processes from one centralised interface.

---

# 7. Future Development – Phase 2

Once the core enhancements are completed and tested, the following feature can be introduced:

- [ ] WhatsApp Business API integration.
- [ ] Automated job-completion follow-ups.
- [ ] Client response tracking.
- [ ] Automated communication workflows.

---

# 8. Development Guidelines & Important Considerations

To ensure a stable and maintainable application throughout development, the following guidelines should be followed.

### 8.1 Preserve Existing Functionality

- Do not unnecessarily rebuild existing working components.
- Reuse existing homepage search functionality.
- Reuse existing Paystack billing functionality.
- Reuse existing Lead Inbox functionality.
- Avoid breaking existing authentication and database relationships.

### 8.2 Database Integrity

- Use appropriate database constraints.
- Avoid duplicate categories and suburb records.
- Validate all user-submitted information.
- Ensure that changes to authentication information remain synchronised.
- Protect sensitive verification documents.

### 8.3 Security & Access Control

- Enforce role-based access for clients, contractors and administrators.
- Use Supabase Row Level Security (RLS) where appropriate.
- Ensure clients can only access their own information.
- Ensure contractors can only manage their own profiles and documents.
- Restrict administrative functionality to authorised administrators.
- Ensure pending or rejected contractors cannot bypass public visibility restrictions.

### 8.4 Testing & Quality Assurance

After each development phase:

- Test the relevant user journey.
- Verify database operations.
- Check authentication and permissions.
- Test responsive layouts.
- Check for regressions in existing features.
- Resolve errors before proceeding to the next phase.

### 8.5 Version Control

Use Git and GitHub to maintain development stability.

- Create separate feature branches for significant development tasks.
- Keep the main branch stable.
- Test changes before merging.
- Commit completed milestones.
- Use meaningful commit messages.
- Avoid implementing multiple unrelated phases in a single unreviewed change.

---

# 9. Final Project Roadmap

| Phase | Development Area | Priority |
|---|---|---|
| Phase A | Database & Data Preparation | High |
| Phase B | Homepage Improvements | High |
| Phase C | Client Dashboard | High |
| Phase D | Contractor Dashboard | High |
| Phase E | Admin Dashboard | High |
| Phase 2 | WhatsApp API Integration | Future |

**Password Reset:** Included in the MVP scope under Phase C.

## Final Development Objective

The objective of this development cycle is to transform the existing platform into a more complete, scalable and professionally structured service marketplace.

The improvements will focus on three main user experiences:

1. **Clients:** Easily discover contractors, submit service requests, manage their accounts and review previous jobs.
2. **Contractors:** Manage business profiles, maintain verification status, handle subscriptions and receive service leads.
3. **Administrators:** Manage users, oversee verification, monitor platform activity and maintain control over the marketplace.

All development must prioritise stability, security, database integrity and the preservation of existing functionality.