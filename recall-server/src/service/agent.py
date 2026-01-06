from pydantic import BaseModel
from typing import Optional

class MemoryAgent(BaseModel):
    memory_text: Optional[str] = None
    query_text: Optional[str] = None

    def classify_input(self, user_input: str):
        if user_input.lower().startswith(("memory", "save")):
            self.memory_text = user_input
            return "memory"
        else:
            self.query_text = user_input
            return "query"