# PCOS Prediction Frontend

A React + Vite application for predicting Polycystic Ovary Syndrome (PCOS) using machine learning. The frontend provides an intuitive form interface for users to input health metrics and receive prediction results powered by a Python backend.

## Features

- **Interactive Prediction Form** - User-friendly form for inputting health metrics
- **Real-time Results** - Instant feedback with PCOS risk assessment
- **Modern UI** - Built with React and styled for clarity and usability
- **Fast Development** - Vite for optimized build and HMR

## Setup & Installation

### Prerequisites

- Node.js 16+ and npm/yarn
- Python 3.8+ (for the backend)

### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Backend Setup

```bash
# From the project root directory
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate

# Install Python dependencies
pip install -r requirements.txt

# Train the model (if needed)
python train.py

# Run the Flask server
python app.py
```

The API server will run on `http://localhost:5000`

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── PredictionForm.jsx      # Input form for health metrics
│   │   └── PredictionResult.jsx    # Displays prediction results
│   ├── App.jsx                     # Main application component
│   └── main.jsx                    # Entry point
├── package.json                    # Frontend dependencies
└── vite.config.js                  # Vite configuration
```

## Available Scripts

- `npm run dev` - Start development server with HMR
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint validation

## Technologies

- **React** - UI framework
- **Vite** - Build tool & dev server
- **Axios/Fetch** - API communication
- **CSS** - Styling

## API Integration

The frontend communicates with the Python backend Flask API for predictions. Ensure the backend is running before using the prediction feature.
