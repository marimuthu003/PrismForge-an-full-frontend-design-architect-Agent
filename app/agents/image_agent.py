from app.utils.image_generator import generate_ui_image
from app.utils.streaming import stream_step


def image_agent(state):
    """
    Generate UI preview image
    using FLUX.1-dev
    """

    stream_step("Image Generation Agent")

    ui_design_prompt = state["ui_prompt"]

    image_result = generate_ui_image(
        ui_design_prompt
    )

    return {
        "generated_ui_image": image_result
    }