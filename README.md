# 🚗 Client-Side Car Recommendation with TensorFlow.js

A simple example demonstrating how to run a **machine learning model directly in the browser** using **TensorFlow.js** and **Web Workers**.

This project shows how a frontend application can make **real-time decisions on the client side**, without relying on a backend service.

---

## 🧠 What This Project Does

The application collects basic user information:

- Age  
- Gender  
- Region (urban or rural)  
- Budget Range (low, medium, high, premium)

Based on these inputs, a small machine learning model suggests a **car category**:

- Economy  
- SUV  
- Luxury  
- Pickup Truck
- Electric Car

All predictions are executed **locally in the browser**.

---

## ⚙️ Tech Highlights

- TensorFlow.js running in the browser  
- Web Workers for background processing  
- Client-side machine learning inference  
- Simple feature normalization (age scaling)  
- Encoded categorical features (gender, region, budget Range)
- Lightweight, no backend required  

---

## 🏗️ How It Works

1. The page loads — the submit button is **disabled** and shows "Training model..."
2. The worker trains the TensorFlow.js model in the background  
3. The worker posts a `{ type: "ready" }` message — the button is enabled  
4. The user fills out the form and submits  
5. The input data is sent to the Web Worker  
6. The worker normalizes and vectorizes the input, then runs inference  
7. The worker posts `{ type: "prediction", label }` — the UI displays the result  

This approach keeps the UI responsive and avoids blocking the main thread. The button state gives users clear feedback that the model is initializing.

The demo uses fake dataset constants inside the worker to simulate an external data source, including centralized label definitions and one-hot encoded outputs.

---

## 📁 Project Structure
```
/project
├── index.html
├── main.js
├── worker.js
└── README.md
```
---

## 🚀 How to Run

1. Clone the repository:

```bash
git clone https://github.com/your-username/tensorflowjs-car-recommendation
```

2. Open index.html in your browser
> No build step or backend required.

## ⚠️ Important Note

This is a simplified example created for learning purposes.
In real-world applications, you would typically:
- Use pre-trained models
- Work with larger and more realistic datasets
- Handle model loading and caching
- Optimize performance and memory usage
- Integrate with application state and analytics

## 💡 Why This Matters

This project demonstrates how modern frontend applications can:
- Run AI models directly in the browser
- Improve performance and latency
- Enhance user privacy (no data sent to servers)
- Enable offline-first intelligent features
