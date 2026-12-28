const vi = {
  academic: "ĐỒ ÁN TỐT NGHIỆP · ỨNG DỤNG WEB",
  agile: "Làm việc trong nhóm Agile, sử dụng Git Flow, tạo pull request và họp Scrum mỗi sáng.",
  aiIntegrationLabel: "AI & tích hợp · dự án doanh nghiệp",
  architectureNote: "Minh họa luồng công nghệ — không phải sơ đồ kiến trúc triển khai thực tế.",
  backTop: "Về đầu trang ↑",
  bfApp: "Ứng dụng",
  bfCRM: "Giữ liên hệ khi xóa khách hàng tiềm năng.",
  bfChecks: "Nội dung kiểm tra nghiệm thu",
  bfChecksBody: "Bộ kiểm thử dừng Studio và ControlApi, xác minh từng tệp ZIP rồi khởi chạy ứng dụng đã xuất trong container sạch. Playwright kiểm tra giao diện tải thành công, các lượt benchmark Gemini lưu 15/15 đánh giá thực vào PostgreSQL và kiểm thử CSDL xác minh các ràng buộc sau:",
  bfContract: "Cả 15 kiểm thử riêng về quy tắc sinh mã đều đạt, bao gồm các quan hệ một-một, một-nhiều, nhiều-một và nhiều-nhiều trong mã C# và TypeScript.",
  bfDate: "12/2026",
  bfDesc: "Xây dựng control plane .NET và React Studio chuyển mô hình dữ liệu, luồng xử lý và quy tắc nghiệp vụ có quản lý phiên bản thành ứng dụng .NET, PostgreSQL và React chạy độc lập.",
  bfDetails: "Kiến trúc và kết quả kiểm thử",
  bfExample: "Trong CRM, một khách hàng tiềm năng có thể có nhiều người liên hệ. Khi xóa khách hàng tiềm năng, hệ thống phải giữ lại các liên hệ. Tôi khai báo quy tắc này một lần trong mô hình. Cơ sở dữ liệu được tạo ra sẽ tự gỡ liên kết và giữ nguyên các bản ghi liên hệ.",
  bfHRM: "Chặn xóa nhân viên đã có đơn nghỉ phép.",
  bfHow: "Từ quy tắc nghiệp vụ đến mã nguồn",
  bfInfo: "CRM, HRM và Inventory đạt 17 kiểm thử cấu trúc trong môi trường sạch (12/2026); Studio v3 kèm Flow/Sequence designer và GitHub App client đạt chuẩn CI trên GitHub Actions.",
  bfInventory: "Từ chối mã sản phẩm (SKU) trùng lặp.",
  bfPassed: "Kiểm thử cấu trúc đạt",
  bfResult: "Xác thực 3 app độc lập & CI",
  bfRule: "Ví dụ về ràng buộc dữ liệu",
  bfStage0: "Thiết kế trực quan",
  bfStage1: "Sinh mã",
  bfStage2: "Tác vụ nền & GitHub",
  bfStage3: "Build độc lập & CI",
  bfStep0: "Trong React Studio, người dùng thiết kế thực thể, sơ đồ Mermaid ERD/Flow và Sequence, cấu hình App Designer với 7 thư viện UI (25 wireframe) và xem trước từng bước trước khi lưu phiên bản.",
  bfStep1: "Trình biên dịch kiểm tra kiểu dữ liệu, quan hệ và sắp xếp các bước sinh mã theo thứ tự phụ thuộc, từ chối vòng lặp và xung đột đường dẫn trước khi ghi mã C# và TypeScript.",
  bfStep2: "ControlApi .NET lưu tác vụ trong PostgreSQL với khóa chống trùng lặp và tiếp quản lease khi tiến trình treo, đồng thời GitHub App client cấp token theo phạm vi để đẩy mã nguồn lên repository.",
  bfStep3: "Mỗi bản xuất lưu chính xác phiên bản mô hình và công cụ, kiểm tra bản dựng Release, quy tắc kiến trúc, kiểm thử tự sinh và khớp với các cổng chất lượng xanh trên GitHub Actions.",
  contact: "Liên hệ",
  coreStackLabel: "Backend",
  dataSecurityLabel: "Dữ liệu & bảo mật",
  decisions: "Chi tiết kỹ thuật",
  diagramAgentDB: "Agent + CSDL",
  diagramAria: "Sơ đồ công nghệ minh họa",
  diagramFlightDocument: "Phiếu chuyến bay",
  diagramIndexing: "OCR / lập chỉ mục",
  diagramLegacyData: "CSDL cũ + tài liệu",
  diagramLibreChat: "LibreChat / Agent nhúng",
  diagramSignDecision: "Ký / Không ký",
  diagramWebUI: "Giao diện web",
  dm0: "Pipeline PDF LayoutDecoupledVision 4 giai đoạn có phục hồi (Poppler -> DocLayout-YOLO ONNX tự xoay 180°/90°/270° -> sắp xếp XY-Cut -> cắt nét cao <= 3200px cho bảng/công thức -> Vision OCR theo PromptTask & hậu kiểm OcrQualityValidator), định tuyến AI 3 vai trò, worker lease PostgreSQL SKIP LOCKED và kiểm tra sẵn sàng /health/ready.",
  dm1: "Truy xuất thích ứng 3 tầng & bảo vệ prompt: tổng hợp bảng tính câu tự nhiên/SQL xác định, Full-Context 40k token, định tuyến chủ đề hai bước ltree + pgvector HNSW + FTS không dấu 2 tầng + Cross-Encoder TEI ARM64 (từ chối tất định theo MinScore), cache embedding SHA-256, giao diện Next.js 16 SSE và lưu trữ cô lập theo tenant Local/S3.",
  dm2: "Xác thực cục bộ và CI với 131 kiểm thử unit, 248 kiểm thử tích hợp PostgreSQL và 32 contract test frontend (migration, phục hồi OCR, tính toán bảng không cần LLM, quota demo và cô lập tenant; tổng chi phí test thực tế $0,85 cho 1.574.930 token / 1.091 request OpenAI).",
  dmDate: "07/2026 – Hiện tại",
  dmDesc: "Đặt câu hỏi tiếng Việt hoặc tiếng Anh trên PDF, bảng tính và XML, so sánh các luồng tìm kiếm và mở đúng vùng trích dẫn (bounding box, dòng bảng tính hoặc XPath).",
  dmInfo: "Đo kiểm chuẩn trên 10 định dạng & 25 câu hỏi vàng (90% faithfulness, 100% độ phủ chấm, 5/5 bẫy câu hỏi) với tổng chi phí OpenAI demo chỉ $0,85 (1,57 triệu token); CI backend & frontend xanh trên nhánh main.",
  dmResult: "76% Recall@5 · 84,6% Citation · CI xanh",
  dmVideoCaption: "Video walkthrough 1080p không tiếng (86 giây): kiến trúc 4 tầng, hàng đợi upload đa tuyến, phục hồi scan ngược 180°, RAG 3 tầng và bộ Eval.",
  downloadCv: "Tải CV",
  dynamicWorkflow1: "Hỗ trợ cấu hình quy tắc nghiệp vụ, tham số và thứ tự thực thi các bước.",
  dynamicWorkflow2: "Xây dựng các microservice .NET Core theo Clean Architecture.",
  dynamicWorkflow3: "Xây dựng giao diện React và TypeScript để cấu hình từng bước và theo dõi mỗi lần chạy.",
  dynamicWorkflowContext: "Vũ Thảo · Hệ thống nội bộ doanh nghiệp",
  dynamicWorkflowDesc: "Nền tảng nội bộ quản trị quy trình nghiệp vụ động: cấu hình thông số, trình tự xử lý và thực thi luồng theo mô hình điều phối tương tự n8n.",
  dynamicWorkflowTitle: "Nền tảng quy trình nghiệp vụ động",
  dynamicWorkflowType: "QUY TRÌNH NGHIỆP VỤ · ĐIỀU PHỐI LUỒNG",
  educationTitle: "Học vấn & ngoại ngữ",
  exp1: "Xử lý truy vấn N+1, bổ sung chỉ mục SQL Server, tối ưu stored procedure và view, triển khai ứng dụng trên IIS.",
  exp2: "Kết hợp TF-IDF và vector nhúng của OpenAI để phát hiện câu hỏi trùng ý dù cách diễn đạt khác nhau.",
  exp3: "Tích hợp REST API đồng bộ danh mục phóng viên và phòng ban để hỗ trợ đăng nhập một lần và phân quyền theo vai trò.",
  exp4: "Xây dựng mô-đun đăng tin cho Khu Công nghệ cao TP.HCM và tối ưu truy vấn MySQL cho bản đồ trạm viễn thông.",
  experienceDate: "07/2023 – 12/2025",
  experienceIntro: "Xây dựng và triển khai hệ thống Trung tâm Báo chí để chuyển câu hỏi từ 50 phóng viên đến 5 chuyên viên phụ trách.",
  experienceRole: "Kỹ sư phần mềm (.NET) · Lập trình viên Full-stack",
  experienceTitle: "Kinh nghiệm làm việc",
  featured: "Dự án cá nhân",
  flightAgent1: "Nhận diện phi công, ngày bay, số chuyến bay và thông tin hàng hóa, vật chở từ phiếu giấy.",
  flightAgent2: "Sử dụng Agent truy vấn cơ sở dữ liệu và đối chiếu với tài liệu đã được OCR trước đó.",
  flightAgent3: "Trả kết quả kiểm tra ký / không ký dựa trên dữ liệu đối chiếu và điều kiện nghiệp vụ.",
  flightAgentContext: "Vũ Thảo · Xử lý chứng từ / AI Agent",
  flightAgentDesc: "Quy trình OCR và Agent hỗ trợ kiểm tra phiếu chuyến bay, đối chiếu thông tin trích xuất với dữ liệu đã xử lý trước đó để trả kết quả ký / không ký.",
  flightAgentTitle: "Agent kiểm tra phiếu chuyến bay",
  flightAgentType: "DOCUMENT AI · KIỂM TRA CHỨNG TỪ",
  footerName: "Phạm Minh Hiếu",
  footerTitle: "Tôi đang tìm cơ hội về .NET, full-stack và tích hợp AI.",
  government: "CƠ QUAN NHÀ NƯỚC · ỨNG DỤNG WEB",
  house1: "Phân tích yêu cầu, thiết kế kiến trúc và cơ sở dữ liệu SQL Server cho người dùng, giao dịch và lịch sử trao đổi.",
  house2: "Phát triển nghiệp vụ backend và API bằng .NET Core MVC.",
  house3: "Tích hợp SignalR cho chức năng chat và Google Maps; nghiên cứu mô hình học máy phân tích giá bất động sản.",
  houseContext: "Đại học Bách Khoa TP.HCM · Lập trình viên Fullstack",
  houseDesc: "Ứng dụng web .NET hỗ trợ trao đổi nhà, quản lý dữ liệu người dùng và giao dịch, tích hợp trò chuyện thời gian thực và thông tin vị trí bất động sản.",
  houseTitle: "Hệ thống hỗ trợ trao đổi nhà",
  ieltsCertificate: "Xem chứng chỉ (PDF)",
  ieltsLabel: "Tiếng Anh:",
  ieltsScore: "IELTS Academic 5.5 · 12/2026",
  jpLabel: "Tiếng Nhật:",
  jp: "Đang học ở trình độ JLPT N4.",
  knowledgeMigration1: "Migration dữ liệu có cấu trúc từ hệ thống cũ; xử lý tài liệu người dùng tải lên bằng OCR để phục vụ truy xuất ở hệ thống mới.",
  knowledgeMigration2: "Tạo kết nối tới SQL, PostgreSQL và Elasticsearch với cơ chế phân quyền truy cập dữ liệu.",
  knowledgeMigration3: "Kết nối nguồn dữ liệu và quy trình hỏi đáp qua Langflow; mở khả năng Agent qua MCP cho LibreChat và nhúng Agent vào ứng dụng nội bộ.",
  knowledgeMigrationContext: "Vũ Thảo · Tích hợp dữ liệu / AI Agent",
  knowledgeMigrationDesc: "Dự án chuyển đổi và hỏi đáp doanh nghiệp, kết hợp dữ liệu từ hệ thống cũ, cơ sở dữ liệu và tài liệu người dùng tải lên; dùng OCR để chuẩn bị dữ liệu và áp dụng phân quyền cho kết nối truy xuất.",
  knowledgeMigrationTitle: "Chuyển đổi dữ liệu & Agent hỏi đáp doanh nghiệp",
  knowledgeMigrationType: "MIGRATION · HỎI ĐÁP DOANH NGHIỆP · MCP",
  lavictoireContext: "Lập trình viên Mobile · Tri Viet JSC",
  lavictoire1: "Đọc thiết kế UI/UX và dựng giao diện ứng dụng di động bằng Flutter.",
  lavictoire2: "Kiểm thử và tích hợp REST API từ backend vào ứng dụng.",
  lavictoire3: "Chuẩn bị bản dựng cho TestFlight và tải bản dựng Android lên Google Play Console.",
  lavictoireTitle: "La Victoire E-Gaming Club",
  location: "TP. Hồ Chí Minh, Việt Nam",
  major: "Khoa học Máy tính",
  majorLabel: "Chuyên ngành:",
  menuLabel: "Danh mục",
  mobile: "ỨNG DỤNG DI ĐỘNG",
  navEducation: "Học vấn",
  navExperience: "Kinh nghiệm",
  navLabel: "Điều hướng chính",
  navPersonal: "Dự án",
  navSkills: "Kỹ năng",
  navSummary: "Giới thiệu",
  press1: "Phân tích yêu cầu và thiết kế quy trình ứng dụng theo mô hình MVC / client-server.",
  press2: "Khắc phục truy vấn N+1, tối ưu chỉ mục, view và stored procedure trong SQL Server.",
  press3: "Xây dựng nghiệp vụ và API bằng C#, Entity Framework và LINQ; triển khai SSO và phân quyền theo vai trò.",
  press4: "Tích hợp REST API, phát triển giao diện, triển khai IIS và bảo trì hệ thống.",
  pressContext: "Trung tâm Báo chí · Lập trình viên Fullstack · Tri Viet JSC",
  pressDesc: "Hệ thống web quản lý hỏi đáp báo chí, với chức năng phân quyền người dùng nghiệp vụ và tích hợp dữ liệu với các hệ thống bên ngoài.",
  pressTitle: "Hệ thống quản lý hỏi đáp báo chí",
  print: "Tải CV (PDF)",
  projectsTitle: "Dự án tại công ty và trường đại học",
  shtp1: "Phát triển và cải tiến module trên nền tảng ASP.NET Framework / DotNetNuke.",
  shtp2: "Xây dựng quy trình quản lý nội dung theo vai trò cho người dùng các phòng ban.",
  shtp3: "Bảo trì, nâng cấp ứng dụng và hỗ trợ người dùng nghiệp vụ.",
  shtpContext: "SHTP · Lập trình viên Fullstack · Tri Viet JSC",
  shtpDesc: "Website quản lý nội dung phục vụ nhiều phòng ban, với quy trình phân quyền và các cải tiến hệ thống trong quá trình vận hành.",
  shtpTitle: "Khu Công nghệ cao TP.HCM — Quản lý nội dung",
  skillsTitle: "Kỹ năng chuyên môn",
  skip: "Bỏ qua đến nội dung",
  summary: "Software Engineer với gần 3 năm kinh nghiệm phát triển ứng dụng doanh nghiệp bằng C#, ASP.NET Core, SQL Server và REST API. Tập trung vào Clean Architecture, tối ưu hiệu năng SQL/API, giao diện React/TypeScript và đang phát triển các dự án mã nguồn mở về .NET 10, tìm kiếm tài liệu ứng dụng AI.",
  tagBusinessRules: "Quy tắc nghiệp vụ",
  tagDatabaseQueries: "Truy vấn CSDL",
  tagDocumentAI: "AI tài liệu",
  tagDynamicConfiguration: "Cấu hình động",
  tagMonitoringUI: "Giao diện giám sát",
  tagWorkflowOrchestration: "Điều phối quy trình",
  technologiesLabel: "Công nghệ sử dụng",
  university: "Đại học Bách Khoa TP. Hồ Chí Minh",
  universityVI: "HCMC University of Technology",
  vtExp1: "Dùng GPT-5 trích xuất dữ liệu chuyến bay và hàng hóa, sau đó đối soát qua API nội bộ trước khi chuyên viên phê duyệt.",
  vtExp2: "Đồng bộ hơn 250 tệp và hơn 25.000 bản ghi vào PostgreSQL và Elasticsearch. Bổ sung cơ chế thử lại và lưu tiến độ để tác vụ có thể tiếp tục sau lỗi.",
  vtExp3: "Lọc kết quả theo người dùng và vai trò. Qua MCP, tác nhân LibreChat chỉ được gọi quy trình Langflow đã cấp quyền.",
  vtExperienceType: "03/2026 – 06/2026",
  vtFlowNote: "Sơ đồ minh họa quy trình, không thể hiện chi tiết hệ thống nội bộ.",
  vtIntro: "Xây dựng các microservice .NET Core theo Clean Architecture và giao diện React/TypeScript để cấu hình từng bước và theo dõi mỗi lần chạy quy trình.",
  vtRole: "Kỹ sư phần mềm · Hệ thống doanh nghiệp & AI (.NET Core, React, TypeScript)",
  webDeliveryLabel: "Frontend",
  architectureLabel: "Kiến trúc",
  devOpsLabel: "DevOps",
  testingLabel: "Kiểm thử",
  workflow: "QUẢN LÝ NỘI DUNG · QUY TRÌNH NGHIỆP VỤ",
};

const textNodes = [...document.querySelectorAll('[data-i18n]')];
const ariaNodes = [...document.querySelectorAll('[data-i18n-aria]')];
const englishAria = new Map(ariaNodes.map((node) => [node, node.getAttribute('aria-label')]));
const english = Object.fromEntries(textNodes.map((node) => [node.dataset.i18n, node.textContent]));

function setLanguage(language) {
  const lang = language === 'vi' ? 'vi' : 'en';
  const dictionary = lang === 'vi' ? vi : english;
  textNodes.forEach((node) => {
    node.textContent = dictionary[node.dataset.i18n] || english[node.dataset.i18n];
  });
  document.documentElement.lang = lang;
  document.title = 'Phạm Minh Hiếu | Software Engineer | C# / .NET Core';

  const cvFile = lang === 'vi' ? 'Pham-Minh-Hieu-CV-VI.pdf' : 'Pham-Minh-Hieu-CV-EN.pdf';
  const cvPath = `/cv/${cvFile}`;
  ['download-cv', 'print-cv'].forEach((id) => {
    const link = document.getElementById(id);
    if (!link) return;
    link.setAttribute('href', cvPath);
    link.setAttribute('download', cvFile);
  });

  ariaNodes.forEach((node) => {
    const key = node.dataset.i18nAria;
    node.setAttribute('aria-label', lang === 'vi' ? (vi[key] || englishAria.get(node)) : englishAria.get(node));
  });
  const portrait = document.querySelector('.portrait');
  if (portrait) {
    portrait.setAttribute('alt', lang === 'vi' ? 'Ảnh chân dung Phạm Minh Hiếu' : 'Phạm Minh Hiếu');
  }
  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
  });
  try {
    localStorage.setItem('portfolio-language', lang);
  } catch (_) {
    /* Remain usable when browser storage is disabled. */
  }
}

let initialLanguage = new URLSearchParams(location.search).get('lang');
if (!['en', 'vi'].includes(initialLanguage)) {
  try {
    initialLanguage = localStorage.getItem('portfolio-language');
  } catch (_) {
    initialLanguage = null;
  }
}
setLanguage(initialLanguage || 'en');

document.querySelectorAll('[data-lang]').forEach((button) => {
  button.addEventListener('click', () => {
    const language = button.dataset.lang;
    setLanguage(language);
    const url = new URL(location.href);
    url.searchParams.set('lang', language);
    history.replaceState(history.state, '', url.pathname + url.search + url.hash);
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

const nav = document.querySelector('#main-nav');
const menu = document.querySelector('.menu-toggle');
const links = [...nav.querySelectorAll('a')];
const sections = links.map((a) => document.getElementById(a.hash.slice(1)));
const setMenu = (open) => menu.setAttribute('aria-expanded', String(open));

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('focusin', (e) => {
  if (!nav.contains(e.target) && !menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width:540px)').addEventListener('change', () => setMenu(false));

let current = -1;
function highlight() {
  const line = document.querySelector('.topbar').offsetHeight + 72;
  let idx = 0;
  sections.forEach((sec, i) => {
    if (sec && sec.getBoundingClientRect().top <= line) idx = i;
  });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) idx = links.length - 1;
  if (current === idx) return;
  current = idx;
  links.forEach((a, i) => {
    a.classList.toggle('active', i === idx);
    if (i === idx) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', highlight, { passive: true });
window.addEventListener('resize', highlight);
new ResizeObserver(highlight).observe(document.body);
highlight();

function revealProject() {
  if (location.hash !== '#businessforge' && location.hash !== '#docmind-rag') return;
  const project = document.getElementById(location.hash.slice(1));
  if (!project) return;
  const details = project.querySelector('details');
  if (details) details.open = true;
  project.scrollIntoView({ behavior: 'instant', block: 'start' });
}

window.addEventListener('hashchange', revealProject);
revealProject();

let opened = [];
window.addEventListener('beforeprint', () => {
  opened = [...document.querySelectorAll('details:not([open])')];
  opened.forEach((d) => {
    d.open = true;
  });
});
window.addEventListener('afterprint', () => {
  opened.forEach((d) => {
    d.open = false;
  });
  opened = [];
});
