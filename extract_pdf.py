import pymupdf

doc = pymupdf.open("AlebrijeVTT_Especificacion_Tecnica_Completa.pdf")
text = ""
for page in doc:
    text += page.get_text()

with open("pdf_content.txt", "w", encoding="utf-8") as f:
    f.write(text)

print("PDF text extracted to pdf_content.txt")
