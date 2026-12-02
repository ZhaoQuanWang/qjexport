"""
去除 ImageGen 在右下角生成的 "AI生成 WORKBUDDY" 水印。
使用 OpenCV inpaint（Telea 纹理合成），只修复水印文字所在的文字区域，
对背景影响最小。
用法：python remove_watermark.py <图片路径> [输出路径]
"""
import sys
from pathlib import Path
import cv2
import numpy as np


def remove_watermark(src: Path, dst: Path) -> None:
    img = cv2.imread(str(src))
    if img is None:
        raise SystemExit(f"cannot read {src}")
    h, w = img.shape[:2]

    # 水印位于右下角：先裁出该区域，用亮度阈值检测浅色文字像素作为 mask
    # 区域按图片比例取右下角
    rw, rh = int(w * 0.17), int(h * 0.10)
    x0, y0 = w - rw, h - rh
    region = img[y0:h, x0:w]

    gray = cv2.cvtColor(region, cv2.COLOR_BGR2GRAY)
    # 水印是浅灰白文字；用自适应阈值找出高亮且低饱和的文字笔画
    hsv = cv2.cvtColor(region, cv2.COLOR_BGR2HSV)
    # 文字为接近白/浅灰，饱和度低、亮度高
    mask = cv2.inRange(hsv, np.array([0, 0, 150]), np.array([180, 70, 255]))

    # 形态学膨胀让笔画连成片，便于 inpaint 覆盖抗锯齿边缘
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    mask = cv2.dilate(mask, kernel, iterations=1)

    full_mask = np.zeros((h, w), dtype=np.uint8)
    full_mask[y0:h, x0:w] = mask

    # inpaint 修复
    out = cv2.inpaint(img, full_mask, 5, cv2.INPAINT_TELEA)
    cv2.imwrite(str(dst), out, [cv2.IMWRITE_PNG_COMPRESSION, 6])
    print(f"saved: {dst}  (masked {int((full_mask > 0).sum())} px)")


if __name__ == "__main__":
    src = Path(sys.argv[1])
    dst = Path(sys.argv[2]) if len(sys.argv) > 2 else src
    remove_watermark(src, dst)
