// --- DATA CONFIGURATION (Customize your skills & projects here) ---
const roles = [
    "resilient cloud infrastructure.",
    "zero-trust network architectures.",
    "automated CI/CD & IaC pipelines.",
    "hardened Linux environments."
];

const skillsData = [
    { name: "AWS & Azure Cloud", category: "cloud", tools: "EC2, VPC, IAM, S3, EKS, Azure AD", level: 92 },
    { name: "Infrastructure as Code", category: "cloud", tools: "Terraform, Ansible, CloudFormation", level: 90 },
    { name: "Containers & Orchestration", category: "cloud", tools: "Docker, Kubernetes (K3s/EKS), Helm", level: 85 },
    { name: "Network Engineering", category: "network", tools: "BGP, OSPF, VLANs, pfSense, Cisco IOS", level: 88 },
    { name: "Security & Zero-Trust", category: "network", tools: "WireGuard, Wazuh SIEM, CrowdStrike, TLS", level: 86 },
    { name: "Linux Administration", category: "sysadmin", tools: "RHEL, Ubuntu Server, systemd, SELinux", level: 95 },
    { name: "Scripting & Automation", category: "sysadmin", tools: "Python, Bash, PowerShell, Git", level: 89 },
    { name: "Windows & Identity", category: "sysadmin", tools: "Active Directory, GPO, Entra ID, DNS/DHCP", level: 87 }
];

const projectsData = [
    {
        id: 1,
        title: "High-Availability Proxmox & K3s Homelab",
        summary: "3-node hyperconverged virtualization cluster hosting containerized services behind a reverse proxy and WireGuard mesh.",
        tags: ["Proxmox", "Kubernetes", "Traefik", "WireGuard"],
        diagram: `[Internet] ---> [pfSense Firewall / WireGuard VPN]
                     |
           [Traefik Reverse Proxy + TLS]
                     |
     +---------------+---------------+
     |               |               |
[Node 01: K3s]  [Node 02: K3s]  [Node 03: NAS/NFS]
 (Monitoring)    (App Workloads)  (Automated Backups)`,
        outcomes: [
            "Achieved automated SSL certificate renewal and zero-downtime rolling updates.",
            "Configured Prometheus & Grafana alerting for CPU, memory, and SMART disk health.",
            "Eliminated public exposed management ports using WireGuard split-tunnel VPN."
        ]
    },
    {
        id: 2,
        title: "Automated AWS Multi-Tier VPC Deployment",
        summary: "Production-ready AWS environment provisioned entirely via Terraform with isolated public/private subnets and NAT gateways.",
        tags: ["Terraform", "AWS VPC", "GitHub Actions", "IAM"],
        diagram: `[GitHub Actions CI/CD] --(Terraform Apply)--> [AWS Cloud]
                                                 |
                                        [VPC 10.0.0.0/16]
                                          /           \\
                            [Public Subnets]         [Private Subnets]
                            (ALB + NAT GW)           (EC2 Auto-Scaling + RDS)`,
        outcomes: [
            "Reduced environment spin-up time from 4 hours of manual clicking to 6 minutes.",
            "Enforced least-privilege IAM roles and encrypted S3 state locking.",
            "Passed automated Checkov security compliance scans on every pull request."
        ]
    },
    {
        id: 3,
        title: "Centralized SIEM & Threat Detection Stack",
        summary: "Deployed Wazuh SIEM across 25+ Linux and Windows endpoints for real-time log ingestion, FIM, and brute-force mitigation.",
        tags: ["Wazuh SIEM", "Sysmon", "Linux", "Active Response"],
        diagram: `[Linux Servers] --(Auditd Logs)--+
                                 |--> [Wazuh Manager & Indexer] --> [Alert Dashboard]
[Windows Hosts] --(Sysmon)-------+              |
                                      (Automated Firewall Block)`,
        outcomes: [
            "Configured active response rules to automatically block SSH/RDP brute-force IPs.",
            "Implemented File Integrity Monitoring (FIM) on critical /etc and registry paths.",
            "Reduced mean-time-to-detect (MTTD) suspicious privilege escalations to under 30 seconds."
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
                Inspect Architecture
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
