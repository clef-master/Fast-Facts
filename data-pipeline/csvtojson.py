from pathlib import Path;
import pandas as pd;

BASE_DIR = Path(__file__).resolve().parent
CSV_PATH = BASE_DIR / "master_categories.csv"
OUTPUT_PATH = BASE_DIR.parent / "src" / "data" / "categories.json"

def build_categories() -> None:
    if not CSV_PATH.exists():
        raise FileNotFoundError(f"Could not find CSV at: {CSV_PATH}")

    # Read the CSV
    df = pd.read_csv(CSV_PATH, header=None, encoding="utf-8-sig")

    names = (
        df.stack() # Turns into Pandas series
        .astype(str) # Treats as text
        .str.strip() # Removes leading or trailing spaces
        .loc[lambda s: s != ""] # Removes any empty lines after stripping
        .drop_duplicates() # Removes duplicates
    )

    out_df = pd.DataFrame({
        "id": range(1, len(names) + 1),
        "name": names.values,
        "domain": "General",
    })

    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True) # Create src/data folder
    out_df.to_json(OUTPUT_PATH, orient="records", indent=2, force_ascii=False) # Format JSON

    print(f"Success! Exported {len(out_df)} categories to {OUTPUT_PATH}")

if __name__ == "__main__":
    build_categories()

