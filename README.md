
# CartShare

## About Project

CartShare is a collaborative shopping web application that allows multiple users to create or join a shopping room and manage a shared shopping cart.

Users can add products, update quantities, remove products, view activity logs and generate a printable group receipt.

## Features

- User Login
- Create Shopping Room
- Join Room Using Unique Room Code
- Shared Shopping Cart
- Add and Remove Products
- Update Product Quantity
- Automatic Total Calculation
- Activity Log
- Real-Time Updates Between Browser Tabs
- Generate and Print Group Receipt
- Responsive Design
- Data Persistence Using LocalStorage

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- LocalStorage
- JavaScript Storage Event

## Project Structure

CartShare/
- index.html
- assets/
- css/
  - style.css
  - responsive.css
  - print.css
- js/
  - auth.js
  - room.js
  - cart.js
  - activity.js
  - storage.js
  - receipt.js
- README.md

## How to Run

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Right-click index.html.
5. Select Open with Live Server.
6. Enter your username to log in.
7. Create a room or join an existing room using its code.

## How to Test Collaboration

1. Open CartShare in two browser tabs using the same Live Server URL.
2. Log in with different usernames.
3. Create a room in the first tab.
4. Join the room from the second tab using the room code.
5. Add or update products and observe the changes in both tabs.

Note: Shared data synchronization works between tabs using the same browser and website origin. It does not synchronize across different devices or browsers.


