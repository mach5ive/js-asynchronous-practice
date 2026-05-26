# JavaScript Asynchronous Programming Practice

Αυτό το repository δημιουργήθηκε για την κατανόηση και την εξάσκηση στον ασύγχρονο προγραμματισμό (Asynchronous JS) χρησιμοποιώντας το native **Fetch API** και τη σύνταξη **Async/Await**.

## 📁 Δομή Αρχείων

- `01-basic-fetch.js`: Βασικό HTTP Request για τη λήψη δεδομένων (Todos) και εισαγωγή στο DOM.
- `02-fetch-dom-injection.js`: Λήψη δεδομένων χρηστών (Users) και δυναμική εμφάνιση στοιχείων (name, email) στην HTML με χρήση Template Literals.
- `03-fetch-error-handling.js`: Προχωρημένη διαχείριση σφαλμάτων. Έλεγχος του `response.ok` για σωστό error handling σε HTTP σφάλματα (όπως 404 Not Found) και χρήση του `throw new Error()`.

## 🧠 Τι έμαθα μέσα από αυτό το Practice:
- Τη διαφορά μεταξύ των εργαλείων HTTP requests (Fetch) και της ασύγχρονης σύνταξης (`async/await`).
- Πώς λειτουργεί η ροή εκτέλεσης (Control Flow) μέσα σε ένα `try/catch` block.
- Τη σημασία του Variable Scope (εμβέλεια μεταβλητών) και πώς να αποφεύγω το Variable Shadowing όταν διαχειρίζομαι δεδομένα μέσα και έξω από το `try`.