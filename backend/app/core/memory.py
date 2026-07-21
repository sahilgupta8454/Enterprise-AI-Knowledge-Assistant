class MemoryManager:
    def __init__(self):
        self.memory = []

    def add(self, item: str):
        self.memory.append(item)

    def get(self):
        return self.memory
