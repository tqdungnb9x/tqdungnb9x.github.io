/* =====================================================================
   DỮ LIỆU PORTFOLIO — chỉ cần sửa file này, KHÔNG cần đụng index.html
   ---------------------------------------------------------------------
   Quy tắc nhỏ:
   - Chuỗi đặt trong dấu "..." ; các phần tử cách nhau bằng dấu phẩy.
   - Viết **chữ đậm** trong highlights để tô màu hồng.
   - views: ["mobile"] = chỉ hiện ở bản Mobile Engineer,
            ["lead"]   = chỉ hiện ở bản Tech Lead,
            ["mobile","lead"] = hiện ở cả hai.
   - Xóa một mục: xóa nguyên khối { ... }, kể cả dấu phẩy phía sau.
   - Thêm một mục: copy một khối { ... } có sẵn rồi sửa nội dung.
   - Sau khi sửa, mở index.html bằng trình duyệt để xem thử.
   ===================================================================== */

window.PORTFOLIO = {

  /* ---------- 1. Thông tin cá nhân ---------- */
  profile: {
    name: "Tran Quoc Dung",
    nickname: "Dom",
    location: "Hanoi, Vietnam",
    avatar: "assets/avatar.jpg",          // thay ảnh: chép ảnh mới vào thư mục assets/ rồi đổi tên ở đây
    email: "tqdungnb98@gmail.com",
    links: [                               // các nút ở đầu trang và cuối trang
      { label: "LinkedIn", url: "https://www.linkedin.com/in/dungtranquoc/" },
      { label: "GitHub",   url: "https://github.com/tqdungnb9x" }
    ],
    languages: "English: Aptis B2",
    closing: "Let's build something people use every day."
  },

  /* ---------- 2. Hai phiên bản giới thiệu ---------- */
  views: {
    mobile: {
      tab: "Mobile Engineer",
      headline: "**Senior Mobile Developer** building banking, logistics and commerce apps",
      pitch: "Six years shipping Flutter, React Native and SwiftUI apps to the App Store and Google Play: mobile banking, logistics, e-commerce and IoT. I care about clean architecture, fast apps and release pipelines that just work.",
      facts: [ ["6+", "years in mobile"], ["12", "apps shipped"], ["4.7★", "rating after revamp"], ["−20%", "load time on Vipo"] ],
      projectsTitle: "Selected projects",
      projectsSub: "Mobile apps I built or led, newest first. Tap an icon on the phone to jump to its card."
    },
    lead: {
      tab: "Tech Lead & Delivery",
      headline: "**Mobile Tech Lead** who ships apps and runs delivery",
      pitch: "A mobile engineer who leads teams and delivery: I have run four mobile teams, hired and trained developers, and now drive data and governance projects at Eximbank with Scrum, Power BI and clear requirements.",
      facts: [ ["4", "mobile teams led"], ["20", "dashboards in plan"], ["2-week", "Scrum sprints"], ["PM", "Google certified"] ],
      projectsTitle: "Leadership & delivery",
      projectsSub: "Projects where I led a team, owned requirements or ran delivery."
    }
  },

  /* ---------- 3. Thanh dưới cùng của điện thoại ---------- */
  dock: [
    { text: "Flutter", bg: "#02569B", color: "#fff" },
    { text: "RN",      bg: "#20232a", color: "#61dafb" },
    { text: "Swift",   bg: "#F05138", color: "#fff" },
    { text: "BI",      bg: "#F2C811", color: "#1a0f1f" }
  ],

  /* ---------- 4. Dự án ----------
     id: mã ngắn không dấu, không trùng
     icon: 1–3 ký tự trên icon app;  logo: (tuỳ chọn) đường dẫn ảnh logo, vd "assets/vipo.png"
     color: màu icon;  team: số người (để null nếu không muốn hiện)
     onPhone: false = không hiện icon trên điện thoại
     stores: danh sách link tải app. Chỉ cần dán link App Store / Google Play:
       - Có link App Store  → icon thật của app được TỰ ĐỘNG lấy về khi mở trang.
       - Chỉ có Google Play → Google không cho lấy icon tự động; muốn có icon thật
         thì lưu ảnh icon vào assets/ rồi thêm  logo: "assets/ten-app.png"
       - label (không bắt buộc): chữ trên nút, mặc định "App Store" / "Google Play"
       - autoIcon: false  → tắt tự lấy icon cho app đó                        */
  projects: [
    { id: "eib", icon: "EIB", color: "#0a4da2", name: "Eximbank Mobile Banking", client: "Eximbank", when: "Jun 2025 – now",
      domain: "Banking · Fintech · eTax", team: 25, role: "Senior Mobile Developer", views: ["mobile", "lead"],
      highlights: [
        "Builds and enhances the Personal and Business customer banking apps, owning the **e-Tax** feature set",
        "Ships releases to the App Store and Google Play through Fastlane and GitLab Auto DevOps",
        "Runs technical presentations and knowledge-sharing sessions for the mobile team"
      ],
      stores: [
        { label: "EDigi · App Store",   url: "https://apps.apple.com/vn/app/eximbank-edigi/id1571427361" },
        { label: "EDigi · Google Play", url: "https://play.google.com/store/apps/details?id=com.vnpay.EximBankOmni" },
        { label: "EBiz · App Store",    url: "https://apps.apple.com/vn/app/eximbank-ebiz/id1658926285" },
        { label: "EBiz · Google Play",  url: "https://play.google.com/store/apps/details?id=vn.com.eximbank.business" }
      ],
      tags: ["React Native", "Redux Saga", "Firebase", "OAuth 2.0", "Deep links", "Fastlane", "GitLab CI"] },

    { id: "cih", icon: "CIH", color: "#c58a00", name: "EIB Central Intelligence Hub", client: "Eximbank", when: "2026 – now",
      domain: "Banking · Data & BI", team: 4, role: "Developer · Scrum lead", views: ["lead"], isNew: true, onPhone: false,
      highlights: [
        "Runs a bank-wide dashboard program of **4 modules, 20 dashboards, 4 phases**",
        "Set up Agile Scrum with 2-week sprints across a BA, a DBA and a data analyst",
        "Chose the target design: Power BI on top of a separate data warehouse and ETL layer"
      ],
      tags: ["Power BI", "DWH / ETL", "Scrum", "Sprint reporting"] },

    { id: "itd", icon: "IT", color: "#7a5c00", name: "IT Management Dashboard", client: "Eximbank", when: "2026 – now",
      domain: "Banking · IT governance", team: null, role: "Developer · BA", views: ["lead"], isNew: true, onPhone: false,
      highlights: [
        "Builds a Power BI dashboard for the IT division's leadership",
        "Designed the Excel collection template that assigns each metric to an owning IT unit",
        "Turns unit-level submissions into one management view of IT performance"
      ],
      tags: ["Power BI", "Excel data model", "KPI design", "Stakeholder management"] },

    { id: "bv", icon: "BV", color: "#2f6f5e", name: "Board Portal Implementation", client: "Eximbank", when: "2026 – now",
      domain: "Banking · Corporate governance", team: null, role: "Business Analyst · Implementation", views: ["lead"], isNew: true, onPhone: false,
      highlights: [
        "Rolls out a board-governance platform for the Board of Directors and its committees, replacing paper-like flows in the legacy e-office system",
        "Ran UAT and wrote the evaluation reports and test-case workbooks",
        "Wrote the User Requirements Document, aligning flows to the vendor's standard process, and prepared the procurement submissions"
      ],
      tags: ["UAT", "URD", "Process design", "Procurement"] },

    { id: "vipo", icon: "Vi", color: "#e3262e", name: "Vipo", client: "Viettel Post", when: "Sep 2024 – Jun 2025",
      domain: "E-commerce · Transactions", team: 8, role: "Mobile Team Leader", views: ["mobile", "lead"],
      highlights: [
        "Extracted a module of a larger app into a **standalone app**: decoupled dependencies, refactored the architecture and set up independent release pipelines",
        "Led code reviews and cut app load time by **20%**",
        "Designed the architecture, wrote the docs, interviewed and trained new members",
        "Ran in parallel with the Viettel Post app"
      ],
      stores: [
        { url: "https://apps.apple.com/vn/app/vipo/id6755899349" }
      ],
      tags: ["Flutter", "BLoC", "get_it", "Firebase", "Fastlane", "GitHub Actions"] },

    { id: "vtp", icon: "VTP", color: "#ee0033", name: "Viettel Post", client: "Viettel Post", when: "Sep 2024 – Jun 2025",
      domain: "Logistics · Transactions", team: 12, role: "Senior Mobile Developer", views: ["mobile", "lead"],
      highlights: [
        "Revamped the app with the UX/UI team: store rating rose from **2.4 to 4.7** on Google Play and **4.6** on the App Store",
        "Estimated effort and feasibility for new features, proposed technical solutions",
        "Interviewed and trained new members, ran knowledge-sharing sessions"
      ],
      stores: [
        { url: "https://apps.apple.com/vn/app/viettel-post/id1398283517" },
        { url: "https://play.google.com/store/apps/details?id=com.viettel.ViettelPost" }
      ],
      tags: ["React Native", "Redux Saga", "Firebase", "OAuth 2.0", "Fastlane", "GitLab CI"] },

    { id: "borra", icon: "Bo", color: "#6b3fa0", name: "Borra", client: "UPTEMPO · Korean client", when: "Apr 2024 – Sep 2024",
      domain: "Lifestyle · Tarot & fortune telling", team: 4, role: "Mobile Team Leader", views: ["mobile", "lead"],
      highlights: [
        "Led the Flutter app of a Korean fortune-telling and tarot service that also runs on web and partner platforms",
        "Designed the architecture, sized resources and checked feasibility",
        "Shipped to both stores with Fastlane and GitHub Actions"
      ],
      stores: [
        { url: "https://apps.apple.com/kr/app/id1052093404" }
      ],
      tags: ["Flutter", "BLoC", "get_it", "Firebase", "Fastlane", "GitHub Actions"] },

    { id: "baech", icon: "배", color: "#1f8a5b", name: "Baechaking", client: "UPTEMPO · HKLogistics", when: "Nov 2023 – Sep 2024",
      domain: "Logistics · Delivery", team: 7, role: "Mobile Team Leader", views: ["mobile", "lead"],
      highlights: [
        "Led the React Native team of a Korean goods-delivery platform",
        "Designed the architecture and estimated effort for new features",
        "Set up automated store builds and releases"
      ],
      stores: [
        { url: "https://apps.apple.com/kr/app/id6467384829" }
      ],
      tags: ["React Native", "Redux Saga", "Firebase", "Google Maps", "Fastlane"] },

    { id: "pople", icon: "PW", color: "#00a3a3", name: "POPLE WORLD", client: "UPTEMPO · VERYWORDS", when: "Aug 2023 – Nov 2023",
      domain: "Mobility · EV charging", team: 5, role: "Flutter Developer", views: ["mobile"],
      highlights: [
        "Built an app for EV drivers to manage their vehicles and find charging stations on Google Maps",
        "Delivered on Android and iOS and published to both stores"
      ],
      stores: [
        { url: "https://apps.apple.com/kr/app/pople-world/id6462990512" }
      ],
      tags: ["Flutter", "GetX", "BLoC", "Google Maps SDK", "Firebase", "Fastlane"] },

    { id: "chg", icon: "CS", color: "#2b7de9", name: "Charging Station", client: "Humax Vina · Byclip", when: "Jun 2022 – Aug 2023",
      domain: "Mobility · EV charging", team: 5, role: "Mobile Team Leader", views: ["mobile", "lead"],
      highlights: [
        "Led the team behind an app to register and manage EV charging stations and find them on a map",
        "Planned the work, split tasks and tracked delivery and documents",
        "Shipped through Fastlane and GitLab Auto DevOps"
      ],
      tags: ["Flutter", "Redux", "Firebase", "Google Maps SDK", "Fastlane", "GitLab CI"] },

    { id: "ht", icon: "HT", color: "#f05138", name: "Handy Talkie", client: "Humax Vina · Byclip", when: "Jun 2022 – Aug 2023",
      domain: "IoT · Two-way radio", team: 4, role: "iOS Developer", views: ["mobile"],
      highlights: [
        "Native iOS app that pairs with handy-talkie hardware over **Bluetooth and BLE** to control the device and show channel status",
        "Real-time updates with SignalR and push notifications"
      ],
      tags: ["Swift", "SwiftUI", "MVVM", "CoreBluetooth", "SignalR", "Firebase Messaging"] },

    { id: "jax", icon: "J", color: "#e8501e", name: "Jaxtina English", client: "Jaxtina", when: "Jun 2022 – Jun 2023",
      domain: "EdTech · English learning", team: 5, role: "Mobile Developer", views: ["mobile"],
      highlights: [
        "Built learning and test features for reading, listening, speaking and writing, including games and contests",
        "Fixed legacy bugs and published to both stores"
      ],
      stores: [
        { url: "https://apps.apple.com/vn/app/jaxtina-english-h%E1%BB%8Dc-ti%E1%BA%BFng-anh/id1579005327" },
        { url: "https://play.google.com/store/apps/details?id=com.jax.english" }
      ],
      tags: ["React Native", "TypeScript", "Redux", "Firebase", "Deep links"] },

    { id: "hb", icon: "HB", color: "#d6336c", name: "Health Band", client: "Humax Vina · Byclip", when: "Sep 2021 – Jun 2022",
      domain: "HealthTech · Wearables", team: 3, role: "Mobile Developer", views: ["mobile"],
      highlights: [
        "Companion app that connects to a health band to show health indicators, activity and location",
        "Built the charts in SVG and the location views on Google Maps",
        "Improved app performance and stability"
      ],
      tags: ["React Native", "Redux", "BLE", "Google Maps", "SVG charts"] },

    { id: "piac", icon: "PL", color: "#0058a8", name: "BanHangXangDau", client: "PIACOM (Petrolimex)", when: "Jun 2020 – Jul 2021",
      domain: "Energy · Fuel retail", team: 5, role: "Mobile Developer", views: ["mobile"],
      highlights: [
        "Sales app for Petrolimex's fuel-retail business: Google Maps directions, QR scanning and gas-station management",
        "Designed the UI/UX, built and tested the app"
      ],
      tags: ["React Native", "Firebase", "Google Maps SDK", "QR scanning"] },

    { id: "vm", icon: "AT", color: "#5f6b7a", name: "AssistiveTouch for Android", client: "VietMobi", when: "Jan 2020 – Jun 2020",
      domain: "Utilities", team: 2, role: "Mobile Developer", views: ["mobile"],
      highlights: [
        "Utility apps that bring iOS features such as AssistiveTouch and Weather to Android",
        "Worked on system-level interactions, performance and UI consistency"
      ],
      tags: ["React Native", "Java", "Android services", "Firebase"] }
  ],

  /* ---------- 5. Kinh nghiệm làm việc ----------
     from / to: năm dạng số thập phân để vẽ thanh thời gian (2025.5 = khoảng tháng 6/2025); "now" = hiện tại */
  career: [
    { when: "Jun 2025 – now",      company: "Eximbank",               title: "Software Engineer",                   text: "Mobile banking apps (e-Tax), plus Power BI dashboards and board-portal rollout for the bank.", from: 2025.42, to: "now" },
    { when: "Sep 2024 – Jun 2025", company: "Viettel Post",           title: "Software Engineer · Mobile Team Lead", text: "Led the VipoMall mobile team while working as senior developer on the Viettel Post app in parallel.", from: 2024.67, to: 2025.42 },
    { when: "Aug 2023 – Aug 2024", company: "Uptempo Vietnam",        title: "Mobile Developer · Team Lead",         text: "Led mobile teams for Korean clients: Borra, Baechaking, POPLE WORLD. Innovation award 2023.", from: 2023.58, to: 2024.67 },
    { when: "Sep 2021 – Aug 2023", company: "Humax Vina",             title: "Mobile Developer · Team Lead",         text: "IoT and mobility apps in Flutter, React Native and SwiftUI. Employee of the Year 2022.", from: 2021.67, to: 2023.58 },
    { when: "Jun 2020 – Jul 2021", company: "PIACOM (Petrolimex IT)", title: "Mobile Developer",                     text: "Designed and built the fuel-retail sales app.", from: 2020.42, to: 2021.55 },
    { when: "Jan 2020 – Jun 2020", company: "VietMobi",               title: "Mobile Developer",                     text: "Android utility apps.", from: 2020, to: 2020.42 }
  ],

  /* ---------- 6. Kỹ năng (theo từng phiên bản) ----------
     mỗi dòng: [tên kỹ năng, ghi chú nhỏ bên phải] */
  skills: {
    mobile: [
      { group: "Languages",          items: [["Dart", "Flutter"], ["TypeScript / JavaScript", "React Native"], ["Swift", "SwiftUI, UIKit"], ["Java", "Android"]] },
      { group: "Architecture",       items: [["Clean Architecture", "SOLID"], ["MVVM · MVP · MVC", "patterns"], ["BLoC · GetX · get_it", "Flutter"], ["Redux · Redux Saga", "React Native / Flutter"]] },
      { group: "Platform & release", items: [["Firebase", "Auth, FCM, links"], ["Google Maps SDK", "maps"], ["Bluetooth / BLE", "IoT"], ["Fastlane", "store releases"], ["GitHub Actions · GitLab CI", "CI/CD"]] }
    ],
    lead: [
      { group: "Delivery",        items: [["Agile Scrum", "2-week sprints"], ["Google Project Management", "certified"], ["Jira · Git", "tracking"], ["Estimation & sizing", "features"]] },
      { group: "Analysis & data", items: [["Requirements · URD", "BA"], ["UAT & test cases", "QA"], ["Power BI", "dashboards"], ["DWH / ETL", "data design"]] },
      { group: "Leadership",      items: [["Team lead", "4 teams"], ["Hiring & onboarding", "interviews"], ["Code review", "quality"], ["Knowledge sharing", "talks"]] }
    ]
  },

  /* ---------- 7. Học vấn, chứng chỉ, giải thưởng ----------
     mỗi dòng: [tên, ghi chú, link (không bắt buộc)] */
  credentials: [
    { group: "Education", items: [
      ["MSc Information Technology", "HUST · in progress"],
      ["BSc Computer Engineering", "HUST · 2016–2021"],
      ["Specialized Math class", "Luong Van Tuy · 2013–2016"] ] },
    { group: "Certifications", items: [
      ["Google Project Management", "2025", "https://coursera.org/share/71fddb534ad761ce716583b2c532200e"],
      ["Aptis ESOL", "B2 · 2025"],
      ["TOEIC 670", "2020"],
      ["Teaching Assistant, HUST", "2020"] ] },
    { group: "Awards", items: [
      ["Innovation Award, Uptempo", "2023"],
      ["Employee of the Year, Humax Vina", "2022"],
      ["Gold medal, ViOlympic Math", "national"],
      ["University entrance, Block A", "27 / 30"] ] }
  ]
};
