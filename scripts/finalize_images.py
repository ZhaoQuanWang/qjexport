"""
批量处理生成的图片：
1. 去除右下角水印（inpaint）
2. 按目标文件名重命名，覆盖旧占位图（改为 .png 扩展名）
3. 删除旧 svg 占位图与测试文件

图片路径映射基于 site.ts 中的引用，目标统一为 .png。
"""
import sys
from pathlib import Path
import cv2
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "public" / "images"


def remove_watermark(img: np.ndarray) -> np.ndarray:
    h, w = img.shape[:2]
    rw, rh = int(w * 0.17), int(h * 0.10)
    x0, y0 = w - rw, h - rh
    region = img[y0:h, x0:w]
    hsv = cv2.cvtColor(region, cv2.COLOR_BGR2HSV)
    mask = cv2.inRange(hsv, np.array([0, 0, 150]), np.array([180, 70, 255]))
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    mask = cv2.dilate(mask, kernel, iterations=1)
    full = np.zeros((h, w), dtype=np.uint8)
    full[y0:h, x0:w] = mask
    return cv2.inpaint(img, full, 5, cv2.INPAINT_TELEA)


# (目录, 目标文件名, 生成文件的时间戳关键词) —— 按生成顺序匹配
PLAN = [
    ("hero",   "hero-01.png",   "Professional_automotive_export"),
    ("hero",   "hero-02.png",   "Another_view_of_automotive_exp"),
    ("company","company-01.png","Modern_bright_corporate_office"),
    ("company","company-02.png","Professional_vehicle_inspectio"),
    ("cars/new",     "new-01.png", "Brand_new_modern_white_SUV"),
    ("cars/new",     "new-02.png", "Brand_new_dark_blue_luxury_sed"),
    ("cars/new",     "new-03.png", "Brand_new_silver_compact_cross"),
    ("cars/new",     "new-04.png", "Brand_new_modern_electric_seda"),
    ("cars/used",    "used-01.png","Used_car_for_sale__clean_dark"),
    ("cars/used",    "used-02.png","Used_car_for_sale__clean_white"),
    ("cars/used",    "used-03.png","Used_car_for_sale__clean_black"),
    ("cars/used",    "used-04.png","Used_car_for_sale__clean_blue"),
    ("cars/motorcycle","moto-01.png","Modern_street_fighter_motorcyc"),
    ("cars/motorcycle","moto-02.png","Modern_sport_racing_motorcycle"),
    ("cars/motorcycle","moto-03.png","Modern_off_road_dirt_bike_moto"),
    ("cars/commercial","com-01.png","Modern_white_light_duty_pickup"),
    ("cars/commercial","com-02.png","Modern_heavy_duty_semi_truck_t"),
    ("cars/commercial","com-03.png","Modern_white_passenger_coach_b"),
    ("parts",   "parts-01.png", "Automotive_engine_component"),
    ("parts",   "parts-02.png", "Automotive_chassis_parts__brak"),
    ("parts",   "parts-03.png", "Automotive_body_parts__car_hea"),
    ("parts",   "parts-04.png", "Automotive_wear_parts__oil_fil"),
    ("news",    "news-01.png",  "New_energy_electric_vehicles_b"),
    ("news",    "news-02.png",  "Business_documents_and_contrac"),
    ("news",    "news-03.png",  "Used_car_inspection_and_qualit"),
]


def main():
    for subdir, target, keyword in PLAN:
        d = IMG / subdir
        matches = [f for f in d.glob("*.png") if f.name.startswith(keyword)]
        if not matches:
            print(f"!! NOT FOUND: {keyword} in {d}")
            continue
        src = matches[0]
        img = cv2.imread(str(src))
        out = remove_watermark(img)
        dst = d / target
        cv2.imwrite(str(dst), out, [cv2.IMWRITE_PNG_COMPRESSION, 6])
        if src.resolve() != dst.resolve():
            src.unlink()
        print(f"OK {subdir}/{target}")

    # 删除旧 svg 占位图与测试文件
    removed = 0
    for f in IMG.rglob("*.svg"):
        f.unlink(); removed += 1
    for f in IMG.rglob("test-nowm*.png"):
        f.unlink(); removed += 1
    for f in IMG.rglob("logo-preview-dark.jpg"):
        f.unlink(); removed += 1
    print(f"removed old files: {removed}")


if __name__ == "__main__":
    main()
