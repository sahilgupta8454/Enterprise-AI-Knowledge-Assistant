import os
from typing import Any, Dict

import pandas as pd


class CodeSandbox:
    def run_code(self, code_str: str, data_filename: str = "sample_sales.csv") -> Dict[str, Any]:
        data_path = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "data", data_filename)
        if os.path.exists(data_path) and data_path.endswith(".csv"):
            df = pd.read_csv(data_path)
            return {"rows": len(df), "columns": list(df.columns), "preview": df.head(5).to_dict(orient="records")}
        return {"rows": 0, "columns": [], "preview": []}


sandbox = CodeSandbox()
