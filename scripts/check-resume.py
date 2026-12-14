"""Compare the exported PDF with the visible CV, excluding site navigation."""
import re
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path

from pypdf import PdfReader


class Resume(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_main = False
        self.text = []
        self.links = []

    def handle_starttag(self, tag, attrs):
        if tag == "main":
            self.in_main = True
        if self.in_main and tag == "a":
            self.links.append(dict(attrs)["href"])

    def handle_endtag(self, tag):
        if tag == "main":
            self.in_main = False

    def handle_data(self, data):
        if self.in_main:
            self.text.append(data)


def tokens(text):
    # Compare words in order, tolerating list markers and line-wrapped hyphens.
    clean = re.sub(r"-\s+", "-", text.replace("•", "").replace("ʼ", "’"))
    return clean.split()


def check():
    root = Path(__file__).resolve().parents[1]
    source = Resume()
    source.feed((root / "resume/index.html").read_text(encoding="utf-8"))
    pdf = PdfReader(root / "resume.pdf")
    if len(pdf.pages) != 2:
        raise ValueError("Expected two pages")
    expected = tokens("".join(source.text))
    actual = tokens("\n".join(p.extract_text() for p in pdf.pages))
    if not expected or expected != actual:
        index = next((i for i, pair in enumerate(zip(expected, actual))
                      if pair[0] != pair[1]), min(len(expected), len(actual)))
        raise ValueError(f"Check word {index + 1}. HTML {expected[index:index+5]}, PDF {actual[index:index+5]}")
    urls = [a.get_object().get("/A", {}).get("/URI")
            for p in pdf.pages for a in p.get("/Annots", [])]
    if Counter(source.links) != Counter(url for url in urls if url):
        raise ValueError("Check PDF links against the page")
    print(f"2 pages, {len(expected)} text tokens in order and {len(source.links)} matching links.")


if __name__ == "__main__":
    check()
