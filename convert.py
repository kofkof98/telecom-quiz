import easyocr
from pdf2image import convert_from_path
import json
import os
import re

def ocr_to_data():
    pdf_path = "精選題庫.pdf"
    output_path = "src/data.js"
    
    print("🚀 正在初始化 OCR 引擎（第一次執行會下載模型，請稍候）...")
    reader = easyocr.Reader(['ch_tra', 'en']) # 支援繁體中文與英文

    print("📸 正在將 PDF 轉換為圖片...")
    # 若報錯，請確認 poppler 已安裝
    images = convert_from_path(pdf_path)
    
    quiz_data = []
    current_cat = "一般題庫"
    temp_q = None

    for i, img in enumerate(images):
        print(f"⏳ 正在辨識第 {i+1}/{len(images)} 頁...")
        # 轉成 numpy 格式供 easyocr 讀取
        import numpy as np
        results = reader.readtext(np.array(img), detail=0)
        
        for line in results:
            line = line.strip()
            if not line or "PAGE" in line or "版權所有" in line: continue

            # 偵測題目 (通常包含問號)
            if "?" in line or "？" in line:
                if temp_q and len(temp_q["options"]) >= 2:
                    quiz_data.append(temp_q)
                
                temp_q = {
                    "id": len(quiz_data) + 1,
                    "category": current_cat,
                    "question": line,
                    "options": [],
                    "answer": None,
                    "explanation": ""
                }
                continue

            # 偵測選項 (A. B. C. D.)
            if temp_q and re.match(r'^[A-D][\.\s]', line):
                temp_q["options"].append(line[2:].strip())
                continue

            # 偵測答案
            ans_match = re.search(r'(解答|答案)[:：]\s?([A-D])', line)
            if temp_q and ans_match:
                temp_q["answer"] = ord(ans_match.group(2)) - ord('A')
                continue

            # 分類偵測 (短行且不在題目內)
            if len(line) < 10 and not temp_q:
                current_cat = line

    # 存檔
    with open(output_path, "w", encoding="utf-8") as f:
        f.write("export const quizData = ")
        json.dump(quiz_data, f, ensure_ascii=False, indent=2)
        f.write(";")
    
    print(f"🎉 完成！共抓取 {len(quiz_data)} 題。")

if __name__ == "__main__":
    ocr_to_data()