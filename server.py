from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from tensorflow.keras.preprocessing.sequence import pad_sequences
import onnxruntime as ort
import pickle
import numpy as np
from PIL import Image
import io

# =============================================================================
# GPU SETUP: ONNX Runtime with DirectML for RTX 3050
# - InceptionV3 (image feature extraction) -> GPU via DirectML
# - Caption model (LSTM text generation)   -> CPU (DML has known LSTM issues)
#   The caption model is only 21MB with 40 iterations; CPU is fast enough.
# =============================================================================

print("Loading ONNX models...")

# --- InceptionV3: Try GPU (DirectML), fall back to CPU ---
try:
    inception_session = ort.InferenceSession(
        "inception_model.onnx",
        providers=['DmlExecutionProvider', 'CPUExecutionProvider']
    )
    provider = inception_session.get_providers()[0]
    if provider == 'DmlExecutionProvider':
        print("[InceptionV3] GPU acceleration ACTIVE via DirectML (RTX 3050)")
    else:
        print("[InceptionV3] Using CPU (DirectML unavailable)")
except Exception as e:
    print(f"[InceptionV3] DML failed — falling back to CPU. Reason: {e}")
    inception_session = ort.InferenceSession(
        "inception_model.onnx",
        providers=['CPUExecutionProvider']
    )

# --- Caption model: CPU only (DirectML LSTM support is broken in v1.23.0) ---
caption_session = ort.InferenceSession(
    "caption_model.onnx",
    providers=['CPUExecutionProvider']
)
print("[Caption model] Loaded on CPU (21MB LSTM model, fast enough)")

# --- Load tokenizer ---
with open('tokenizer.pkl', 'rb') as f:
    tokenizer = pickle.load(f)

max_len = 40
# =============================================================================

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


def generate_caption_from_image(img: Image.Image) -> str:
    # 1. Preprocess image for InceptionV3
    img = img.resize((299, 299)).convert('RGB')
    img_array = np.array(img, dtype=np.float32)
    img_array = np.expand_dims(img_array, axis=0)
    img_array = (img_array / 127.5) - 1.0  # Scale to [-1, 1]

    # 2. Extract image features via ONNX (GPU if DML available)
    features = inception_session.run(None, {"image_input": img_array})[0]  # (1, 2048)

    # 3. Generate caption word by word (CPU)
    in_text = 'startseq'
    for _ in range(max_len):
        sequence = tokenizer.texts_to_sequences([in_text])[0]
        sequence = pad_sequences([sequence], maxlen=max_len, padding='post')

        y_pred = caption_session.run(None, {
            "image_features": features.astype(np.float32),
            "sequence": sequence.astype(np.float32),
        })[0]

        word_index = np.argmax(y_pred)
        word = tokenizer.index_word.get(word_index, None)

        if word is None or word == 'endseq':
            break
        in_text += ' ' + word

    return in_text.replace('startseq ', '').strip()


@app.post("/caption")
async def get_caption(file: UploadFile = File(...)):
    content = await file.read()
    img = Image.open(io.BytesIO(content))

    print("Received image. Generating caption...")
    final_caption = generate_caption_from_image(img)
    print(f"Generated: {final_caption}")

    return {"caption": final_caption}