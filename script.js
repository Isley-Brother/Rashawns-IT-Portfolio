// --- DATA CONFIGURATION (Customize your study progress & practice labs here) ---
const roles = [
    "CompTIA A+ ce fundamentals.",
    "hardware & PC troubleshooting.",
    "Windows & Linux administration.",
    "networking & security basics."
];

const skillsData = [
    { name: "CompTIA A+ ce Prep", category: "hardware", tools: "Core 1 & Core 2 Study Roadmap", level: 1 },
    { name: "PC Hardware & Peripherals", category: "hardware", tools: "Motherboards, RAM, Storage, BIOS/UEFI", level: 5 },
    { name: "Windows OS Fundamentals", category: "os", tools: "Windows 11, Task Manager, Control Panel, CMD", level: 5 },
    { name: "Linux Command Line Basics", category: "os", tools: "Ubuntu Desktop, File Navigation, Permissions", level: 2 },
    { name: "Networking Basics", category: "network", tools: "IP Addressing, DNS, DHCP, Routers & Wi-Fi", level: 3 },
    { name: "Security Fundamentals", category: "network", tools: "Password Hygiene, MFA, Malware Prevention", level: 3 }
];

const projectsData = [
    {
        id: 1,
        title: "VirtualBox Windows & Linux Study Lab",
        summary: "Setting up virtual machines on a personal PC to safely practice operating system installations and command-line basics.",
        tags: ["VirtualBox", "Windows 11", "Ubuntu", "CompTIA A+"],
        diagram: `[Host PC] ---> [Oracle VirtualBox Hypervisor]
                     |
          +----------+----------+
          |                     |
   [Windows 11 VM]       [Ubuntu Linux VM]
 (Admin Tools & CMD)   (Terminal & File System)`,
        outcomes: [
            "Goal: Practice clean OS installations, partitioning, and system updates.",
            "Goal: Learn basic Windows Command Prompt and Linux Bash navigation.",
            "Goal: Take VM snapshots to safely test troubleshooting steps."
        ]
    },
    {
        id: 2,
        title: "PC Hardware Teardown & Diagnostics Practice",
        summary: "Hands-on identification of internal computer components, cabling standards, and POST troubleshooting steps.",
        tags: ["Hardware", "BIOS/UEFI", "Troubleshooting", "Core 1"],
        diagram: `[Power Supply (PSU)] ---> [Motherboard]
                              |
             +----------------+----------------+
             |                |                |
        [CPU & Cooler]    [RAM Slots]    [NVMe / SATA SSD]`,
        outcomes: [
            "Goal: Identify CPU sockets, RAM generations, and storage interfaces.",
            "Goal: Configure boot order and hardware settings inside BIOS/UEFI.",
            "Goal: Apply the 6-step CompTIA troubleshooting methodology."
        ]
    },
    {
        id: 3,
        title: "Home Network & Router Configuration Lab",
        summary: "Exploring local area network (LAN) settings, IPv4 addressing, DHCP reservations, and basic wireless security.",
        tags: ["Networking", "TCP/IP", "DHCP/DNS", "Wi-Fi Security"],
        diagram: `[ISP Modem] ---> [Home Router / Firewall]
                        |
         +--------------+--------------+
         |                             |
  [Wired Desktop]              [Wireless Devices]
  (Static IP Test)             (WPA2/WPA3 Security)`,
        outcomes: [
            "Goal: Practice using ping, ipconfig, tracert, and nslookup diagnostics.",
            "Goal: Understand subnet masks, default gateways, and DNS resolution.",
            "Goal: Document network topology as part of CompTIA A+ Core 1 prep."
        ]
    }
];

// --- TYPING ANIMATION ---
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.getElementById("typing-text");

function typeEffect() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
        typingEl.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingEl.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentRole.length) {
        speed = 1800; // Pause at full sentence
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

// --- RENDER SKILLS & FILTERING ---
const skillsGrid = document.getElementById("skills-grid");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderSkills(filter = "all") {
    skillsGrid.innerHTML = "";
    const filtered = filter === "all"
        ? skillsData
        : skillsData.filter(skill => skill.category === filter);

    filtered.forEach(skill => {
        const card = document.createElement("div");
        card.className = "skill-card";
        card.innerHTML = `
            <div class="skill-top">
                <span>${skill.name}</span>
                <span class="skill-cat">${skill.level}%</span>
            </div>
            <p class="skill-tools">${skill.tools}</p>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${skill.level}%"></div>
            </div>
        `;
        skillsGrid.appendChild(card);
    });
}

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderSkills(btn.dataset.filter);
    });
});

// --- RENDER PROJECTS & MODAL ---
const projectsGrid = document.getElementById("projects-grid");
const modal = document.getElementById("project-modal");
const modalClose = document.getElementById("modal-close");

function renderProjects() {
    projectsGrid.innerHTML = "";
    projectsData.forEach(project => {
        const card = document.createElement("div");
        card.className = "project-card";
        card.innerHTML = `
            <div>
                <h3>${project.title}</h3>
                <p>${project.summary}</p>
                <div class="tag-list">
                    ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}
                </div>
            </div>
            <button class="btn btn-secondary full-width inspect-btn" data-id="${project.id}">
                Inspect Lab Setup
            </button>
        `;
        projectsGrid.appendChild(card);
    });

    document.querySelectorAll(".inspect-btn").forEach(btn => {
        btn.addEventListener("click", () => openProjectModal(Number(btn.dataset.id)));
    });
}

function openProjectModal(id) {
    const project = projectsData.find(p => p.id === id);
    if (!project) return;

    document.getElementById("modal-title").textContent = project.title;
    document.getElementById("modal-desc").textContent = project.summary;
    document.getElementById("modal-diagram").textContent = project.diagram;

    const outcomesList = document.getElementById("modal-outcomes");
    outcomesList.innerHTML = project.outcomes.map(item => `<li>${item}</li>`).join("");

    modal.classList.add("open");
}

modalClose.addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
});

// --- MOBILE NAVIGATION ---
const mobileToggle = document.getElementById("mobile-toggle");
const navLinks = document.getElementById("nav-links");

mobileToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => navLinks.classList.remove("active"));
});

// --- TOAST & CONTACT INTERACTIONS ---
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3000);
}

document.getElementById("copy-email-btn").addEventListener("click", () => {
    const email = document.getElementById("email-text").textContent;
    navigator.clipboard.writeText(email);
    showToast("Email copied to clipboard!");
});

document.getElementById("contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        showToast("Please fill in all fields.");
        return;
    }

    showToast(`Thanks ${name}! Message logged.`);
    e.target.reset();
});

// --- INITIALIZE ---
document.getElementById("year").textContent = new Date().getFullYear();
typeEffect();
renderSkills();
renderProjects();
