#!/usr/bin/env python3
"""Generate aligned EN and VI two-page A4 CV PDFs for Phạm Minh Hiếu."""

from __future__ import annotations

import io
import os
import shutil
from pathlib import Path

from PIL import Image, ImageDraw
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph

PAGE_W, PAGE_H = A4  # 595.276 x 841.89 pt
MARGIN_X = 42.0
CONTENT_W = PAGE_W - 2 * MARGIN_X

INK = HexColor("#132b42")
ACCENT = HexColor("#22557a")
BODY = HexColor("#22364a")
MUTED = HexColor("#506679")
RULE = HexColor("#cfdbe6")

ROOT = Path(__file__).resolve().parent.parent
PORTRAIT_PATH = ROOT / "public" / "assets" / "hieu.webp"
OUT_PORTFOLIO_DIR = ROOT / "public" / "cv"
OUT_PROJECTS_DIR = ROOT.parent.parent  # /Users/phamminhhieu/Projects


def register_fonts() -> tuple[str, str]:
    candidates = [
        (
            Path.home() / "Library" / "Fonts" / "NotoSans-Regular.ttf",
            Path.home() / "Library" / "Fonts" / "NotoSans-Bold.ttf",
            "NotoSans",
        ),
        (
            Path("/Library/Fonts/NotoSans-Regular.ttf"),
            Path("/Library/Fonts/NotoSans-Bold.ttf"),
            "NotoSans",
        ),
        (
            Path("/System/Library/Fonts/Supplemental/Arial.ttf"),
            Path("/System/Library/Fonts/Supplemental/Arial Bold.ttf"),
            "ArialCV",
        ),
    ]
    for reg_path, bold_path, name in candidates:
        if reg_path.exists() and bold_path.exists():
            reg_name = f"{name}-Regular"
            bold_name = f"{name}-Bold"
            if reg_name not in pdfmetrics.getRegisteredFontNames():
                pdfmetrics.registerFont(TTFont(reg_name, str(reg_path)))
            if bold_name not in pdfmetrics.getRegisteredFontNames():
                pdfmetrics.registerFont(TTFont(bold_name, str(bold_path)))
            pdfmetrics.registerFontFamily(reg_name, normal=reg_name, bold=bold_name)
            return reg_name, bold_name
    raise FileNotFoundError("No Unicode Regular/Bold TrueType font found for CV generation.")


def make_circular_portrait(path: Path, size: int = 380) -> ImageReader:
    """Create a crisp circular portrait JPEG on white paper with subtle outer ring."""
    ss = size * 4
    src = Image.open(path).convert("RGBA").resize((ss, ss), Image.Resampling.LANCZOS)

    mask = Image.new("L", (ss, ss), 0)
    draw_mask = ImageDraw.Draw(mask)
    inset = 10
    draw_mask.ellipse((inset, inset, ss - inset, ss - inset), fill=255)

    canvas_img = Image.new("RGBA", (ss, ss), (255, 255, 255, 255))
    canvas_img.paste(src, (0, 0), mask)

    ring_draw = ImageDraw.Draw(canvas_img)
    ring_draw.ellipse(
        (inset, inset, ss - inset, ss - inset),
        outline=(118, 141, 166, 255),
        width=9,
    )

    final_img = canvas_img.convert("RGB").resize((size, size), Image.Resampling.LANCZOS)
    buf = io.BytesIO()
    final_img.save(buf, format="JPEG", quality=92, optimize=True)
    buf.seek(0)
    return ImageReader(buf)


def draw_link_text(
    c: canvas.Canvas,
    font: str,
    size: float,
    x: float,
    y: float,
    text: str,
    url: str | None = None,
    color=ACCENT,
) -> None:
    c.setFont(font, size)
    c.setFillColor(color)
    c.drawString(x, y, text)
    if url:
        w = pdfmetrics.stringWidth(text, font, size)
        c.linkURL(url, (x, y - 2.5, x + w, y + size), relative=0)


def draw_section_heading(c: canvas.Canvas, bold_font: str, y: float, title: str) -> float:
    c.setFont(bold_font, 10.6)
    c.setFillColor(INK)
    c.drawString(MARGIN_X, y, title)
    c.setStrokeColor(RULE)
    c.setLineWidth(0.7)
    c.line(MARGIN_X, y - 4.5, PAGE_W - MARGIN_X, y - 4.5)
    return y - 18.0


def draw_paragraph(
    c: canvas.Canvas,
    text: str,
    style: ParagraphStyle,
    x: float,
    y_top: float,
    width: float,
) -> float:
    p = Paragraph(text, style)
    _, h = p.wrap(width, 1000)
    p.drawOn(c, x, y_top - h)
    return y_top - h


def draw_bullet(
    c: canvas.Canvas,
    bold_font: str,
    text: str,
    style: ParagraphStyle,
    y_top: float,
    gap_after: float = 3.2,
) -> float:
    c.setFont(bold_font, style.fontSize)
    c.setFillColor(ACCENT)
    c.drawString(MARGIN_X + 1.5, y_top - style.fontSize + 1.0, "•")
    bullet_x = MARGIN_X + 13.0
    next_y = draw_paragraph(c, text, style, bullet_x, y_top, CONTENT_W - 13.0)
    return next_y - gap_after


def draw_footer(c: canvas.Canvas, reg_font: str, page_label: str) -> None:
    y_line = 36.0
    c.setStrokeColor(RULE)
    c.setLineWidth(0.5)
    c.line(MARGIN_X, y_line + 12, PAGE_W - MARGIN_X, y_line + 12)
    c.setFont(reg_font, 8.6)
    c.setFillColor(MUTED)
    c.drawString(MARGIN_X, y_line - 2, "Phạm Minh Hiếu")
    c.drawRightString(PAGE_W - MARGIN_X, y_line - 2, page_label)


CV_EN = {
    "filename": "Pham-Minh-Hieu-CV-EN.pdf",
    "title": "Phạm Minh Hiếu | Software Engineer · .NET, React & AI",
    "subject": "Software Engineer (.NET, React, TypeScript & AI Integration)",
    "subtitle": "Software Engineer · .NET, React & AI",
    "subtitle_p2": "Software Engineer · .NET, React & AI",
    "contacts": [
        ("Phone", "097 340 9127", "tel:+84973409127"),
        ("Email", "hieu.phamgc@gmail.com", "mailto:hieu.phamgc@gmail.com"),
        ("Location", "Ho Chi Minh City, Vietnam", None),
        ("GitHub", "github.com/hieugc", "https://github.com/hieugc"),
        ("LinkedIn", "linkedin.com/in/hieugc", "https://www.linkedin.com/in/hieugc"),
        ("Portfolio", "portfolio.hieu-phamgc.workers.dev", "https://portfolio.hieu-phamgc.workers.dev/"),
    ],
    "summary_title": "SUMMARY",
    "summary": (
        "Software Engineer with 2+ years of experience shipping C# / .NET APIs, tuning SQL Server queries, "
        "deploying to IIS, and building React/TypeScript interfaces alongside practical AI/OCR workflows. "
        "Eager to step into new challenges, adapt fast, and deliver reliable production software from day one."
    ),
    "skills_title": "TECHNICAL SKILLS",
    "skills": [
        ("Backend", "C#, .NET Core, ASP.NET Core MVC, REST APIs, Entity Framework Core (EF Core)"),
        ("Architecture & AI", "Microservices, Clean Architecture, Repository Pattern, OCR, RAG, AI Agents, MCP"),
        ("Databases", "SQL Server, PostgreSQL (pgvector, ltree), MySQL, Elasticsearch"),
        ("Frontend", "React, Next.js, TypeScript, Tailwind CSS"),
        ("Testing & delivery", "Git, xUnit, Playwright, GitHub Actions, Docker Compose, IIS, Cloudflare, S3/MinIO"),
        ("Access control", "SSO, JWT, RBAC, ACL"),
    ],
    "exp_title": "PROFESSIONAL EXPERIENCE",
    "vt_dates": "Mar 2026 – Jun 2026",
    "vt_role": "Software Engineer | Enterprise Systems & AI (.NET Core, React, TypeScript)",
    "vt_agile": "Collaborated in an Agile team using Git Flow, pull requests and daily Scrum meetings.",
    "vt_sub1": "Configurable workflow engine",
    "vt_sub1_bullets": [
        "Built .NET Core microservices using Clean Architecture and a React/TypeScript interface for configuring workflow steps, setting parameters and tracking each run.",
    ],
    "vt_sub2": "Flight record reconciliation and document search",
    "vt_sub2_bullets": [
        "Used GPT-5 to extract flight and cargo data from scanned documents as JSON. Integrated internal APIs to check the data against company records before staff approval.",
        "Synced 250+ files and 25,000+ legacy records to PostgreSQL and Elasticsearch. Added file hashing, retries and checkpoints so scheduled Langflow jobs could resume after failures.",
        "Applied user and role filters to PostgreSQL and Elasticsearch queries and restricted LibreChat agents to authorized Langflow workflows through MCP.",
    ],
    "tv_dates": "Jul 2023 – Dec 2025",
    "tv_role": "Software Engineer (.NET) | Full-stack Developer",
    "tv_sub1": "Press Center platform",
    "tv_sub1_bullets": [
        "Built and deployed an ASP.NET Core MVC and SQL Server application that routed questions from 50 journalists to 5 specialists.",
        "Integrated REST APIs to sync journalist and department directories for single sign-on (SSO) and role-based access control (RBAC).",
        "Eliminated N+1 queries, added SQL Server indexes and tuned stored procedures and views. Managed application deployments on IIS.",
        "Combined TF-IDF with OpenAI embeddings stored in SQL Server to flag potential duplicate questions even when journalists used different wording.",
    ],
    "exp_cont_title": "PROFESSIONAL EXPERIENCE (CONTINUED)",
    "tv_sub2": "Healthcare, public services and telecom applications",
    "tv_sub2_bullets": [
        "Refactored a .NET Core MVC application using the repository pattern so the web application and API could share data access logic.",
        "Built DotNetNuke modules for departments to publish content on the Saigon Hi-Tech Park portal. Optimized Ruby on Rails and MySQL queries for a telecom station map.",
        "Developed Flutter MVVM prototypes for testing through TestFlight and Google Play Console.",
    ],
    "projects_title": "PERSONAL PROJECTS",
    "dm_heading": "DocMind-RAG | Document search and Q&A",
    "dm_dates": "Jul 2026 – Present",
    "dm_url_label": "github.com/hieugc/docmind-rag",
    "dm_url": "https://github.com/hieugc/docmind-rag",
    "dm_bullets": [
        "Built an ASP.NET Core 10 REST API with EF Core and PostgreSQL 17 using SKIP LOCKED renewable leases for concurrent uploads, atomic document-version replacement, and tenant-isolated Local/S3 storage.",
        "Implemented a 4-stage resumable LayoutDecoupledVision PDF pipeline (Poppler -> DocLayout-YOLO ONNX -> XY-Cut ordering -> batched Vision OCR with SHA-256 cache), 3-role AI routing, and fail-fast /health/ready checks.",
        "Built tree-aware PostgreSQL ltree, pgvector HNSW, and Vietnamese unaccent GIN search with Full-Context 40k fast path and deterministic spreadsheet aggregation, achieving <b>92.3% Recall@3</b> vs. 76.9% vector-only across 13 multi-format queries.",
        "Developed a React 19 and Next.js 16 SSE UI opening exact PDF bounding boxes, Excel rows, and XML XPaths; verified locally with <b>87 unit tests, 205 PostgreSQL integration tests, and 23 frontend checks</b>, with GitHub Actions CI passing on main.",
    ],
    "bf_heading": "BusinessForge | .NET and React application generator",
    "bf_dates": "3 apps verified · Dec 2026",
    "bf_url_label": "github.com/hieugc/businessforge",
    "bf_url": "https://github.com/hieugc/businessforge",
    "bf_bullets": [
        "Built a .NET 10 control plane and React 19 Studio (Mermaid ERD/Flow/Sequence designers, 7 UI libraries, idempotent PostgreSQL jobs, and GitHub App publishing) to turn versioned models into standalone .NET, PostgreSQL, and React apps.",
        "Implemented C# and TypeScript code generation for entity relationships (1:1, 1:N, N:1, N:N) with dependency ordering and cycle validation, covered by <b>15 passing relationship contract tests</b>.",
        "Exported and booted generated CRM, HRM, and Inventory starters in clean containers, passing <b>17 structural checks</b> (CRM: 7, HRM: 5, Inventory: 5), Release builds, Playwright UI checks, and GitHub Actions CI on main.",
    ],
    "edu_title": "EDUCATION",
    "edu_school": "Ho Chi Minh City University of Technology (HCMUT)",
    "edu_dates": "2019 – 2023",
    "edu_detail": "Bachelor of Computer Science • GPA 7.0/10",
    "lang_title": "LANGUAGES",
    "lang_lines": [
        "English • IELTS Academic 5.5 (B2). Technical reading, writing and workplace communication.",
        "Japanese • Currently studying at JLPT N4 level.",
    ],
}


CV_VI = {
    "filename": "Pham-Minh-Hieu-CV-VI.pdf",
    "title": "Phạm Minh Hiếu | Kỹ sư phần mềm · .NET, React & AI",
    "subject": "Kỹ sư phần mềm (.NET, React, TypeScript & tích hợp AI)",
    "subtitle": "Kỹ sư phần mềm · .NET, React & AI",
    "subtitle_p2": "Kỹ sư phần mềm · .NET, React & AI",
    "contacts": [
        ("Điện thoại", "097 340 9127", "tel:+84973409127"),
        ("Email", "hieu.phamgc@gmail.com", "mailto:hieu.phamgc@gmail.com"),
        ("Địa điểm", "TP. Hồ Chí Minh, Việt Nam", None),
        ("GitHub", "github.com/hieugc", "https://github.com/hieugc"),
        ("LinkedIn", "linkedin.com/in/hieugc", "https://www.linkedin.com/in/hieugc"),
        ("Portfolio", "portfolio.hieu-phamgc.workers.dev", "https://portfolio.hieu-phamgc.workers.dev/"),
    ],
    "summary_title": "TÓM TẮT",
    "summary": (
        "Kỹ sư phần mềm với hơn 2 năm kinh nghiệm xây dựng hệ thống C# / .NET, tối ưu truy vấn SQL Server, "
        "triển khai IIS và phát triển giao diện React/TypeScript, kết hợp tích hợp AI/OCR thực tế. "
        "Sẵn sàng học nhanh, nhận trách nhiệm và đóng góp sản phẩm ổn định ngay từ ngày đầu."
    ),
    "skills_title": "KỸ NĂNG KỸ THUẬT",
    "skills": [
        ("Backend", "C#, .NET Core, ASP.NET Core MVC, REST API, Entity Framework Core (EF Core)"),
        ("Kiến trúc & AI", "Microservices, Clean Architecture, Repository Pattern, OCR, RAG, AI Agents, MCP"),
        ("Cơ sở dữ liệu", "SQL Server, PostgreSQL (pgvector, ltree), MySQL, Elasticsearch"),
        ("Frontend", "React, Next.js, TypeScript, Tailwind CSS"),
        ("Kiểm thử & triển khai", "Git, xUnit, Playwright, GitHub Actions, Docker Compose, IIS, Cloudflare, S3/MinIO"),
        ("Bảo mật", "SSO, JWT, RBAC, ACL"),
    ],
    "exp_title": "KINH NGHIỆM LÀM VIỆC",
    "vt_dates": "03/2026 – 06/2026",
    "vt_role": "Kỹ sư phần mềm | Hệ thống doanh nghiệp và AI (.NET Core, React, TypeScript)",
    "vt_agile": "Cùng nhóm Agile sử dụng Git Flow, tạo pull request và họp Scrum mỗi sáng.",
    "vt_sub1": "Hệ thống cấu hình và thực thi quy trình",
    "vt_sub1_bullets": [
        "Xây dựng các microservice .NET Core theo Clean Architecture và giao diện React/TypeScript để cấu hình các bước trong quy trình, thiết lập tham số và theo dõi từng lần chạy.",
    ],
    "vt_sub2": "Đối soát chứng từ chuyến bay và tra cứu tài liệu",
    "vt_sub2_bullets": [
        "Dùng GPT-5 trích xuất dữ liệu chuyến bay và hàng hóa từ ảnh chứng từ sang JSON. Tích hợp API nội bộ để đối chiếu dữ liệu trước khi chuyên viên xác nhận.",
        "Đồng bộ hơn 250 tệp và hơn 25.000 bản ghi cũ vào PostgreSQL và Elasticsearch. Tích hợp kiểm tra mã băm, cơ chế thử lại và lưu tiến độ để tác vụ Langflow có thể chạy tiếp sau lỗi.",
        "Lọc dữ liệu theo người dùng và vai trò ngay trong truy vấn PostgreSQL và Elasticsearch. Giới hạn tác nhân LibreChat ở các quy trình Langflow được cấp quyền qua MCP.",
    ],
    "tv_dates": "07/2023 – 12/2025",
    "tv_role": "Kỹ sư phần mềm (.NET) | Lập trình viên Full-stack",
    "tv_sub1": "Hệ thống Trung tâm Báo chí",
    "tv_sub1_bullets": [
        "Xây dựng và triển khai ứng dụng ASP.NET Core MVC và SQL Server để tiếp nhận câu hỏi từ 50 phóng viên và chuyển đến 5 chuyên viên phụ trách.",
        "Tích hợp REST API để đồng bộ danh mục phóng viên và phòng ban, hỗ trợ đăng nhập một lần (SSO) và phân quyền theo vai trò (RBAC).",
        "Xử lý truy vấn N+1, bổ sung chỉ mục SQL Server, tối ưu stored procedure và view, đồng thời phụ trách triển khai ứng dụng trên IIS.",
        "Kết hợp TF-IDF và vector nhúng của OpenAI lưu trong SQL Server để phát hiện câu hỏi có nội dung trùng lặp dù cách diễn đạt khác nhau.",
    ],
    "exp_cont_title": "KINH NGHIỆM LÀM VIỆC (TIẾP THEO)",
    "tv_sub2": "Ứng dụng y tế, dịch vụ công và viễn thông",
    "tv_sub2_bullets": [
        "Tái cấu trúc ứng dụng .NET Core MVC theo Repository Pattern để giao diện web và API dùng chung phần xử lý truy cập dữ liệu.",
        "Xây dựng các mô-đun DotNetNuke để các phòng ban đăng tin trên cổng Khu Công nghệ cao TP.HCM. Tối ưu truy vấn Ruby on Rails và MySQL cho bản đồ trạm viễn thông.",
        "Phát triển bản thử nghiệm Flutter theo MVVM để kiểm thử qua TestFlight và Google Play Console.",
    ],
    "projects_title": "DỰ ÁN CÁ NHÂN",
    "dm_heading": "DocMind-RAG | Tra cứu và hỏi đáp tài liệu",
    "dm_dates": "07/2026 – Hiện tại",
    "dm_url_label": "github.com/hieugc/docmind-rag",
    "dm_url": "https://github.com/hieugc/docmind-rag",
    "dm_bullets": [
        "Xây dựng REST API bằng ASP.NET Core 10, EF Core và PostgreSQL 17, dùng SKIP LOCKED với cơ chế gia hạn lease để xử lý upload song song, thay thế phiên bản chỉ mục nguyên tử và tách lưu trữ Local/S3 theo tenant.",
        "Triển khai pipeline PDF LayoutDecoupledVision 4 giai đoạn có phục hồi (Poppler -> DocLayout-YOLO ONNX -> sắp xếp XY-Cut -> Vision OCR theo lô với cache SHA-256), định tuyến AI 3 vai trò và kiểm tra sẵn sàng /health/ready.",
        "Xây dựng tìm kiếm theo cây PostgreSQL ltree, pgvector HNSW và GIN không dấu tiếng Việt kèm lối tắt Full-Context 40k và tổng hợp bảng tính xác định, đạt <b>Recall@3 92,3%</b> (so với 76,9% chỉ dùng vector trên 13 câu hỏi đa định dạng).",
        "Phát triển giao diện React 19 và Next.js 16 SSE mở đúng bounding box PDF, dòng Excel và XML XPath; xác thực cục bộ với <b>87 kiểm thử unit, 205 kiểm thử PostgreSQL và 23 kiểm tra frontend</b>, cùng GitHub Actions CI xanh trên main.",
    ],
    "bf_heading": "BusinessForge | Công cụ tạo ứng dụng .NET và React",
    "bf_dates": "Xác thực 3 app · 12/2026",
    "bf_url_label": "github.com/hieugc/businessforge",
    "bf_url": "https://github.com/hieugc/businessforge",
    "bf_bullets": [
        "Xây dựng control plane .NET 10 và React 19 Studio (thiết kế Mermaid ERD/Flow/Sequence, 7 thư viện UI, tác vụ nền PostgreSQL idempotent và đẩy mã qua GitHub App) sinh ứng dụng .NET, PostgreSQL và React độc lập.",
        "Phát triển tính năng sinh mã C# và TypeScript cho quan hệ giữa các thực thể (1:1, 1:N, N:1, N:N) theo thứ tự phụ thuộc và chống vòng lặp, đạt đủ <b>15 kiểm thử hợp đồng quan hệ</b>.",
        "Xuất và khởi chạy độc lập 3 ứng dụng CRM, HRM và Inventory trong container sạch, đạt <b>17 kiểm thử cấu trúc</b> (CRM: 7, HRM: 5, Inventory: 5), biên dịch Release, kiểm thử UI Playwright và GitHub Actions CI xanh trên main.",
    ],
    "edu_title": "HỌC VẤN",
    "edu_school": "Trường Đại học Bách khoa, ĐHQG TP.HCM",
    "edu_dates": "2019 – 2023",
    "edu_detail": "Cử nhân Khoa học Máy tính • GPA 7,0/10",
    "lang_title": "NGOẠI NGỮ",
    "lang_lines": [
        "Tiếng Anh • IELTS Academic 5.5 (B2). Đọc, viết tài liệu kỹ thuật và giao tiếp trong công việc.",
        "Tiếng Nhật • Đang học ở trình độ JLPT N4.",
    ],
}


def build_cv(data: dict, out_path: Path, portrait: ImageReader, reg_font: str, bold_font: str) -> None:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    c = canvas.Canvas(str(out_path), pagesize=A4)
    c.setTitle(data["title"])
    c.setAuthor("Phạm Minh Hiếu")
    c.setSubject(data["subject"])
    c.setCreator("portfolio/scripts/generate_cv.py")

    body_style = ParagraphStyle(
        "cv_body",
        fontName=reg_font,
        fontSize=9.15,
        leading=12.6,
        textColor=BODY,
    )
    summary_style = ParagraphStyle(
        "cv_summary",
        fontName=reg_font,
        fontSize=9.25,
        leading=12.8,
        textColor=BODY,
    )
    skill_val_style = ParagraphStyle(
        "cv_skill_val",
        fontName=reg_font,
        fontSize=8.95,
        leading=12.0,
        textColor=BODY,
    )

    # ---------------- PAGE 1 ----------------
    c.setFont(bold_font, 24.5)
    c.setFillColor(INK)
    c.drawString(MARGIN_X, PAGE_H - 44.0, "PHẠM MINH HIẾU")

    c.setFont(bold_font, 12.6)
    c.setFillColor(ACCENT)
    c.drawString(MARGIN_X, PAGE_H - 63.0, data["subtitle"])

    # Portrait top-right
    avatar_size = 104.0
    c.drawImage(
        portrait,
        PAGE_W - MARGIN_X - avatar_size,
        PAGE_H - 25.0 - avatar_size,
        width=avatar_size,
        height=avatar_size,
    )

    # Contact block (6 rows)
    cy = PAGE_H - 83.0
    for label, val, url in data["contacts"]:
        c.setFont(bold_font, 8.9)
        c.setFillColor(INK)
        c.drawString(MARGIN_X, cy, label)
        draw_link_text(
            c,
            reg_font,
            8.9,
            MARGIN_X + 70.0,
            cy,
            val,
            url=url,
            color=ACCENT if url else BODY,
        )
        cy -= 12.2

    # Summary
    y = draw_section_heading(c, bold_font, cy - 8.0, data["summary_title"])
    y = draw_paragraph(c, data["summary"], summary_style, MARGIN_X, y + 3.0, CONTENT_W)

    # Technical skills
    y = draw_section_heading(c, bold_font, y - 16.0, data["skills_title"]) + 2.0
    for label, val in data["skills"]:
        c.setFont(bold_font, 8.95)
        c.setFillColor(ACCENT)
        c.drawString(MARGIN_X, y - 9.0, label)
        y = draw_paragraph(c, val, skill_val_style, MARGIN_X + 114.0, y, CONTENT_W - 114.0) - 2.6

    # Professional experience (Page 1)
    y = draw_section_heading(c, bold_font, y - 13.0, data["exp_title"]) + 1.0

    # Vũ Thảo
    c.setFont(bold_font, 11.4)
    c.setFillColor(INK)
    c.drawString(MARGIN_X, y - 9.0, "Vũ Thảo")
    c.setFont(reg_font, 8.9)
    c.setFillColor(MUTED)
    c.drawRightString(PAGE_W - MARGIN_X, y - 9.0, data["vt_dates"])
    y -= 21.5

    c.setFont(bold_font, 9.4)
    c.setFillColor(ACCENT)
    c.drawString(MARGIN_X, y, data["vt_role"])
    y -= 9.0

    y = draw_bullet(c, bold_font, data["vt_agile"], body_style, y, gap_after=5.0)

    c.setFont(bold_font, 9.7)
    c.setFillColor(INK)
    c.drawString(MARGIN_X, y - 10.5, data["vt_sub1"])
    y -= 17.0
    for b in data["vt_sub1_bullets"]:
        y = draw_bullet(c, bold_font, b, body_style, y, gap_after=4.5)

    c.setFont(bold_font, 9.7)
    c.setFillColor(INK)
    c.drawString(MARGIN_X, y - 9.5, data["vt_sub2"])
    y -= 16.0
    for b in data["vt_sub2_bullets"]:
        y = draw_bullet(c, bold_font, b, body_style, y, gap_after=2.8)

    # Tri Viet JSC (Page 1 part)
    y -= 7.0
    c.setFont(bold_font, 11.4)
    c.setFillColor(INK)
    c.drawString(MARGIN_X, y - 9.0, "Tri Viet JSC")
    c.setFont(reg_font, 8.9)
    c.setFillColor(MUTED)
    c.drawRightString(PAGE_W - MARGIN_X, y - 9.0, data["tv_dates"])
    y -= 21.5

    c.setFont(bold_font, 9.4)
    c.setFillColor(ACCENT)
    c.drawString(MARGIN_X, y, data["tv_role"])
    y -= 14.5

    c.setFont(bold_font, 9.7)
    c.setFillColor(INK)
    c.drawString(MARGIN_X, y, data["tv_sub1"])
    y -= 6.5
    for b in data["tv_sub1_bullets"]:
        y = draw_bullet(c, bold_font, b, body_style, y, gap_after=2.8)

    assert y >= 52.0, f"Page 1 overflowed lower margin (remaining y={y:.1f}pt)"
    draw_footer(c, reg_font, "1 / 2")
    c.showPage()

    # ---------------- PAGE 2 ----------------
    c.setFont(bold_font, 16.5)
    c.setFillColor(INK)
    c.drawString(MARGIN_X, PAGE_H - 46.0, "PHẠM MINH HIẾU")
    c.setFont(reg_font, 9.0)
    c.setFillColor(MUTED)
    c.drawRightString(PAGE_W - MARGIN_X, PAGE_H - 44.0, data["subtitle_p2"])

    y = draw_section_heading(c, bold_font, PAGE_H - 76.0, data["exp_cont_title"]) + 1.0

    c.setFont(bold_font, 11.4)
    c.setFillColor(INK)
    c.drawString(MARGIN_X, y - 9.0, "Tri Viet JSC")
    c.setFont(reg_font, 8.9)
    c.setFillColor(MUTED)
    c.drawRightString(PAGE_W - MARGIN_X, y - 9.0, data["tv_dates"])
    y -= 23.0

    c.setFont(bold_font, 9.7)
    c.setFillColor(INK)
    c.drawString(MARGIN_X, y, data["tv_sub2"])
    y -= 6.5
    for b in data["tv_sub2_bullets"]:
        y = draw_bullet(c, bold_font, b, body_style, y, gap_after=3.4)

    # Personal Projects
    y = draw_section_heading(c, bold_font, y - 14.0, data["projects_title"]) + 1.0

    # DocMind-RAG
    c.setFont(bold_font, 11.4)
    c.setFillColor(INK)
    c.drawString(MARGIN_X, y - 9.0, data["dm_heading"])
    c.setFont(reg_font, 8.9)
    c.setFillColor(MUTED)
    c.drawRightString(PAGE_W - MARGIN_X, y - 9.0, data["dm_dates"])
    y -= 21.5
    draw_link_text(c, reg_font, 9.1, MARGIN_X, y, data["dm_url_label"], url=data["dm_url"])
    y -= 9.5
    for b in data["dm_bullets"]:
        y = draw_bullet(c, bold_font, b, body_style, y, gap_after=3.2)

    # BusinessForge (3 bullets + link)
    y -= 7.0
    c.setFont(bold_font, 11.4)
    c.setFillColor(INK)
    c.drawString(MARGIN_X, y - 9.0, data["bf_heading"])
    c.setFont(reg_font, 8.9)
    c.setFillColor(MUTED)
    c.drawRightString(PAGE_W - MARGIN_X, y - 9.0, data["bf_dates"])
    y -= 21.5
    draw_link_text(c, reg_font, 9.1, MARGIN_X, y, data["bf_url_label"], url=data["bf_url"])
    y -= 9.5
    for b in data["bf_bullets"]:
        y = draw_bullet(c, bold_font, b, body_style, y, gap_after=3.2)

    # Education
    y = draw_section_heading(c, bold_font, y - 14.0, data["edu_title"]) + 1.0
    c.setFont(bold_font, 9.7)
    c.setFillColor(INK)
    c.drawString(MARGIN_X, y - 8.5, data["edu_school"])
    c.setFont(reg_font, 8.9)
    c.setFillColor(MUTED)
    c.drawRightString(PAGE_W - MARGIN_X, y - 8.5, data["edu_dates"])
    y -= 22.0
    c.setFont(reg_font, 9.25)
    c.setFillColor(BODY)
    c.drawString(MARGIN_X, y, data["edu_detail"])
    y -= 18.0

    # Languages
    y = draw_section_heading(c, bold_font, y - 6.0, data["lang_title"]) + 1.0
    for line in data["lang_lines"]:
        c.setFont(reg_font, 9.25)
        c.setFillColor(BODY)
        c.drawString(MARGIN_X, y - 8.5, line)
        y -= 15.0

    assert y >= 52.0, f"Page 2 overflowed lower margin (remaining y={y:.1f}pt)"
    draw_footer(c, reg_font, "2 / 2")
    c.showPage()
    c.save()


def main() -> None:
    reg_font, bold_font = register_fonts()
    portrait = make_circular_portrait(PORTRAIT_PATH)
    for spec in (CV_EN, CV_VI):
        dest = OUT_PORTFOLIO_DIR / spec["filename"]
        build_cv(spec, dest, portrait, reg_font, bold_font)
        standalone = OUT_PROJECTS_DIR / spec["filename"]
        if standalone.parent.exists():
            shutil.copy2(dest, standalone)
        print(f"Generated {dest} ({dest.stat().st_size} bytes) -> copied {standalone}")


if __name__ == "__main__":
    main()
