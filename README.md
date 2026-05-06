# Counter 🔢

A simple and interactive counter application built with vanilla JavaScript, HTML, and CSS.

## 📋 Description

Counter is a lightweight web application that allows users to increment, decrement, and reset a numeric counter. The counter value is displayed with dynamic color changes based on its state - green for positive values, red for negative values, and black for zero.

## ✨ Features

- **Increment Button**: Increases the counter value by 1
- **Decrement Button**: Decreases the counter value by 1
- **Reset Button**: Resets the counter to 0
- **Dynamic Color Coding**: 
  - 🟢 Green: Counter value is positive
  - 🔴 Red: Counter value is negative
  - ⚫ Black: Counter value is zero

## 🛠️ Technologies Used

- **HTML**: Structure and markup
- **CSS**: Styling and responsive design
- **JavaScript**: Interactive functionality and logic

## 📁 Project Structure

```
counter/
├── index.html      # Main HTML file with counter display and buttons
├── counter.js      # JavaScript logic for counter operations
├── style.css       # Styling for the application
└── README.md       # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge, etc.)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Mahesh-Babu-Bollini/counter.git
cd counter
```

2. Open `index.html` in your web browser by either:
   - Double-clicking the `index.html` file
   - Using a local server (recommended for better performance)

#### Using Python (for local server):
```bash
# Python 3.x
python -m http.server 8000

# Python 2.x
python -m SimpleHTTPServer 8000
```

Then navigate to `http://localhost:8000` in your browser.

#### Using Node.js (http-server):
```bash
npm install -g http-server
http-server
```

## 📖 Usage

1. Open the application in your web browser
2. Click the **Increase** button to add 1 to the counter
3. Click the **Decrease** button to subtract 1 from the counter
4. Click the **Reset** button to set the counter back to 0
5. Watch the counter value change color based on its current state

## 💻 Code Overview

### JavaScript Functions

- `OnIncrement()`: Increases counter by 1 and updates the display color
- `OnDecrement()`: Decreases counter by 1 and updates the display color
- `OnReset()`: Sets counter value back to 0

### Color Logic

The application uses the following color scheme:
```javascript
if (value > 0) → Green
else if (value < 0) → Red
else → Black
```

## 🎨 Styling

The application features:
- Centered layout with responsive design
- Large, readable counter display (60px font)
- Blue heading (50px font)
- Flexbox button layout with hover effects
- Clean and minimal user interface

## 🌐 Live Demo

Visit the live demo: [https://mahesh-babu-bollini.github.io/counter/](https://mahesh-babu-bollini.github.io/counter/)

## 🤝 Contributing

Feel free to fork this repository and submit pull requests for any improvements or bug fixes.

## 📝 License

This project is open source and available under the MIT License.

## 👤 Author

- **Mahesh Babu Bollini** - [GitHub Profile](https://github.com/Mahesh-Babu-Bollini)

## 📞 Support

If you encounter any issues or have suggestions, please open an issue in the repository.

---

**Enjoy counting!** 🎉
