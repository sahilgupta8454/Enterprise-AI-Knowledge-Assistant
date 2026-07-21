import logging
from typing import Optional

logger = logging.getLogger(__name__)


class LLMGateway:
    def __init__(self):
        self.openai_key = ""
        self.gemini_key = ""

    async def generate_response(self, system_prompt: str, user_prompt: str, context: Optional[str] = None) -> str:
        return (
            "### Enterprise AI Assistant Analysis\n\n"
            f"I processed your request: **{user_prompt}**.\n\n"
            "The local demo backend is running and ready to handle your query."
        )


llm_gateway = LLMGateway()
