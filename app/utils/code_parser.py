import re


def extract_code_block(text: str) -> str:
    """
    Extract clean code from LLM response

    Removes markdown code blocks like:

    ```jsx
    code here
    ```

    Returns only pure code
    """

    pattern = r"```(?:\w+)?\n(.*?)```"

    match = re.search(
        pattern,
        text,
        re.DOTALL
    )

    if match:
        return match.group(1).strip()

    return text.strip()