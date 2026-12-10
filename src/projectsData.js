const gh = (n) => `https://github.com/Sahal111/${n}`;
// Isi `demo` (URL) kalau sudah ada live demo.
const all = [
  {
    group: "Software",
    featured: true,
    name: "VoxGuard",
    type: "Backend / Microservices (in development)",
    repo: gh("VoxGuard"),
    flow: ["Web app", "API gateway", "6 services", "Audit hash chain"],
    stack: [
      "Python",
      "FastAPI",
      "React",
      "PostgreSQL",
      "Redis",
      "RabbitMQ",
      "Docker",
    ],
    summary:
      "A digital election platform designed around verifiable, auditable results.",
    purpose: "To run digital elections whose results can be checked.",
    features: [
      "Cryptographic audit trail with a hash chain",
      "Identity and vote separation",
      "Three-way result reconciliation",
      "Anti-double-vote ballot service",
      "Anomaly detection and alerts",
    ],
  },
  {
    group: "Software",
    featured: true,
    name: "NutriKos",
    type: "Web / AI",
    repo: gh("NutriKos"),
    flow: [
      "Budget & tools",
      "LLM picks recipes",
      "Server validates",
      "Daily menu",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Supabase", "LLM API"],
    summary:
      "Affordable, nutritious menu recommendations for students living away from home.",
    purpose:
      "Built as an entry for the SEVENT X National Competition (Software Development / Website), themed around SDG 2: Zero Hunger.",
    problem:
      "Students need meals that fit a daily budget, their cooking tools and dietary restrictions.",
    solution:
      "A language model picks from a recipe database; the server validates the result and falls back to rule-based recommendations. Recipe prices and nutrition values are sample estimates.",
    features: [
      "Daily and weekly menus",
      "Ideas from leftover ingredients",
      "Shopping list with cost estimate",
      "Weekly nutrition tracker",
      "Favorites and menu history",
    ],
  },
  {
    group: "Software",
    featured: true,
    name: "SIAKAD (Scholara)",
    type: "Web / School system",
    repo: gh("Scholara_"),
    flow: ["Operator", "Teacher", "Principal", "Parent"],
    stack: ["Laravel 12", "React", "Vite", "Tailwind CSS", "MySQL"],
    summary:
      "A school academic information system for attendance and academic management.",
    purpose:
      "To help schools manage attendance, academic data, announcements and communication.",
    features: [
      "Four roles with separate dashboards and access",
      "Student attendance",
      "Academic data management",
      "Announcements",
    ],
  },
  {
    group: "Software",
    name: "Personal Portfolio",
    type: "Web",
    repo: gh("portfolio"),
    flow: ["PORTFOLIO"],
    stack: ["React", "Vite", "CSS"],
    summary: "This website: an animated, single-page personal portfolio.",
    purpose: "To present my profile, skills, projects and certificates.",
  },

  {
    group: "Software",
    featured: true,
    name: "EdLink AI Agent",
    type: "AI Agent / Chrome Extension (prototype)",
    repo: gh("edlink_ai_agent"),
    flow: ["EdLink page", "Local API", "Gemini draft", "Telegram approval"],
    stack: [
      "Python",
      "FastAPI",
      "SQLite",
      "Gemini API",
      "Telegram Bot API",
      "Chrome Extension (MV3)",
      "pytest",
    ],
    summary:
      "A personal coursework assistant: a Chrome extension reads assignments, an AI drafts an answer, and a Telegram bot asks for approval.",
    purpose:
      "To keep track of assignments and speed up drafting while the student stays in control.",
    problem:
      "Assignments are easy to miss, and reading, drafting and saving each one by hand is repetitive.",
    solution:
      "The extension saves each assignment once (no duplicates) and Gemini writes a draft. After approval in Telegram, the extension pastes the draft into the editor; the student reviews it and presses Save.",
    features: [
      "Duplicate-free assignment storage",
      "AI-generated draft answers",
      "Approve, revise or cancel from Telegram",
      "Backend and extension tests",
    ],
  },
  {
    group: "Data & AI",
    featured: true,
    name: "Credit Card Fraud Detection",
    type: "Machine Learning / Anomaly detection",
    repo: gh("credit_card_fraud_detection_isolation_forest"),
    image:
      "https://raw.githubusercontent.com/Sahal111/credit_card_fraud_detection_isolation_forest/main/output/images/pca_2d_anomaly.png",
    stack: [
      "Python",
      "scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Jupyter",
    ],
    summary:
      "Unsupervised anomaly detection on credit card transactions using Isolation Forest.",
    purpose:
      "A Machine Learning course project on spotting suspicious transactions.",
    problem:
      "Fraud is rare (about 0.17% of 284,807 transactions), so labelled examples are scarce.",
    solution:
      "Isolation Forest isolates unusual transactions without needing labels. Results are explored with anomaly score distributions and PCA plots.",
    features: [
      "Standardized features and a saved model",
      "Anomaly score distribution",
      "2D and 3D PCA visualizations",
      "Written report and presentation slides",
    ],
  },
  {
    group: "Data & AI",
    name: "Random Forest from Scratch",
    type: "Machine Learning",
    repo: gh("UTS_ML_Sahal"),
    flow: [
      "Entropy & info gain",
      "Decision trees",
      "Bootstrap + random features",
      "Majority voting",
    ],
    stack: ["Python", "NumPy", "Pandas", "Matplotlib", "Jupyter"],
    summary:
      "A Random Forest classifier written without scikit-learn, applied to the Cleveland heart disease dataset.",
    purpose:
      "A Machine Learning midterm project to understand how Random Forest works.",
    solution:
      "On the 60-sample test set the notebook reports 26 true negatives, 3 false positives, 6 false negatives and 25 true positives (about 85% accuracy).",
    features: [
      "Entropy and information gain",
      "Recursive decision trees",
      "Bootstrap sampling and random feature selection",
      "Feature importance and decision boundary plots",
    ],
  },
  {
    group: "Data & AI",
    name: "Image Filtering: Gaussian vs Median",
    type: "Image Processing",
    repo: gh("Image_Filtering"),
    image:
      "https://raw.githubusercontent.com/Sahal111/Image_Filtering/main/assets/02-perbandingan-filter.png",
    stack: ["Python", "OpenCV", "NumPy", "Pandas", "Matplotlib", "Jupyter"],
    summary:
      "Comparing Gaussian Blur and Median Filter for removing salt-and-pepper noise.",
    purpose:
      "A Digital Image Processing course project, evaluated visually and with MSE and PSNR.",
    problem:
      "Salt-and-pepper noise turns random pixels white or black and is hard to remove without losing detail.",
    solution:
      "Both filters run on the same noisy image and kernel sizes. In the notebook's run (5% noise), a 3x3 Median Filter reached 34.61 dB PSNR versus 25.13 dB for Gaussian Blur.",
    features: [
      "Kernel size experiments (3x3, 5x5, 7x7)",
      "MSE and PSNR comparison table",
    ],
  },
  {
    group: "Data & AI",
    name: "Image Analyzer",
    type: "Image Processing",
    repo: gh("Image_Analyzer"),
    flow: ["Photo", "Pixel matrix", "Grayscale", "Rebuilt image"],
    stack: ["Python", "Pillow", "NumPy", "Matplotlib", "Jupyter"],
    summary: "A notebook that shows a photo is just a grid of numbers.",
    purpose:
      "To demonstrate that a digital image is a matrix of pixel values, and that numbers can be turned back into an image.",
    features: [
      "Image info and EXIF metadata",
      "Pixel values and matrix slices",
      "Grayscale conversion",
      "Rebuilding an image from numbers",
    ],
  },

  {
    group: "Networking",
    name: "Star Topology",
    type: "Networking / Cisco Packet Tracer",
    topo: "star",
    stack: ["Cisco Packet Tracer", "Switching"],
    summary: "A star topology lab: end devices connected to a central switch.",
    purpose:
      "A hands-on networking lab built and simulated in Cisco Packet Tracer.",
  },
  {
    group: "Networking",
    name: "Bus Topology",
    type: "Networking / Cisco Packet Tracer",
    topo: "bus",
    stack: ["Cisco Packet Tracer"],
    summary: "A bus topology lab: devices sharing a single backbone line.",
    purpose:
      "A hands-on networking lab built and simulated in Cisco Packet Tracer.",
  },
  {
    group: "Networking",
    name: "Ring Topology",
    type: "Networking / Cisco Packet Tracer",
    topo: "ring",
    stack: ["Cisco Packet Tracer"],
    summary:
      "A ring topology lab: each device connects to two neighbours, forming a closed loop.",
    purpose:
      "A hands-on networking lab built and simulated in Cisco Packet Tracer.",
  },
  {
    group: "Networking",
    name: "Mesh Topology",
    type: "Networking / Cisco Packet Tracer",
    topo: "mesh",
    stack: ["Cisco Packet Tracer"],
    summary:
      "A mesh topology lab: devices linked to one another with redundant paths.",
    purpose:
      "A hands-on networking lab built and simulated in Cisco Packet Tracer.",
  },
  {
    group: "Networking",
    name: "Tree Topology",
    type: "Networking / Cisco Packet Tracer",
    topo: "tree",
    stack: ["Cisco Packet Tracer"],
    summary:
      "A tree topology lab: a hierarchy of devices branching out from a root.",
    purpose:
      "A hands-on networking lab built and simulated in Cisco Packet Tracer.",
  },
  {
    group: "Networking",
    name: "Hybrid Topology",
    type: "Networking / Cisco Packet Tracer",
    topo: "hybrid",
    stack: ["Cisco Packet Tracer"],
    summary:
      "A hybrid topology lab: star segments joined together over a backbone link.",
    purpose:
      "A hands-on networking lab built and simulated in Cisco Packet Tracer.",
  },
  {
    group: "Networking",
    name: "Point-to-Point",
    type: "Networking / Cisco Packet Tracer",
    topo: "p2p",
    stack: ["Cisco Packet Tracer"],
    summary:
      "A point-to-point lab: two devices connected by a single dedicated link.",
    purpose:
      "A hands-on networking lab built and simulated in Cisco Packet Tracer.",
  },
  {
    group: "Networking",
    name: "Peer-to-Peer Network",
    type: "Networking / Cisco Packet Tracer",
    topo: "peer",
    stack: ["Cisco Packet Tracer"],
    summary:
      "A peer-to-peer lab: devices connected directly as equals, without a central server.",
    purpose:
      "A hands-on networking lab built and simulated in Cisco Packet Tracer.",
  },
  {
    group: "Networking",
    name: "Static Routing",
    type: "Networking / Cisco Packet Tracer",
    topo: "static",
    stack: ["Cisco Packet Tracer", "Static routing"],
    summary:
      "A routing lab with manually configured static routes between routers.",
    purpose:
      "A hands-on networking lab built and simulated in Cisco Packet Tracer.",
  },
  {
    group: "Networking",
    name: "EIGRP Dynamic Routing",
    type: "Networking / Cisco Packet Tracer",
    topo: "eigrp",
    stack: ["Cisco Packet Tracer", "EIGRP"],
    summary: "A dynamic routing lab where routers exchange routes using EIGRP.",
    purpose:
      "A hands-on networking lab built and simulated in Cisco Packet Tracer.",
  },
  {
    group: "Networking",
    name: "OSPF Dynamic Routing",
    type: "Networking / Cisco Packet Tracer",
    topo: "ospf",
    stack: ["Cisco Packet Tracer", "OSPF"],
    summary: "A dynamic routing lab where routers exchange routes using OSPF.",
    purpose:
      "A hands-on networking lab built and simulated in Cisco Packet Tracer.",
  },
  {
    group: "Networking",
    name: "File Server with Active Directory",
    type: "Networking / Server",
    flow: [
      "Windows Server 2022",
      "Active Directory",
      "Shared folder (HRD)",
      "FSRM",
    ],
    stack: ["Windows Server 2022", "Active Directory", "FSRM"],
    summary:
      "A file server on a Windows Server 2022 domain controller with a department share managed through FSRM.",
    purpose:
      "A university lab project on file services in an Active Directory environment.",
  },
  {
    group: "Networking",
    name: "Windows Server on Apple Silicon",
    type: "Networking / Virtualization",
    flow: ["MacBook Air M4", "UTM", "Windows Server x64"],
    stack: ["UTM", "Windows Server (evaluation)", "x64 emulation"],
    summary:
      "A Windows Server lab running in UTM on a MacBook Air M4 using x64 emulation.",
    purpose: "To build a server lab environment on an Apple Silicon laptop.",
  },
];

// Kartu gabungan untuk tampilan ringkas.
const combined = [
  { name: "Image Processing", type: "Image Processing / Python",
    image: "https://raw.githubusercontent.com/Sahal111/Image_Filtering/main/assets/02-perbandingan-filter.png",
    links: [{ label: "Image Filtering repo", url: gh("Image_Filtering") }, { label: "Image Analyzer repo", url: gh("Image_Analyzer") }],
    stack: ["Python", "OpenCV", "Pillow", "NumPy", "Matplotlib", "Jupyter"],
    summary: "Two Digital Image Processing notebooks: noise removal with Gaussian and Median filters, and a walkthrough of how a photo is stored as pixel values.",
    purpose: "Course projects on the basics of digital images.",
    solution: "Image Filtering compares Gaussian Blur and Median Filter on salt-and-pepper noise using MSE and PSNR (in the notebook's run with 5% noise, a 3x3 Median Filter reached 34.61 dB versus 25.13 dB for Gaussian Blur). Image Analyzer shows pixel matrices, grayscale conversion and rebuilding an image from numbers.",
    features: ["Kernel size experiments (3x3, 5x5, 7x7)", "MSE and PSNR comparison", "EXIF metadata and pixel value inspection", "Grayscale conversion and image reconstruction"] },
  { name: "Networking Labs", type: "Networking / Cisco Packet Tracer",
    flow: ["Star", "Bus", "Ring", "Mesh", "Tree", "Hybrid", "Static", "EIGRP", "OSPF"],
    stack: ["Cisco Packet Tracer", "Windows Server 2022", "Active Directory", "UTM"],
    summary: "Network topology and routing labs built in Cisco Packet Tracer, plus Windows Server and Active Directory server labs.",
    purpose: "Hands-on labs from my networking coursework.",
    features: ["Topologies: star, bus, ring, mesh, tree, hybrid, point-to-point and peer-to-peer", "Routing: static, EIGRP and OSPF", "File server on Windows Server 2022 with Active Directory and FSRM", "Windows Server lab on a MacBook Air M4 using UTM"] },
];

const keep = ["SIAKAD (Scholara)", "NutriKos", "VoxGuard", "Credit Card Fraud Detection", "EdLink AI Agent", "Random Forest from Scratch"];
export const projects = [...keep.map((n) => all.find((p) => p.name === n)), ...combined];
