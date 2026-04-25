import os
import base64
from huggingface_hub import InferenceClient


HF_API_KEY = os.getenv("IMAGE_API_KEY")


def generate_ui_image(prompt: str):
    """
    Generate UI preview image
    using FLUX.1-schnell (free model)

    Returns base64 data URL for direct embedding
    """

    if not HF_API_KEY:
        return "Skipped: No IMAGE_API_KEY set"

    try:
        client = InferenceClient(token=HF_API_KEY)

        image = client.text_to_image(
            prompt,
            model="black-forest-labs/FLUX.1-schnell"
        )

        # Save locally as backup
        image_path = "generated_ui_preview.png"
        image.save(image_path)

        # Convert to base64 data URL for frontend display
        with open(image_path, "rb") as f:
            image_bytes = f.read()

        base64_image = base64.b64encode(image_bytes).decode("utf-8")
        data_url = f"data:image/png;base64,{base64_image}"

        print(f"Image generated successfully ({len(image_bytes)} bytes)")
        return data_url

    except Exception as e:
        print(f"Image generation error: {e}")
        return f"Image generation error: {str(e)}"