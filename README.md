# 🖼️ AI Image Caption Generator

An AI-powered web application that automatically generates descriptive captions for uploaded images. The project utilizes a hybrid Deep Learning architecture, combining a Convolutional Neural Network (CNN) for image feature extraction and a Recurrent Neural Network (LSTM) for sequence generation.

The inference pipeline is optimized using **ONNX Runtime** and **DirectML**, enabling hardware acceleration for fast captioning.

## ✨ Features
- **Upload & Analyze**: Users can seamlessly upload images through the frontend interface.
- **Fast Inference**: Optimized backend inference using ONNX Runtime.
- **Hardware Acceleration**: Configured to utilize GPU via DirectML (optimized for cards like RTX 3050), with automatic fallback to CPU.
- **RESTful API**: Clean and fast backend API powered by FastAPI.

## 🛠️ Tech Stack
**Frontend:**
* **React** (Vite)
* **Tailwind CSS**
* **TypeScript** & **shadcn/ui**

**Backend & AI Pipeline:**
* **Python 3**
* **FastAPI**: For handling high-performance REST API requests.
* **ONNX Runtime**: For cross-platform, high-performance machine learning inferencing.
* **DirectML**: For GPU acceleration on Windows.
* **InceptionV3**: CNN model used to extract 2048-dimensional feature vectors from images.
* **LSTM**: Recurrent Neural Network used to generate the descriptive captions word-by-word.
* **Pillow (PIL) & NumPy**: For image preprocessing.

## 🚀 Getting Started

### Prerequisites
- Python 3.8+
- Node.js & npm (for the frontend)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR-USERNAME/image-caption-generator.git
   cd image-caption-generator
   ```

2. **Create a virtual environment:**
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On Mac/Linux:
   source venv/bin/activate
   ```

3. **Install the dependencies:**
   *(Note: Ensure you have a `requirements.txt` file, or install the packages manually)*
   ```bash
   pip install fastapi uvicorn onnxruntime onnxruntime-directml pillow numpy tensorflow
   ```

4. **Install Frontend Dependencies:**
   ```bash
   cd Frontend
   npm install
   ```

5. **Model Files Note:**
   Due to GitHub's file size limits, the large pre-trained model files (`inception_model.onnx`, `caption_model.onnx`, `tokenizer.pkl`, etc.) are not included in this repository. You must place these files in the root directory for the application to function.

## 💻 Usage

1. **Start the FastAPI Backend Server:**
   ```bash
   uvicorn server:app --reload
   ```
   The backend will start running at `http://127.0.0.1:8000/`.

2. **Start the React Frontend:**
   Open a new terminal window, navigate to the frontend directory, and run:
   ```bash
   cd Frontend
   npm run dev
   ```
   The frontend will start running at `http://localhost:8080/`. Open this link in your browser to interact with the application.

## 📝 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/caption` | Upload an image file (`multipart/form-data`) and receive a JSON response containing the generated caption. |

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
