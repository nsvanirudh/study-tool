from pypdf import PdfReader

def extract_text_from_pdf(filepath: str) -> str:
    reader = PdfReader(filepath)
    text = ""
    for page in reader.pages:
        text += page.extract_text() + "\n"
    return text

def extract_concepts_llm(text: str):
    # TODO: Implement LLM extraction logic
    pass
