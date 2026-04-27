import os
import pickle
import numpy as np
from PIL import Image
import gradio as gr
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.sequence import pad_sequences
from tensorflow.keras.applications.inception_v3 import InceptionV3, preprocess_input
from tensorflow.keras.models import Model

# --- 1. LOAD THE ASSETS ---
print("Loading Model and Tokenizer...")
# Make sure these files are in the SAME folder as this app.py script!
model = load_model('image_caption_model.keras')
with open('tokenizer.pkl', 'rb') as f:
    tokenizer = pickle.load(f)

# --- 2. SETUP THE EYES (Standard Mode) ---
# We use layers[-2] to get the single 2048 vector your model expects
base_model = InceptionV3(weights='imagenet')
model_incep = Model(inputs=base_model.input, outputs=base_model.layers[-2].output)

max_len = 40 

# --- 3. THE FUNCTIONS ---
def extract_features(image_path):
    img = Image.open(image_path).resize((299, 299)).convert('RGB')
    img = np.array(img)
    img = np.expand_dims(img, axis=0)
    img = preprocess_input(img)
    
    # This will return a (1, 2048) vector
    features = model_incep.predict(img, verbose=0)
    return features.reshape(1, 2048)

def generate_caption(image_path):
    # 1. Get the 1x2048 vector
    features = extract_features(image_path)
    
    in_text = 'startseq'
    for i in range(max_len):
        sequence = tokenizer.texts_to_sequences([in_text])[0]
        sequence = pad_sequences([sequence], maxlen=max_len, padding='post')
        
        # 2. Predict using the features and current text
        y_pred = model.predict([features, sequence], verbose=0)
        word_index = np.argmax(y_pred)
        word = tokenizer.index_word.get(word_index, None)
        
        if word is None or word == 'endseq':
            break
        in_text += ' ' + word
        
    return in_text.replace('startseq ', '').strip()

# --- 4. GRADIO INTERFACE ---
demo = gr.Interface(
    fn=generate_caption,
    inputs=gr.Image(type="filepath", label="Upload an Image"),
    outputs=gr.Textbox(label="AI Caption"),
    title="My Local Image Captioning AI",
    description="Running locally on my own computer!"
)

if __name__ == "__main__":
    # share=True will give you a public link to send to friends!
    demo.launch(share=True)