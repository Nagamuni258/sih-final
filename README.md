# GoSikkim Full-Stack Application

Welcome to the GoSikkim Tourism Web App! This project features a beautiful frontend integrated with a Node.js/Express and MySQL backend. It includes user authentication, dynamic real-time itineraries, interactive Leaflet maps, and a seamless QR Code checkout process.

## Prerequisites
1. **Node.js** installed on your system.
2. **MySQL Server** installed and running on port `3306`.

## How to Run the Application

Follow these three simple steps to start the application:

### Step 1: Start MySQL Database
Ensure your MySQL service is running in the background. If it's not starting automatically, open a Windows Command Prompt **as Administrator** and run:
```cmd
net start MySQL80
```
*(If your service is named differently, adjust `MySQL80` to match your service name).*

### Step 2: Start the Backend Server
Open your terminal (PowerShell or Command Prompt), navigate to the `backend` folder, and start the Node server:
```cmd
cd C:\Users\nagam\OneDrive\Desktop\Sikkimtour\sih-final\backend
node server.js
```
The server will automatically connect to MySQL and serve all your frontend HTML files!

### Step 3: Open in Browser
Once the server says `Server running on port 5000`, open your web browser and go to:
👉 **[http://localhost:5000](http://localhost:5000)**

---

## Testing the App
- Enjoy exploring the `Holiday Ideas`, `Places to Stay`, and the `Interactive Map`.
- **Demo Account:** To test the booking flow and view "My Bookings", log in using:
  - **Email:** `demo@gosikkim.com`
  - **Password:** `password123`
