# 📚 Study Notes App

A personal study notes management application designed to help users create, organise, search, customise and export their study notes.

The application allows users to organise notes into customisable categories and nested subcategories, making it easier to structure information and navigate between topics.

---

## ✨ Features

### 🔐 User Authentication

- User registration with a unique username and password.
- User login using registered credentials.
- User-specific notes and categories.
- Guest access with a default landing page.
- Logout functionality.
- Secure password storage and authentication.

### 🎨 General Layout & Navigation

- Clean, modern interface with burnt orange as the primary colour.
- Responsive design.
- Header containing:
  - Sign-in button or authenticated username.
  - Categories dropdown menu.
  - Logout button (when signed in).
  - Global search bar.
- Home page displaying the user's categories.
- Ability to create new categories.
- Support for nested categories and subcategories.

### 🔎 Search Functionality

- Global search bar for searching note headings.
- Dedicated search results page.
- Advanced search options allowing users to search:
  - Categories.
  - Note headings.
  - Note bodies.
  - All fields.
- Highlighted keywords within search results.

### 📂 Categories & Organisation

- Create, edit and organise categories.
- Create nested categories and subcategories.
- Add notes within individual categories.
- Each note must have a heading.
- Favourite notes using a clickable star icon.
- Favourites are organised within their respective categories.
- Recently viewed category displaying the three most recently opened notes.

### 📑 Table of Contents

Each category contains a table of contents displaying its associated notes.

- Numbered headings.
- Custom numbering for individual notes.
- Sort notes by:
  - Number order.
  - Creation date.
  - Last viewed.
  - Last edited (last saved).
- Ascending and descending sorting.
- Filter to display favourites only.
- Clickable headings for navigating to individual notes.
- Download individual notes as PDF files.

### ➕ Creating Notes

Selecting the add note option opens a modal containing:

- **Heading:** Required title for the note.
- **Number:** Optional custom number for the note.
- **Note body:** Text editor for entering note content.
- **File import:** Import local Word documents or PDFs and extract their content to populate the note body.

### 📖 Viewing Notes

- Previous and next navigation controls at the top and bottom of the page.
- Direct page navigation using a page number input.
- Edit button for modifying the current note.
- Saving changes keeps the user on their current page.
- Customisation sidebar for adjusting the viewing experience.

### ⚙️ Note Viewing Sidebar

- Zoom in and out in increments of 10%.
- Custom zoom percentage input.
- Table of contents displaying all notes within the current category.
- Quick navigation to another note by selecting its heading.

### ✏️ Editing Notes

Entering editing mode should visually distinguish it from normal viewing mode.

- Background blur effect when editing mode is active.
- Users must explicitly save or exit editing mode.
- Three editing controls:
  - **Save:** Save changes while remaining in editing mode.
  - **Save & Close:** Save changes and exit editing mode.
  - **Close:** Exit editing mode without saving.

#### Unsaved Changes Confirmation

If the user selects Close while there are unsaved changes, a confirmation prompt must appear explaining that the changes will be lost.

- **Continue:** Discard unsaved changes and revert to the state before entering editing mode.
- **Cancel:** Return to editing mode without losing changes.

The user should remain on the current note and page throughout the process.

#### Text Formatting

Users should be able to customise the appearance of their notes, including:

- Font family.
- Font size.
- Line spacing.
- Paragraph spacing.
- Text formatting.

---

## 🛠️ Technology Stack

## 🛠️ Technology Stack

The application will be developed using the following technologies:

| Technology          | Purpose                                                       |
| ------------------- | ------------------------------------------------------------- |
| **React (Vite)**    | Frontend development and user interface                       |
| **Node.js**         | Backend JavaScript runtime                                    |
| **Express.js**      | Backend framework and REST API                                |
| **Database**        | To be determined                                              |
| **Authentication**  | User authentication and session management                    |
| **PDF Generation**  | Exporting notes to PDF                                        |
| **File Processing** | Importing and extracting content from Word documents and PDFs |

---

## 🎯 Project Goals

The primary goal is to create a centralised platform for managing study notes.

The application should prioritise:

- Intuitive organisation of information.
- Efficient navigation between notes.
- Powerful search capabilities.
- Customisable reading and editing experiences.
- Secure, user-specific data storage.
- Easy access to frequently used and recently viewed notes.

---

## 🚀 Development Roadmap

Development will take place incrementally, starting with the core functionality before introducing more advanced features.

- [ ] Project setup and initial frontend layout.
- [ ] User registration and authentication.
- [ ] Database setup and user-specific data storage.
- [ ] Category creation and management.
- [ ] Nested categories and subcategories.
- [ ] Note creation and editing.
- [ ] Note viewing and navigation.
- [ ] Table of contents.
- [ ] Favourites functionality.
- [ ] Recently viewed functionality.
- [ ] Global and advanced search.
- [ ] Note sorting and filtering.
- [ ] Customisable viewing sidebar.
- [ ] PDF export functionality.
- [ ] Word and PDF document importing.
- [ ] Text formatting and customisation.
- [ ] Responsive design and final UI improvements.

---

## 🔒 Security

Security is an important consideration throughout development.

- Passwords must be hashed before being stored.
- Users must only be able to access their own notes and categories.
- Protected routes must implement appropriate authentication and authorisation checks.
- User input must be validated and sanitised.
- File uploads must be validated to prevent malicious files from being processed.

---

## 📌 Future Development

Additional functionality and improvements may be introduced as the project progresses.
