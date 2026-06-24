// Phonebook with Fetch API and Asynchronous JavaScript

// The mock API (JSONPlaceholder). Its /users data has names and phone numbers.
var API_URL = "https://jsonplaceholder.typicode.com/users";

// We keep a local copy of contacts so the UI updates instantly.
// (JSONPlaceholder is a fake API - it does not really save changes,
//  so we update this local list after each successful request.)
var contacts = [];

// Get the elements from the page
var nameInput = document.getElementById("nameInput");
var phoneInput = document.getElementById("phoneInput");
var addBtn = document.getElementById("addBtn");
var searchInput = document.getElementById("searchInput");
var contactList = document.getElementById("contactList");
var message = document.getElementById("message");

// Show a message to the user (used for errors and status)
function showMessage(text) {
    message.textContent = text;
}

// ----- VIEW ALL CONTACTS -----
// Fetch the contacts from the API when the page loads
async function loadContacts() {
    try {
        var response = await fetch(API_URL);

        // Error handling for the network request
        if (!response.ok) {
            throw new Error("Failed to load contacts");
        }

        var data = await response.json();

        // Keep only the name and phone for each contact
        contacts = data.map(function (user) {
            return { id: user.id, name: user.name, phone: user.phone };
        });

        showMessage("");
        displayContacts(contacts);
    } catch (error) {
        showMessage("Error: " + error.message);
    }
}

// Show a list of contacts on the page
function displayContacts(list) {
    contactList.innerHTML = "";

    if (list.length === 0) {
        contactList.innerHTML = "<li>No contacts found.</li>";
        return;
    }

    list.forEach(function (contact) {
        var li = document.createElement("li");

        var info = document.createElement("div");
        info.className = "contact-info";
        info.textContent = contact.name + " - " + contact.phone;

        // Edit button
        var editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "small-btn edit-btn";
        editBtn.addEventListener("click", function () {
            updateContact(contact.id);
        });

        // Delete button
        var deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "small-btn delete-btn";
        deleteBtn.addEventListener("click", function () {
            deleteContact(contact.id);
        });

        li.appendChild(info);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);
        contactList.appendChild(li);
    });
}

// ----- ADD A NEW CONTACT -----
async function addContact() {
    var name = nameInput.value.trim();
    var phone = phoneInput.value.trim();

    // Error handling for user input
    if (name === "" || phone === "") {
        showMessage("Please enter both name and phone number.");
        return;
    }

    try {
        var response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: name, phone: phone })
        });

        if (!response.ok) {
            throw new Error("Failed to add contact");
        }

        var newContact = await response.json();

        // Add to our local list and refresh the page
        contacts.push({ id: newContact.id || Date.now(), name: name, phone: phone });
        displayContacts(contacts);

        // Clear the inputs
        nameInput.value = "";
        phoneInput.value = "";
        showMessage("Contact added successfully.");
    } catch (error) {
        showMessage("Error: " + error.message);
    }
}

// ----- UPDATE AN EXISTING CONTACT -----
async function updateContact(id) {
    var contact = contacts.find(function (c) { return c.id === id; });

    var newName = prompt("Edit name:", contact.name);
    var newPhone = prompt("Edit phone:", contact.phone);

    // Error handling for user input
    if (newName === null || newPhone === null) {
        return; // user clicked cancel
    }
    if (newName.trim() === "" || newPhone.trim() === "") {
        showMessage("Name and phone cannot be empty.");
        return;
    }

    try {
        var response = await fetch(API_URL + "/" + id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: newName, phone: newPhone })
        });

        if (!response.ok) {
            throw new Error("Failed to update contact");
        }

        // Update our local list and refresh the page
        contact.name = newName.trim();
        contact.phone = newPhone.trim();
        displayContacts(contacts);
        showMessage("Contact updated successfully.");
    } catch (error) {
        showMessage("Error: " + error.message);
    }
}

// ----- DELETE A CONTACT -----
async function deleteContact(id) {
    var sure = confirm("Are you sure you want to delete this contact?");
    if (!sure) {
        return;
    }

    try {
        var response = await fetch(API_URL + "/" + id, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete contact");
        }

        // Remove from our local list and refresh the page
        contacts = contacts.filter(function (c) { return c.id !== id; });
        displayContacts(contacts);
        showMessage("Contact deleted successfully.");
    } catch (error) {
        showMessage("Error: " + error.message);
    }
}

// ----- SEARCH CONTACTS -----
// Search by name or phone number
function searchContacts() {
    var text = searchInput.value.toLowerCase();

    var results = contacts.filter(function (contact) {
        return contact.name.toLowerCase().includes(text) ||
               contact.phone.toLowerCase().includes(text);
    });

    displayContacts(results);
}

// ----- EVENT LISTENERS -----
addBtn.addEventListener("click", addContact);
searchInput.addEventListener("input", searchContacts);

// Load contacts as soon as the page opens
loadContacts();
