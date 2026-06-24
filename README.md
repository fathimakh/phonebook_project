# Phonebook with Fetch API

A simple phonebook web app built with HTML, CSS, and JavaScript. It uses the
**Fetch API** with asynchronous JavaScript (`async/await`) to handle data.

## Features
- **Add** a new contact
- **View** all contacts
- **Update** an existing contact
- **Delete** a contact
- **Search** for a contact by name or phone number

## Technology
- HTML, CSS, JavaScript
- Fetch API
- Mock API: [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) (`/users` provides names + phone numbers)

## Folder Structure
```
phonebook_project/
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## How to Run
1. Open `index.html` in a web browser.
2. The contact list loads automatically from the API.
3. Use the form to add, the Edit/Delete buttons on each contact, and the search box.

## Note
JSONPlaceholder is a fake/mock API used for testing. It returns successful
responses for add/update/delete but does not actually save changes on the server,
so the app updates a local copy of the contacts to keep the screen in sync.
