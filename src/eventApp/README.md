# Event Subscription App

A simple React Native app where users can:
- View a list of events.
- Subscribe to events (if not already subscribed).
- View their subscribed events in a modal.
- Manage users on the Users screen.

---

### 🎥 YouTube Video

https://youtube.com/shorts/tBXkoeUOd9s

---

## How to Use the App (Step by Step)

1. On the first screen, you will see the **Add User** section. By default, there is one user already created.  
2. You can create more users by entering a name and adding them.  
3. After selecting/opening a user, you can create new events for that user.  
4. Below, you can see the **list of events** created.  
5. Each event has a **Subscribe button** (only visible if the user has not already subscribed).  
6. Once subscribed, that event will no longer show the subscribe button.  
7. To view all your subscribed events, click the **Subscribed List button**.  
8. A modal will open in the middle of the screen, showing the list of all subscribed events for that user.  

---

## 🚀 Features
- Event list with **Subscribe** button.
- Prevents duplicate subscriptions (button hidden if already subscribed).
- Subscribed events shown in a **popup modal**.
- Users screen with improved design and colors.
- Clean, modern UI.

---

## 📦 Installation


1.  Clone the repository:
    ```bash
    git clone <this repo>
    ```
2.  Navigate to the project directory:
    ```bash
    cd event-subscription-app
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```
4.  Run the app:
    ```bash
    npx react-native run-ios or npx react-native run-android
    ```
