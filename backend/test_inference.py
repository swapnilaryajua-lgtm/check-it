import urllib.request
import io
import torch
from transformers import AutoModelForImageClassification, AutoImageProcessor
from PIL import Image

model_name = 'prithivMLmods/Deepfake-Detect-Siglip2'
processor = AutoImageProcessor.from_pretrained(model_name)
model = AutoModelForImageClassification.from_pretrained(model_name)

url = 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Cat03.jpg/1200px-Cat03.jpg'
req = urllib.request.urlopen(url)
image = Image.open(io.BytesIO(req.read())).convert('RGB')

inputs = processor(images=image, return_tensors='pt')
with torch.no_grad():
    outputs = model(**inputs)
    logits = outputs.logits
    probs = torch.nn.functional.softmax(logits, dim=-1)[0]

print('ID2LABEL:', model.config.id2label)
print('Probs:', probs.tolist())
