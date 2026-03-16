# 🚗 Client-Side Car Recommendation with TensorFlow.js

A simple example demonstrating how to run a **machine learning model directly in the browser** using **TensorFlow.js** and **Web Workers**.

This project shows how a frontend application can make **real-time decisions on the client side**, without relying on a backend service.

---

## 🧠 What This Project Does

The application collects basic user information:

- Age  
- Gender  
- Region (urban or rural)  

Based on these inputs, a small machine learning model suggests a **car category**:

- Economy  
- SUV  
- Luxury  

All predictions are executed **locally in the browser**.

---

## ⚙️ Tech Highlights

- TensorFlow.js running in the browser  
- Web Workers for background processing  
- Client-side machine learning inference  
- Simple feature normalization (age scaling)  
- Lightweight, no backend required  

---

## 🏗️ How It Works

1. The user fills out a simple form  
2. The input data is sent to a Web Worker  
3. A TensorFlow.js model runs in the worker  
4. The model returns a prediction  
5. The UI displays the suggested car category  

This approach keeps the UI responsive and avoids blocking the main thread.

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
