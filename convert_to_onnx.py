"""
One-time conversion script: Keras → ONNX
Run this ONCE to produce:
  - caption_model.onnx
  - inception_model.onnx

After that, use server.py (ONNX version) for GPU-accelerated inference.
"""

# =============================================================================
# GLOBAL FIX: Strip 'quantization_config' from ALL layers (Keras version mismatch)
# =============================================================================
import keras.src.ops.operation as _keras_op
import keras.src.layers.layer as _keras_layer

_orig_op_from_config = _keras_op.Operation.from_config.__func__

@classmethod
def _safe_op_from_config(cls, config):
    config.pop('quantization_config', None)
    return _orig_op_from_config(cls, config)

_keras_op.Operation.from_config = _safe_op_from_config

_orig_layer_init = _keras_layer.Layer.__init__

def _safe_layer_init(self, *args, **kwargs):
    kwargs.pop('quantization_config', None)
    _orig_layer_init(self, *args, **kwargs)

_keras_layer.Layer.__init__ = _safe_layer_init
# =============================================================================

import tensorflow as tf
from tensorflow.keras.models import load_model
from tensorflow.keras.applications.inception_v3 import InceptionV3
from tensorflow.keras.models import Model
import tf2onnx
import numpy as np

print("=" * 60)
print("  Keras -> ONNX Conversion Script")
print("=" * 60)

# --- 1. Load the caption model ---
print("\n[1/4] Loading caption model...")
caption_model = load_model('image_caption_model.keras')
caption_model.summary()

# --- 2. Convert caption model to ONNX ---
print("\n[2/4] Converting caption model to ONNX...")
# The model takes two inputs: image features (2048) and sequence (40)
input_signature = [
    tf.TensorSpec(shape=(None, 2048), dtype=tf.float32, name="image_features"),
    tf.TensorSpec(shape=(None, 40),   dtype=tf.float32, name="sequence"),
]
model_proto, _ = tf2onnx.convert.from_keras(
    caption_model,
    input_signature=input_signature,
    opset=13,
    output_path="caption_model.onnx"
)
print("  [OK] Saved: caption_model.onnx")

# --- 3. Build InceptionV3 feature extractor ---
print("\n[3/4] Building InceptionV3 extractor...")
base_model = InceptionV3(weights='imagenet')
inception_extractor = Model(inputs=base_model.input, outputs=base_model.layers[-2].output)

# --- 4. Convert InceptionV3 extractor to ONNX ---
print("\n[4/4] Converting InceptionV3 extractor to ONNX...")
inception_signature = [
    tf.TensorSpec(shape=(None, 299, 299, 3), dtype=tf.float32, name="image_input"),
]
model_proto2, _ = tf2onnx.convert.from_keras(
    inception_extractor,
    input_signature=inception_signature,
    opset=13,
    output_path="inception_model.onnx"
)
print("  [OK] Saved: inception_model.onnx")

print("\n" + "=" * 60)
print("  Conversion complete! Both .onnx files are ready.")
print("  Next step: run  uvicorn server:app --reload")
print("=" * 60)
