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
* HTML, CSS, JavaScript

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
Make sure you have Python installed (preferably Python 3.8+).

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

4. **Model Files Note:**
   Due to GitHub's file size limits, the large pre-trained model files (`inception_model.onnx`, `caption_model.onnx`, `tokenizer.pkl`, etc.) are not included in this repository. You must place these files in the root directory for the application to function.

## 💻 Usage

1. **Start the FastAPI Backend Server:**
   ```bash
   uvicorn server:app --reload
   ```
   The backend will start running at `http://localhost:8000`.

2. **Open the Frontend:**
   Simply open the `Frontend/index.html` file in your preferred web browser, or serve it using a simple HTTP server:
   ```bash
   # (Optional) Run from the Frontend directory
   cd Frontend
   python -m http.server 3000
   ```
   Navigate to `http://localhost:3000` to interact with the application.

## 📝 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/caption` | Upload an image file (`multipart/form-data`) and receive a JSON response containing the generated caption. |

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
