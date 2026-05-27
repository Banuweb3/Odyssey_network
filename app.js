/**
 * PACKET ODYSSEY CORE CONTROLLER
 * Implements interactive networking nodes, calculators, and simulators.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation / Tab Router
    initNavigation();

    // 2. Interactive SVG Topology Node Inspector
    initTopologyInspector();

    // 3. DHCP DORA Handshake Simulator
    initDoraSimulator();

    // 4. CIDR & Subnet Calculator
    initSubnetCalculator();

    // 5. DNS Resolver Trace Widget
    // (Exposed globally for buttons)

    // 6. Live PAT Table Generator
    // (Exposed globally for buttons)

    // 7. Grand Packet Journey Simulator
    // (Exposed globally for buttons)

    // 8. 9 Types of Local Servers Sandbox Simulator
    initServerSimulator();

    // 9. Linux Text Editors Sandbox Simulator
    initEditorSimulator();

    // 10. ARP Cache Table Simulator
    initArpSimulator();

    // 11. Stateful Firewall Simulator
    initFirewallSimulator();
});

/* ==========================================
   1. NAVIGATION & ROUTER
   ========================================== */
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.content-section');
    const mobileMenuBtn = document.getElementById('mobile-menu-toggle');
    const sidebar = document.querySelector('.sidebar');

    if (mobileMenuBtn && sidebar) {
        mobileMenuBtn.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            
            // Toggle active sections
            sections.forEach(sec => {
                if (sec.id === targetId) {
                    sec.classList.add('active');
                } else {
                    sec.classList.remove('active');
                }
            });

            // Close sidebar on mobile after clicking a link
            if (sidebar && sidebar.classList.contains('open')) {
                sidebar.classList.remove('open');
            }

            // Toggle active links
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // If going to simulator section, ensure the attacker group is reset
            if (targetId === 'simulator') {
                resetSimulatorStage();
            }

            // Scroll to top of main content
            document.getElementById('main-content').scrollTop = 0;
        });
    });
}

/* ==========================================
   2. TOPOLOGY INSPECTOR
   ========================================== */
function initTopologyInspector() {
    const nodes = document.querySelectorAll('.node-group');
    const infoPanel = document.getElementById('topo-info-panel');
    const topoName = document.getElementById('topo-name');
    const topoDesc = document.getElementById('topo-desc');
    const topoSpecs = document.getElementById('topo-specs');
    const topoIp = document.getElementById('topo-ip');
    const topoMac = document.getElementById('topo-mac');
    const topoLayer = document.getElementById('topo-layer');

    nodes.forEach(node => {
        // Support both mouseover (desktop) and click (mobile/desktop)
        const inspectNode = () => {
            const name = node.getAttribute('data-name');
            const desc = node.getAttribute('data-desc');
            const ip = node.getAttribute('data-ip');
            const mac = node.getAttribute('data-mac');
            const layer = node.getAttribute('data-layer');

            topoName.textContent = name;
            topoDesc.textContent = desc;
            
            if (ip !== "N/A") {
                topoIp.textContent = ip;
                topoMac.textContent = mac;
                topoLayer.textContent = layer;
                topoSpecs.style.display = 'grid';
                
                // Add tag badges
                topoLayer.className = 'badge';
                if (layer.includes('3')) topoLayer.classList.add('badge-purple');
                else if (layer.includes('2')) topoLayer.classList.add('badge-success');
                else topoLayer.classList.add('badge-cyan');
            } else {
                topoSpecs.style.display = 'none';
            }

            infoPanel.classList.add('highlighted');
        };

        node.addEventListener('mouseover', inspectNode);
        node.addEventListener('click', inspectNode);

        node.addEventListener('mouseout', () => {
            infoPanel.classList.remove('highlighted');
        });
    });
}

/* ==========================================
   FIREWALL CAROUSEL INTERACTION
   ========================================== */
let currentCarouselSlide = 0;
function moveCarousel(direction) {
    const slides = document.querySelectorAll('.carousel-slide');
    setCarouselSlide((currentCarouselSlide + direction + slides.length) % slides.length);
}

function setCarouselSlide(slideIndex) {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.carousel-indicators .indicator');
    
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(ind => ind.classList.remove('active'));
    
    currentCarouselSlide = slideIndex;
    slides[currentCarouselSlide].classList.add('active');
    indicators[currentCarouselSlide].classList.add('active');
}

/* ==========================================
   3. DHCP DORA SIMULATOR
   ========================================== */
let doraStep = 0;
const doraSteps = [
    {
        title: "DORA Handshake Stopped",
        badge: "Idle",
        desc: "Click 'Next Step' to start the dynamic lease broadcast negotiation process.",
        clientIp: "0.0.0.0",
        code: "[Ready to lease IP address...]"
    },
    {
        title: "Step 1: DISCOVER (D)",
        badge: "DISCOVER",
        desc: "The client device, having no IP configuration, broadcasts a DHCP Discover packet to address 255.255.255.255. It asks: 'Who can lease me an IP?'",
        clientIp: "0.0.0.0",
        direction: "right",
        code: "Source IP: 0.0.0.0\nDestination IP: 255.255.255.255 (Broadcast)\nMessage: DHCP Discover\nClient MAC: B4:2E:99:A1:C8:D2"
    },
    {
        title: "Step 2: OFFER (O)",
        badge: "OFFER",
        desc: "The DHCP server responds with a unicast DHCP Offer packet to the client's MAC. It proposes the IP configuration: 'I can offer you 192.168.1.10 for a 24-hour lease.'",
        clientIp: "0.0.0.0",
        direction: "left",
        code: "Source IP: 192.168.1.1\nDestination MAC: B4:2E:99:A1:C8:D2\nMessage: DHCP Offer\nOffered IP: 192.168.1.10\nSubnet Mask: 255.255.255.0\nGateway: 192.168.1.1"
    },
    {
        title: "Step 3: REQUEST (R)",
        badge: "REQUEST",
        desc: "The client broadcasts a DHCP Request back to the server: 'I accept your offer! I would like to lease IP 192.168.1.10.'",
        clientIp: "0.0.0.0",
        direction: "right",
        code: "Source IP: 0.0.0.0\nDestination IP: 255.255.255.255\nMessage: DHCP Request\nRequested IP: 192.168.1.10\nDHCP Server IP: 192.168.1.1"
    },
    {
        title: "Step 4: ACKNOWLEDGE (A)",
        badge: "ACKNOWLEDGE",
        desc: "The DHCP server locks the IP in its lease table and sends a DHCP ACK packet: 'Confirmed! IP 192.168.1.10 is leased to you successfully. Enjoy your access!'",
        clientIp: "192.168.1.10",
        direction: "left",
        code: "Source IP: 192.168.1.1\nDestination MAC: B4:2E:99:A1:C8:D2\nMessage: DHCP ACK (Acknowledge)\nIP Lease: 192.168.1.10 (Approved)\nDuration: 86400 seconds (24h)"
    }
];

function initDoraSimulator() {
    resetDora();
}

function resetDora() {
    doraStep = 0;
    updateDoraUI();
    const packet = document.getElementById('dora-packet');
    packet.style.opacity = '0';
    packet.style.left = '0';
}

function stepDora() {
    if (doraStep >= 4) {
        resetDora();
        return;
    }
    
    doraStep++;
    updateDoraUI();
    animateDoraPacket();
}

function updateDoraUI() {
    const stepData = doraSteps[doraStep];
    const badge = document.getElementById('dora-state-badge');
    const title = document.getElementById('dora-step-title');
    const desc = document.getElementById('dora-step-desc');
    const code = document.getElementById('dora-code');
    const clientIpLabel = document.getElementById('dora-client-ip');
    const btnNext = document.getElementById('btn-dora-next');

    // Update Text
    badge.textContent = stepData.badge;
    title.textContent = stepData.title;
    desc.textContent = stepData.desc;
    code.textContent = stepData.code;
    clientIpLabel.textContent = stepData.clientIp;

    // Badge styling colors
    badge.className = "sim-badge";
    if (doraStep === 0) badge.classList.add('bg-secondary');
    else if (doraStep === 4) badge.classList.add('badge-success');
    else badge.classList.add('badge-purple');

    // Update client node glow
    const clientNode = document.querySelector('.client-node');
    if (doraStep === 4) {
        clientNode.classList.add('active');
        clientNode.style.filter = "drop-shadow(0 0 15px var(--neon-cyan))";
    } else {
        clientNode.style.filter = "none";
    }

    // Button text
    if (doraStep === 4) {
        btnNext.textContent = "Restart Loop ↻";
    } else {
        btnNext.textContent = "Next Step ➔";
    }
}

function animateDoraPacket() {
    const packet = document.getElementById('dora-packet');
    const stepData = doraSteps[doraStep];
    
    if (!stepData.direction) return;

    packet.style.transition = 'none';
    packet.style.opacity = '1';
    
    if (stepData.direction === "right") {
        packet.style.left = '0%';
        setTimeout(() => {
            packet.style.transition = 'left 0.8s ease-in-out';
            packet.style.left = 'calc(100% - 14px)';
        }, 50);
    } else {
        packet.style.left = 'calc(100% - 14px)';
        setTimeout(() => {
            packet.style.transition = 'left 0.8s ease-in-out';
            packet.style.left = '0%';
        }, 50);
    }
}

/* ==========================================
   4. CIDR & SUBNET CALCULATOR
   ========================================== */
function initSubnetCalculator() {
    calculateSubnet();
}

function calculateSubnet() {
    const slider = document.getElementById('cidr-slider');
    const cidr = parseInt(slider.value);
    
    // Update Display
    document.getElementById('cidr-display').textContent = `/${cidr}`;
    
    // Subnet Mask Calculation
    let maskBinary = "";
    for (let i = 0; i < 32; i++) {
        maskBinary += (i < cidr) ? "1" : "0";
    }
    
    const octet1 = parseInt(maskBinary.substring(0, 8), 2);
    const octet2 = parseInt(maskBinary.substring(8, 16), 2);
    const octet3 = parseInt(maskBinary.substring(16, 24), 2);
    const octet4 = parseInt(maskBinary.substring(24, 32), 2);
    
    const subnetMask = `${octet1}.${octet2}.${octet3}.${octet4}`;
    document.getElementById('calc-mask').textContent = subnetMask;
    
    // Total Usable Hosts Calculation
    let usableHosts = Math.pow(2, 32 - cidr) - 2;
    if (cidr === 31) usableHosts = 2; // Point-to-point RFC 3021
    if (cidr === 32) usableHosts = 1; // Single host
    
    document.getElementById('calc-hosts').textContent = usableHosts.toLocaleString();
    
    // Network Address Calculations (assuming base 192.168.1.10)
    // Dynamic logic for demonstration base network address
    let netAddr = "192.168.1.0";
    let broadAddr = "192.168.1.255";
    
    if (cidr < 24) {
        netAddr = `192.168.0.0`;
        const borderOctet = Math.pow(2, 24 - cidr) - 1;
        broadAddr = `192.168.${borderOctet}.255`;
    } else if (cidr > 24) {
        const boundary = Math.pow(2, 32 - cidr);
        const hostBitsOffset = 10 % boundary;
        const netBaseOffset = 10 - hostBitsOffset;
        netAddr = `192.168.1.${netBaseOffset}`;
        broadAddr = `192.168.1.${netBaseOffset + boundary - 1}`;
    }
    
    document.getElementById('calc-net-address').textContent = netAddr;
    document.getElementById('calc-broad-address').textContent = broadAddr;
    
    // Draw Binary Visualizer
    const container = document.getElementById('binary-bits-container');
    container.innerHTML = "";
    
    for (let i = 0; i < 32; i++) {
        if (i > 0 && i % 8 === 0) {
            const separator = document.createElement('span');
            separator.textContent = ".";
            separator.style.alignSelf = 'flex-end';
            separator.style.color = 'var(--color-text-muted)';
            separator.style.fontWeight = 'bold';
            container.appendChild(separator);
        }
        
        const bit = document.createElement('div');
        bit.className = "bit-block";
        bit.textContent = maskBinary[i];
        
        if (i < cidr) {
            bit.classList.add('net-bit');
        } else {
            bit.classList.add('host-bit');
        }
        
        container.appendChild(bit);
    }
}

/* ==========================================
   5. DNS RESOLUTION SIMULATOR
   ========================================== */
const dnsRecords = {
    "google.com": "142.250.190.46",
    "youtube.com": "142.250.190.14",
    "wikipedia.org": "198.35.26.96",
    "github.com": "140.82.121.4",
    "antigravity.ai": "75.101.21.9",
    "localrouter.lan": "192.168.1.1"
};

function simulateDns() {
    const input = document.getElementById('dns-input');
    const domain = input.value.trim().toLowerCase();
    const terminal = document.getElementById('dns-trace-output');
    
    if (!domain) return;
    
    terminal.innerHTML = "";
    
    const lines = [
        { text: `> dig @8.8.8.8 +trace ${domain}`, class: "info" },
        { text: `// Initiating lookup trace for domain: ${domain}...`, class: "" },
        { text: `1. Checking local device resolver cache... (Miss)`, class: "" },
        { text: `2. Routing to local Gateway / DNS Forwarder (192.168.1.1)...`, class: "" },
        { text: `3. Forwarding query to public Recursive Server 8.8.8.8 (Google DNS)...`, class: "info" },
        { text: `4. Querying Root Name Server [a.root-servers.net]...`, class: "" },
        { text: `   - Root returned referral to TLD Registry Name Server [.com / .org]`, class: "" },
        { text: `5. Querying TLD Authority Name Server...`, class: "" }
    ];

    let delay = 0;
    
    lines.forEach((line, index) => {
        setTimeout(() => {
            writeDnsLine(line.text, line.class);
            terminal.scrollTop = terminal.scrollHeight;
        }, delay);
        delay += 250;
    });

    setTimeout(() => {
        if (dnsRecords[domain]) {
            writeDnsLine(`6. Authoritative Nameserver hit for [${domain}]`, "info");
            writeDnsLine(`➔ ANSWER SECTION:`, "success");
            writeDnsLine(`   ${domain}.   300   IN   A   ${dnsRecords[domain]}`, "success");
            writeDnsLine(`// DNS lookup resolved successfully in 28ms.`, "success");
        } else {
            // Generate a random resolved IP for demonstration
            const octet = Math.floor(Math.random() * 254) + 1;
            const randomIp = `172.56.99.${octet}`;
            writeDnsLine(`6. Authoritative Nameserver resolved domain [${domain}] dynamically:`, "info");
            writeDnsLine(`➔ ANSWER SECTION:`, "success");
            writeDnsLine(`   ${domain}.   3600  IN   A   ${randomIp}`, "success");
            writeDnsLine(`// Domain verified and cached.`, "success");
        }
        terminal.scrollTop = terminal.scrollHeight;
    }, delay + 300);
}

function writeDnsLine(text, className) {
    const terminal = document.getElementById('dns-trace-output');
    const div = document.createElement('div');
    div.className = "dns-terminal-line";
    if (className) div.classList.add(className);
    div.textContent = text;
    terminal.appendChild(div);
}

/* ==========================================
   5.5 PORTS & SERVICES LOOKUP DATA
   ========================================== */
const portData = {
    80: {
        number: "80",
        service: "HTTP (Hypertext Transfer Protocol)",
        protocol: "TCP",
        desc: "Unencrypted web traffic. Web servers (like Apache, Nginx, or IIS) bind to Port 80 and listen for incoming HTTP request packets from browsers.",
        safety: "⚠️ Unsecured plaintext. Passwords or data transmitted are fully readable by snooping devices."
    },
    443: {
        number: "443",
        service: "HTTPS (HTTP Secure over TLS/SSL)",
        protocol: "TCP",
        desc: "Encrypted web traffic. The server negotiates an SSL/TLS cryptographic handshake to wrap all communication in high-security ciphertext.",
        safety: "✅ High security. Protects user credentials and data integrity across the public Internet."
    },
    53: {
        number: "53",
        service: "DNS (Domain Name System)",
        protocol: "UDP (primarily) / TCP",
        desc: "Domain namespace queries. Handles hostname-to-IP inquiries. DNS servers bind to Port 53 to listen for recursive or iterative queries from network clients.",
        safety: "⚡ Uses UDP for maximum speed and minimal latency to resolve domains in milliseconds."
    },
    22: {
        number: "22",
        service: "SSH (Secure Shell)",
        protocol: "TCP",
        desc: "Secure remote server administration. Administrators log into remote Linux or network devices, execute shell terminals, and copy secure files (SFTP).",
        safety: "🔒 Encrypted tunnel protects credentials and server command sequences from eavesdropping."
    },
    67: {
        number: "67 / 68",
        service: "DHCP (Bootstrap Protocol / Server & Client)",
        protocol: "UDP",
        desc: "Dynamic Host Configuration Protocol. Servers listen on Port 67, while client terminals listen on Port 68 to negotiate and lease out local IP, gateway, and DNS configuration addresses.",
        safety: "📡 Relies on network broadcasts because the unconfigured client host doesn't have an IP address yet."
    },
    3306: {
        number: "3306",
        service: "MySQL Database Server",
        protocol: "TCP",
        desc: "Relational database connection. Application backend servers connect to port 3306 to query, read, and write transaction rows and system records.",
        safety: "⚠️ Highly sensitive. Production databases should never expose Port 3306 to the public WAN; firewalls must block external access."
    },
    25: {
        number: "25",
        service: "SMTP (Simple Mail Transfer Protocol)",
        protocol: "TCP",
        desc: "Email message relaying. Mail transfer agents (MTAs) bind to Port 25 to push messages between institutional mail servers.",
        safety: "⚠️ Legacy port, modern email servers use Port 587 (STARTTLS) or 465 (SSL) to enforce secure encryption."
    },
    123: {
        number: "123",
        service: "NTP (Network Time Protocol)",
        protocol: "UDP",
        desc: "Clock synchronization. Synchronizes host system times with global atomic clocks to ensure time-sensitive encryption handshakes and logging metrics align across the net.",
        safety: "⚡ Extremely critical for system logs, certificates, and secure validation protocols."
    }
};

function lookupPort(portNum) {
    const profile = portData[portNum];
    const panel = document.getElementById('port-profile-panel');
    if (!profile) return;
    
    // Clear active classes from buttons, add to current
    const buttons = document.querySelectorAll('.port-btn-grid button');
    buttons.forEach(btn => {
        if (btn.textContent.includes("Port " + portNum.toString())) {
            btn.className = 'btn btn-sm btn-cyan';
        } else {
            btn.className = 'btn btn-sm btn-secondary';
        }
    });

    panel.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--border-color); padding-bottom:0.4rem; margin-bottom:0.6rem;">
            <strong style="color:var(--neon-cyan); font-family:var(--font-mono);">PORT ${profile.number} (${profile.protocol})</strong>
            <span class="badge" style="font-size:0.65rem; padding:0.1rem 0.5rem; background:var(--bg-stage); color:var(--color-text); border:1px solid var(--border-color);">${profile.protocol} Protocol</span>
        </div>
        <div style="margin-bottom:0.4rem;"><strong>Service:</strong> <span class="text-purple">${profile.service}</span></div>
        <p style="font-size:0.75rem; color:var(--color-text-body); margin-bottom:0.5rem;">${profile.desc}</p>
        <div style="font-size:0.7rem; color:var(--color-text-muted); font-style:italic;"><strong>Deployment Safety:</strong> ${profile.safety}</div>
    `;
}

/* ==========================================
   6. PORT ADDRESS TRANSLATION (PAT) TABLE WIDGET
   ========================================== */
const activeSessions = [];
let patPort = 5000;

function writeNatLog(text, className) {
    const natConsole = document.getElementById('nat-log-output');
    if (!natConsole) return;
    
    // Clear default prompt if it exists
    if (natConsole.children.length === 1 && natConsole.children[0].classList.contains('text-muted') && natConsole.children[0].textContent.includes('console ready')) {
        natConsole.innerHTML = '';
    }
    
    const div = document.createElement('div');
    div.className = "dns-terminal-line";
    if (className) div.classList.add(className);
    
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:${now.getSeconds().toString().padStart(2,'0')}`;
    div.innerHTML = `<span class="text-muted">[${timeStr}]</span> ${text}`;
    
    natConsole.appendChild(div);
    natConsole.scrollTop = natConsole.scrollHeight;
}

function generatePatSession(deviceLabel, localIp) {
    const tableBody = document.getElementById('pat-table-body');
    const emptyRow = document.getElementById('pat-empty-row');
    
    if (emptyRow) {
        emptyRow.style.display = 'none';
    }

    patPort++;
    const randomLocalPort = Math.floor(Math.random() * 16000) + 32000;
    const randomDestPort = [80, 443, 8080][Math.floor(Math.random() * 3)];
    const wanIp = "49.204.10.5";
    
    const destinations = [
        { name: "Google", ip: "142.250.190.46" },
        { name: "AWS S3", ip: "52.216.9.112" },
        { name: "GitHub", ip: "140.82.121.4" }
    ];
    const targetDest = destinations[Math.floor(Math.random() * destinations.length)];

    const session = {
        host: deviceLabel,
        internal: `${localIp}:${randomLocalPort}`,
        arrow: "➔",
        translated: `${wanIp}:${patPort}`,
        dest: `${targetDest.ip}:${randomDestPort} (${targetDest.name})`,
        isInbound: false
    };

    // Output real-time NAT/PAT log
    writeNatLog(`[PAT OUTBOUND] Dynamic NAT mapping requested by ${deviceLabel}.`, "info");
    writeNatLog(`1. Packet egressing LAN interface: Private Src Socket ${localIp}:${randomLocalPort} ➔ Destination ${targetDest.ip}:${randomDestPort}.`, "");
    writeNatLog(`2. Edge router intercepts and translates source socket to WAN public IP: ${wanIp}:${patPort}.`, "info");
    writeNatLog(`3. Adding translated session mapping to active state lookup tables.`, "success");

    activeSessions.unshift(session);
    if (activeSessions.length > 5) {
        activeSessions.pop();
    }

    // Re-render Table
    renderPatTable();
}

function triggerPortForwardingSim() {
    const tableBody = document.getElementById('pat-table-body');
    const emptyRow = document.getElementById('pat-empty-row');
    
    if (emptyRow) {
        emptyRow.style.display = 'none';
    }

    const extClientIp = "98.137.11.22";
    const extClientPort = Math.floor(Math.random() * 10000) + 40000;
    const wanIp = "49.204.10.5";
    const wanPort = 8080;
    const lanDestIp = "192.168.1.50";
    const lanDestPort = 80;
    
    writeNatLog(`[DNAT INBOUND] Unsolicited inbound frame received at WAN public gateway IP.`, "warn");
    writeNatLog(`1. Packet Ingress: Source ${extClientIp}:${extClientPort} ➔ Gateway WAN Port ${wanIp}:${wanPort}.`, "");
    writeNatLog(`2. Security Engine scanning Port Forwarding table... static mapping matched!`, "info");
    writeNatLog(`3. Static Rule: Inbound Port ${wanPort} maps to internal CCTV private IP ${lanDestIp} on Port ${lanDestPort}.`, "info");
    writeNatLog(`4. Performing Destination NAT (DNAT): Rewriting destination socket header from public to private LAN socket.`, "success");
    writeNatLog(`5. Directing payload down interface FastEthernet0/3 to CCTV camera server.`, "success");
    
    const session = {
        host: "WAN Client [Ext]",
        internal: `${lanDestIp}:${lanDestPort} (CCTV)`,
        arrow: "◀ [DNAT]",
        translated: `${wanIp}:${wanPort}`,
        dest: `${extClientIp}:${extClientPort}`,
        isInbound: true
    };
    
    activeSessions.unshift(session);
    if (activeSessions.length > 5) {
        activeSessions.pop();
    }
    
    renderPatTable();
}

function renderPatTable() {
    const tableBody = document.getElementById('pat-table-body');
    tableBody.innerHTML = "";
    
    if (activeSessions.length === 0) {
        tableBody.innerHTML = `
            <tr id="pat-empty-row">
                <td colspan="5" class="text-center text-muted">No active translation states. Trigger a request above!</td>
            </tr>
        `;
        return;
    }

    activeSessions.forEach(session => {
        const row = document.createElement('tr');
        if (session.isInbound) {
            row.className = "nat-inbound-row";
            row.innerHTML = `
                <td class="text-purple" style="font-weight: bold;">${session.host}</td>
                <td class="text-purple">${session.internal}</td>
                <td class="text-purple" style="font-weight: bold;">${session.arrow}</td>
                <td class="text-purple">${session.translated}</td>
                <td class="text-purple">${session.dest}</td>
            `;
        } else {
            row.innerHTML = `
                <td class="text-cyan">${session.host}</td>
                <td>${session.internal}</td>
                <td class="text-muted">➔</td>
                <td class="text-purple">${session.translated}</td>
                <td>${session.dest}</td>
            `;
        }
        tableBody.appendChild(row);
    });
}

function clearPatTable() {
    activeSessions.length = 0;
    renderPatTable();
    
    const natConsole = document.getElementById('nat-log-output');
    if (natConsole) {
        natConsole.innerHTML = '<div class="dns-terminal-line text-muted">// NAT Router console reset. Trigger a request above!</div>';
    }
}

/* ==========================================
   7. GRAND PACKET JOURNEY SIMULATOR
   ========================================== */
let simMode = 'legit';
let simRunning = false;

function selectSimMode(mode) {
    if (simRunning) return; // Prevent swapping mode during running simulation
    
    simMode = mode;
    
    const btnLegit = document.getElementById('btn-sim-legit');
    const btnAttack = document.getElementById('btn-sim-attack');
    const attackerGroup = document.getElementById('attacker-group');

    btnLegit.classList.remove('active');
    btnAttack.classList.remove('active');

    if (mode === 'legit') {
        btnLegit.classList.add('active');
        attackerGroup.style.opacity = '0';
    } else {
        btnAttack.classList.add('active');
        attackerGroup.style.opacity = '1';
    }

    resetSimulatorStage();
}

function resetSimulatorStage() {
    simRunning = false;
    const packet = document.getElementById('sim-packet');
    packet.style.display = 'none';
    packet.classList.remove('packet-attack');
    
    const terminal = document.getElementById('sim-terminal');
    terminal.innerHTML = `<div class="terminal-line text-muted">// Simulator reset. Press "Run Packet Simulation" to run...</div>`;
    
    const firewallCircle = document.getElementById('firewall-circle');
    const firewallIcon = document.getElementById('firewall-icon');
    const firewallStatus = document.getElementById('firewall-status');
    const shieldOverlay = document.getElementById('shield-overlay');

    firewallCircle.className = "sim-node-bg node-purple-glow";
    firewallIcon.textContent = "🛡";
    firewallStatus.textContent = "FILTERING";
    firewallStatus.className = "sim-sub-lbl";
    shieldOverlay.className = "firewall-shield-overlay";
}

function triggerJourney() {
    if (simRunning) return;
    simRunning = true;

    const packet = document.getElementById('sim-packet');
    const terminal = document.getElementById('sim-terminal');
    
    terminal.innerHTML = "";
    writeLog("SYSTEM: Launching packet path tracer engine...", "system");

    if (simMode === 'legit') {
        runLegitJourney(packet);
    } else {
        runAttackJourney(packet);
    }
}

function runLegitJourney(packet) {
    packet.style.display = 'block';
    packet.classList.remove('packet-attack');
    
    const pathOut = document.getElementById('path-legit-out');
    const pathIn = document.getElementById('path-legit-in');
    
    // OUTBOUND JOURNEY
    let progress = 0;
    const pathLength = pathOut.getTotalLength();
    const duration = 2500; // ms
    const startTime = performance.now();
    
    let switchLogged = false;
    let firewallLogged = false;
    let routerLogged = false;
    let wanLogged = false;

    function animateOut(time) {
        if (!simRunning) return;
        const elapsed = time - startTime;
        const t = Math.min(elapsed / duration, 1);
        
        const point = pathOut.getPointAtLength(t * pathLength);
        packet.setAttribute('cx', point.x);
        packet.setAttribute('cy', point.y);
        
        // Log checkpoints based on t progress
        if (t >= 0.15 && !switchLogged) {
            writeLog("💻 PC1: Encapsulating TCP request packet. Target destination: 142.250.190.46 (google.com)", "outbound");
            writeLog("☵ SWITCH: Frame received. Inspecting L2 MAC address table... Forwarding to default gateway port.", "system");
            switchLogged = true;
        }
        
        if (t >= 0.40 && !firewallLogged) {
            writeLog("🛡 FIREWALL: Ingress inspection on port GigabitEthernet0/1. Processing outgoing packet...", "system");
            writeLog("🛡 FIREWALL: Stateful inspection PASSED. Outgoing connection mapped to dynamic session table.", "inbound");
            firewallLogged = true;
        }
        
        if (t >= 0.65 && !routerLogged) {
            writeLog("⇆ ROUTER: Layer 3 packet received. Target is out-of-subnet. Initiating routing lookups...", "system");
            writeLog("⇆ ROUTER (PAT): Translation mapped. Changed source 192.168.1.10:34901 ➔ WAN Public 49.204.10.5:5009.", "outbound");
            routerLogged = true;
        }
        
        if (t >= 0.90 && !wanLogged) {
            writeLog("☁ WAN: Packet left gateway WAN interface, routing through ISP transport network to global DNS/IP...", "system");
            wanLogged = true;
        }

        if (t < 1) {
            requestAnimationFrame(animateOut);
        } else {
            // Reached google server!
            writeLog("☁ GOOGLE SERVER (142.250.190.46): Received request on port 443. Web service responded with HTTP 200 OK.", "inbound");
            setTimeout(() => {
                startLegitInbound();
            }, 800);
        }
    }

    function startLegitInbound() {
        const inStartTime = performance.now();
        let routerInLogged = false;
        let firewallInLogged = false;
        let pcInLogged = false;

        function animateIn(time) {
            if (!simRunning) return;
            const elapsed = time - inStartTime;
            const t = Math.min(elapsed / duration, 1);
            
            const point = pathIn.getPointAtLength(t * pathLength);
            packet.setAttribute('cx', point.x);
            packet.setAttribute('cy', point.y);
            
            if (t >= 0.25 && !routerInLogged) {
                writeLog("⇆ ROUTER: Inbound packet received at WAN interface: 49.204.10.5:5009.", "system");
                writeLog("⇆ ROUTER (PAT): Found dynamic translation table match: Remapped socket 49.204.10.5:5009 ➔ 192.168.1.10:34901.", "inbound");
                routerInLogged = true;
            }
            
            if (t >= 0.50 && !firewallInLogged) {
                writeLog("🛡 FIREWALL: Inbound stateful check triggered. Matching incoming stream with active session cache...", "system");
                writeLog("🛡 FIREWALL: Session matched outbound state table. Stateful packet inspection (SPI) ALLOWED.", "inbound");
                firewallInLogged = true;
            }
            
            if (t >= 0.85 && !pcInLogged) {
                writeLog("☵ SWITCH: Direct L2 forwarding. Switching frame to Laptop hardware MAC (B4:2E:99:A1:C8:D2).", "system");
                pcInLogged = true;
            }

            if (t < 1) {
                requestAnimationFrame(animateIn);
            } else {
                writeLog("💻 PC1: Laptop received response packet. Webpage rendered correctly! Journey complete.", "inbound");
                writeLog("SUCCESS: Legitimate network flow executed without warnings.", "inbound");
                simRunning = false;
            }
        }
        
        requestAnimationFrame(animateIn);
    }

    requestAnimationFrame(animateOut);
}

function runAttackJourney(packet) {
    packet.style.display = 'block';
    packet.classList.add('packet-attack');
    
    const pathAttack = document.getElementById('path-attack-in-full');
    const pathLength = pathAttack.getTotalLength();
    const duration = 2200; // ms
    const startTime = performance.now();
    
    let hackerLogged = false;
    let routerLogged = false;
    let firewallReached = false;

    function animateAttack(time) {
        if (!simRunning) return;
        const elapsed = time - startTime;
        const t = Math.min(elapsed / duration, 1);
        
        const point = pathAttack.getPointAtLength(t * pathLength);
        packet.setAttribute('cx', point.x);
        packet.setAttribute('cy', point.y);
        
        if (t >= 0.15 && !hackerLogged) {
            writeLog("💀 HACKER WAN (98.137.11.22): Initiated brute-force scan. Targeting public IP: 49.204.10.5 port 8080 (CCTV Server).", "warn");
            hackerLogged = true;
        }
        
        if (t >= 0.50 && !routerLogged) {
            writeLog("⇆ ROUTER: Edge interface received unsolicited ingress request on port 8080.", "system");
            writeLog("⇆ ROUTER: Forwarding packet down interface GigabitEthernet0/2 based on port-forward table rule.", "system");
            routerLogged = true;
        }
        
        if (t >= 0.85 && !firewallReached) {
            firewallReached = true;
            // Shield triggers!
            triggerShieldBlock();
        }

        if (t < 1) {
            requestAnimationFrame(animateAttack);
        } else {
            // Reached firewall and stopped!
            packet.style.display = 'none';
            simRunning = false;
        }
    }

    function triggerShieldBlock() {
        writeLog("🛡 FIREWALL: Inbound connection request from WAN 98.137.11.22 targeting 192.168.1.50:80...", "system");
        writeLog("SPI WARNING: Stateful Packet Inspection failure! No matching outbound state entry found.", "warn");
        
        const firewallCircle = document.getElementById('firewall-circle');
        const firewallIcon = document.getElementById('firewall-icon');
        const firewallStatus = document.getElementById('firewall-status');
        const shieldOverlay = document.getElementById('shield-overlay');

        // Turn Firewall Red
        firewallCircle.className = "sim-node-bg node-pink-glow";
        firewallCircle.style.stroke = "var(--neon-pink)";
        firewallIcon.textContent = "💥";
        firewallStatus.textContent = "THREAT BLOCKED";
        firewallStatus.className = "sim-sub-lbl text-pink";

        // Shield flash
        shieldOverlay.classList.add('active', 'red-shield');

        setTimeout(() => {
            writeLog("🛡 FIREWALL: ACL Rule 14 Violation. Dropping unauthorized external inbound request.", "warn");
            writeLog("THREAT MITIGATED: Connection dropped. Local network devices protected.", "warn");
            
            // Deactivate shield overlay after 1 second
            shieldOverlay.classList.remove('active');
        }, 600);
    }

    requestAnimationFrame(animateAttack);
}

function writeLog(text, className) {
    const terminal = document.getElementById('sim-terminal');
    const div = document.createElement('div');
    div.className = "terminal-line";
    if (className) div.classList.add(className);
    
    // Add dynamic timestamp
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:${now.getSeconds().toString().padStart(2,'0')}.${(now.getMilliseconds()/10).toFixed(0).padStart(2,'0')}`;
    
    div.innerHTML = `<span class="text-muted">[${timeStr}]</span> ${text}`;
    terminal.appendChild(div);
    terminal.scrollTop = terminal.scrollHeight;
}

/* ==========================================
   8. ADVANCED NETWORK CONCEPTS SIMULATORS
   ========================================== */
const arpCache = [];

function triggerArpSim() {
    const select = document.getElementById('arp-target-select');
    const targetIp = select.value;
    const arpTableBody = document.getElementById('arp-table-body');
    const emptyRow = document.getElementById('arp-empty-row');
    const ring = document.getElementById('arp-ring');
    const dot = document.getElementById('arp-dot');
    
    const targets = {
        "192.168.1.1": { mac: "00:1A:2B:3C:4D:5F", label: "Gateway", icon: "🛡" },
        "192.168.1.50": { mac: "70:EE:50:BC:88:9F", label: "CCTV", icon: "📹" },
        "192.168.1.11": { mac: "B4:2E:99:A1:C8:D3", label: "Workstation", icon: "🖥" }
    };
    
    const target = targets[targetIp];
    if (!target) return;
    
    // Update target node graphical label
    document.getElementById('arp-target-icon').textContent = target.icon;
    document.getElementById('arp-target-label').textContent = target.label;
    
    // 1. Broadcast ring animation (Expands outward from client)
    ring.style.transition = 'none';
    ring.style.width = '10px';
    ring.style.height = '10px';
    ring.style.opacity = '0.8';
    
    setTimeout(() => {
        ring.style.transition = 'width 0.8s ease-out, height 0.8s ease-out, opacity 0.8s ease-out';
        ring.style.width = '240px';
        ring.style.height = '240px';
        ring.style.opacity = '0';
    }, 50);
    
    // 2. Unicast ARP reply dot (Moves right to left: Target to PC1)
    dot.style.transition = 'none';
    dot.style.left = '85%';
    dot.style.opacity = '1';
    
    setTimeout(() => {
        dot.style.transition = 'left 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.2s';
        dot.style.left = '15%';
    }, 100);
    
    setTimeout(() => {
        dot.style.opacity = '0';
        
        // Add dynamic cache entry
        if (emptyRow) emptyRow.style.display = 'none';
        
        const exists = arpCache.some(item => item.ip === targetIp);
        if (!exists) {
            arpCache.push({
                ip: targetIp,
                mac: target.mac,
                type: "Dynamic",
                intf: "Ethernet0"
            });
            renderArpTable();
        }
    }, 950);
}

function renderArpTable() {
    const tbody = document.getElementById('arp-table-body');
    tbody.innerHTML = "";
    
    arpCache.forEach(entry => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="text-cyan">${entry.ip}</td>
            <td class="text-purple font-mono">${entry.mac}</td>
            <td><span class="badge badge-purple">${entry.type}</span></td>
            <td class="font-mono">${entry.intf}</td>
        `;
        tbody.appendChild(row);
    });
}

// TCP Handshake Simulator Logic
let tcpState = 'CLOSED';

function stepTcp(step) {
    const badge = document.getElementById('tcp-state-badge');
    const clientNode = document.getElementById('tcp-client-node');
    const serverNode = document.getElementById('tcp-server-node');
    const clientState = document.getElementById('tcp-client-state');
    const serverState = document.getElementById('tcp-server-state');
    const packet = document.getElementById('tcp-packet');
    
    const infoTitle = document.getElementById('tcp-info-title');
    const infoDesc = document.getElementById('tcp-info-desc');
    const codeBlock = document.getElementById('tcp-code');
    
    const btnSyn = document.getElementById('btn-tcp-syn');
    const btnSynAck = document.getElementById('btn-tcp-synack');
    const btnAck = document.getElementById('btn-tcp-ack');

    if (step === 'syn') {
        tcpState = 'SYN-SENT';
        clientNode.style.opacity = '1';
        clientState.textContent = 'SYN-SENT';
        
        packet.style.transition = 'none';
        packet.style.opacity = '1';
        packet.style.left = '0%';
        packet.style.background = 'var(--neon-cyan)';
        packet.style.boxShadow = '0 0 8px var(--neon-cyan)';
        
        setTimeout(() => {
            packet.style.transition = 'left 0.8s ease-in-out';
            packet.style.left = 'calc(100% - 14px)';
        }, 50);
        
        infoTitle.textContent = "1. Sending SYN Packet";
        infoDesc.textContent = "Host PC1 initiates a connection by transmitting a SYN (Synchronize) packet to the server. It includes a random starting Sequence Number (Seq=0) to sync the session.";
        codeBlock.innerHTML = `<span class="text-cyan">Flags: [SYN] | Seq: 0 | Ack: 0 | Win: 64240</span>`;
        badge.textContent = 'SYN-SENT';
        badge.style.background = 'rgba(0, 242, 254, 0.15)';
        badge.style.color = 'var(--neon-cyan)';
        badge.style.borderColor = 'rgba(0, 242, 254, 0.25)';
        
        btnSyn.disabled = true;
        btnSynAck.disabled = false;
    } 
    else if (step === 'synack') {
        tcpState = 'SYN-RECEIVED';
        serverNode.style.opacity = '1';
        serverState.textContent = 'SYN-RCVD';
        
        packet.style.transition = 'none';
        packet.style.opacity = '1';
        packet.style.left = 'calc(100% - 14px)';
        packet.style.background = 'var(--neon-purple)';
        packet.style.boxShadow = '0 0 8px var(--neon-purple)';
        
        setTimeout(() => {
            packet.style.transition = 'left 0.8s ease-in-out';
            packet.style.left = '0%';
        }, 50);
        
        infoTitle.textContent = "2. Server Responds with SYN-ACK";
        infoDesc.textContent = "Google Server receives the request, allocates connection buffers, and responds with a SYN-ACK packet. It acknowledges the client's SYN (Ack=1) and sends its own synchronize sequence (Seq=0).";
        codeBlock.innerHTML = `<span class="text-purple">Flags: [SYN, ACK] | Seq: 0 | Ack: 1 (Seq+1) | Win: 65535</span>`;
        badge.textContent = 'SYN-RCVD';
        badge.style.background = 'rgba(157, 78, 221, 0.15)';
        badge.style.color = 'var(--neon-purple)';
        badge.style.borderColor = 'rgba(157, 78, 221, 0.25)';
        
        btnSynAck.disabled = true;
        btnAck.disabled = false;
    } 
    else if (step === 'ack') {
        tcpState = 'ESTABLISHED';
        clientState.textContent = 'ESTABLISHED';
        serverState.textContent = 'ESTABLISHED';
        
        packet.style.transition = 'none';
        packet.style.opacity = '1';
        packet.style.left = '0%';
        packet.style.background = 'var(--neon-emerald)';
        packet.style.boxShadow = '0 0 8px var(--neon-emerald)';
        
        setTimeout(() => {
            packet.style.transition = 'left 0.8s ease-in-out';
            packet.style.left = 'calc(100% - 14px)';
        }, 50);
        
        infoTitle.textContent = "3. Client sends final ACK";
        infoDesc.textContent = "PC1 receives the SYN-ACK and sends the final ACK packet back to the server. The connection state is now officially ESTABLISHED. Secure HTTP/HTTPS payload data can now flow safely!";
        codeBlock.innerHTML = `<span class="text-emerald">Flags: [ACK] | Seq: 1 | Ack: 1 | Win: 64240 (Connection Active)</span>`;
        badge.textContent = 'ESTABLISHED';
        badge.style.background = 'rgba(0, 255, 135, 0.15)';
        badge.style.color = 'var(--neon-emerald)';
        badge.style.borderColor = 'rgba(0, 255, 135, 0.25)';
        
        btnAck.disabled = true;
    }
}

function resetTcp() {
    tcpState = 'CLOSED';
    
    const badge = document.getElementById('tcp-state-badge');
    const clientNode = document.getElementById('tcp-client-node');
    const serverNode = document.getElementById('tcp-server-node');
    const clientState = document.getElementById('tcp-client-state');
    const serverState = document.getElementById('tcp-server-state');
    const packet = document.getElementById('tcp-packet');
    
    const infoTitle = document.getElementById('tcp-info-title');
    const infoDesc = document.getElementById('tcp-info-desc');
    const codeBlock = document.getElementById('tcp-code');
    
    const btnSyn = document.getElementById('btn-tcp-syn');
    const btnSynAck = document.getElementById('btn-tcp-synack');
    const btnAck = document.getElementById('btn-tcp-ack');

    clientNode.style.opacity = '0.5';
    serverNode.style.opacity = '0.5';
    clientState.textContent = 'CLOSED';
    serverState.textContent = 'LISTEN';
    packet.style.opacity = '0';
    packet.style.left = '0';
    
    infoTitle.textContent = "TCP State Machine Idle";
    infoDesc.textContent = "Click 'Send SYN' to initiate connection sequence.";
    codeBlock.textContent = "[Disconnected]";
    
    badge.textContent = 'CLOSED';
    badge.style.background = 'rgba(255, 0, 127, 0.15)';
    badge.style.color = 'var(--neon-pink)';
    badge.style.borderColor = 'rgba(255, 0, 127, 0.25)';
    
    packet.style.left = '0';
    
    infoTitle.textContent = "TCP State Machine Idle";
    infoDesc.textContent = "Click 'Send SYN' to initiate connection sequence.";
    codeBlock.textContent = "[Disconnected]";
    
    badge.textContent = 'CLOSED';
    badge.style.background = 'rgba(255, 0, 127, 0.15)';
    badge.style.color = 'var(--neon-pink)';
    badge.style.borderColor = 'rgba(255, 0, 127, 0.25)';
    
    btnSyn.disabled = false;
    btnSynAck.disabled = true;
    btnAck.disabled = true;
}

/* ==========================================
   9. PHASE 8: ENTERPRISE SEC LAB CONTROLLERS
   ========================================== */

// WIDGET A: HARDWARE & VLAN EXPLORER
function switchHardwareTab(tabName) {
    const tabs = ['firewall', 'switch', 'router', 'vlan'];
    
    tabs.forEach(t => {
        const btn = document.getElementById(`tab-btn-${t}`);
        const content = document.getElementById(`tab-content-${t}`);
        
        if (t === tabName) {
            btn.className = 'btn btn-sm btn-cyan';
            content.style.display = 'block';
            content.classList.add('active');
        } else {
            btn.className = 'btn btn-sm btn-secondary';
            content.style.display = 'none';
            content.classList.remove('active');
        }
    });
}

function triggerVlanSim(vlanNumber) {
    const ports = [
        { id: 'vlan-port1', vlan: 10, glowColor: 'var(--neon-cyan)' },
        { id: 'vlan-port2', vlan: 10, glowColor: 'var(--neon-cyan)' },
        { id: 'vlan-port3', vlan: 20, glowColor: 'var(--neon-purple)' },
        { id: 'vlan-port4', vlan: 20, glowColor: 'var(--neon-purple)' }
    ];
    
    ports.forEach(p => {
        const el = document.getElementById(p.id);
        el.classList.remove('active-vlan');
        el.style.removeProperty('--vlan-glow-color');
        
        // Trigger reflow to restart keyframe animation
        void el.offsetWidth;
        
        if (p.vlan === vlanNumber) {
            el.style.setProperty('--vlan-glow-color', p.glowColor);
            el.classList.add('active-vlan');
        }
    });
    
    setTimeout(() => {
        ports.forEach(p => {
            const el = document.getElementById(p.id);
            el.classList.remove('active-vlan');
        });
    }, 2500);
}


// WIDGET B: PORT MIRRORING (SPAN) & IDS vs IPS
let spanMirrorActive = false;
let spanMode = 'IDS';
let spanSimRunning = false;

function toggleSpanMirroring() {
    spanMirrorActive = document.getElementById('span-toggle').checked;
    const wire = document.getElementById('span-wire-monitor');
    const node = document.getElementById('span-analyzer-node');
    
    if (spanMirrorActive) {
        wire.classList.add('active-span');
        node.style.opacity = '1';
        writeSpanLog("☵ SWITCH: Port Mirroring (SPAN) ENABLED. Switch port FastEthernet0/2 cloned to Analyzer interface.", "system");
    } else {
        wire.classList.remove('active-span');
        node.style.opacity = '0.4';
        writeSpanLog("☵ SWITCH: Port Mirroring (SPAN) DISABLED. Clone interface inactive.", "system");
    }
}

function setSpanMode(mode) {
    spanMode = mode;
    const badge = document.getElementById('span-mode-badge');
    const idsBtn = document.getElementById('btn-span-ids');
    const ipsBtn = document.getElementById('btn-span-ips');
    const label = document.getElementById('span-analyzer-label');
    const icon = document.getElementById('span-analyzer-icon');
    
    idsBtn.className = (mode === 'IDS') ? 'btn btn-cyan btn-sm' : 'btn btn-secondary btn-sm';
    ipsBtn.className = (mode === 'IPS') ? 'btn btn-cyan btn-sm' : 'btn btn-secondary btn-sm';
    
    badge.textContent = (mode === 'IDS') ? 'IDS (Passive)' : 'IPS (Inline)';
    badge.className = 'sim-badge';
    if (mode === 'IDS') {
        badge.style.background = 'rgba(0, 242, 254, 0.1)';
        badge.style.color = 'var(--neon-cyan)';
        badge.style.borderColor = 'rgba(0, 242, 254, 0.2)';
        label.textContent = "SPAN IDS (Passive)";
        icon.textContent = "🕵";
    } else {
        badge.style.background = 'rgba(157, 78, 221, 0.1)';
        badge.style.color = 'var(--neon-purple)';
        badge.style.borderColor = 'rgba(157, 78, 221, 0.2)';
        label.textContent = "Inline IPS";
        icon.textContent = "🛡";
    }
    
    writeSpanLog(`[SYSTEM] Security Analyzer mode reconfigured: ${mode}`, "system");
}

function triggerSpanSim(payloadType) {
    if (spanSimRunning) return;
    spanSimRunning = true;
    
    const pMain = document.getElementById('span-packet-main');
    const pMirror = document.getElementById('span-packet-mirror');
    const term = document.getElementById('span-syslog');
    
    term.innerHTML = '';
    
    // 1. Dispatch packet from Client
    pMain.style.transition = 'none';
    pMain.style.left = '12%';
    pMain.style.opacity = '1';
    pMain.style.background = (payloadType === 'clean') ? 'var(--neon-cyan)' : 'var(--neon-pink)';
    pMain.style.boxShadow = (payloadType === 'clean') ? '0 0 8px var(--neon-cyan)' : '0 0 8px var(--neon-pink)';
    
    writeSpanLog(`💻 PC1: Dispatching outbound web request payload. Type: ${payloadType.toUpperCase()}`, "outbound");
    
    setTimeout(() => {
        pMain.style.transition = 'left 0.6s linear, opacity 0.2s';
        pMain.style.left = '48%';
    }, 50);
    
    // 2. Reaches SPAN Switch
    setTimeout(() => {
        writeSpanLog("☵ SWITCH: Frame received on port FastEthernet0/1.", "system");
        
        if (spanMirrorActive) {
            writeSpanLog("☵ SWITCH: SPAN Rule matches. Cloned frame outputted to Mirror Interface.", "system");
            
            // Spawn cloned mirror packet down to analyzer
            pMirror.style.transition = 'none';
            pMirror.style.left = '48%';
            pMirror.style.top = '45%';
            pMirror.style.opacity = '1';
            pMirror.style.background = 'var(--neon-purple)';
            pMirror.style.boxShadow = '0 0 8px var(--neon-purple)';
            
            setTimeout(() => {
                pMirror.style.transition = 'top 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.2s';
                pMirror.style.top = '72%';
            }, 50);
        } else {
            writeSpanLog("☵ SWITCH: Switched normally. No SPAN port cloning configured.", "system");
        }
        
        // 3. Forward to destination or drop inline if IPS expl
        setTimeout(() => {
            if (spanMode === 'IPS' && payloadType === 'exploit') {
                pMain.style.opacity = '0';
                writeSpanLog("🛡 IPS (Inline): Exploit Payload match found! Signature: [SQL-Injection-CVE-102]", "warn");
                writeSpanLog("🛡 IPS (Inline): Active inline intercept! DROPPED packet. Host protected.", "warn");
                spanSimRunning = false;
                
                // Flash Switch Port red briefly
                const sw = document.querySelector('[style*="SPAN Switch"]');
                if (sw) {
                    sw.parentElement.style.filter = "drop-shadow(0 0 12px var(--neon-pink))";
                    setTimeout(() => sw.parentElement.style.filter = "none", 800);
                }
            } else {
                pMain.style.transition = 'left 0.6s linear, opacity 0.2s';
                pMain.style.left = '85%';
            }
        }, 50);
        
    }, 650);
    
    // 4. Reaches Web Server
    setTimeout(() => {
        if (spanSimRunning) { // If not dropped inline
            pMain.style.opacity = '0';
            
            if (payloadType === 'clean') {
                writeSpanLog("☁ WEB SERVER: Received packet. Handled query. Responded: HTTP 200 OK.", "inbound");
                if (spanMirrorActive) {
                    writeSpanLog("🕵 ANALYZER: Passive frame captured. Dynamic signature analysis: CLEAN.", "inbound");
                }
            } else {
                writeSpanLog("💥 WEB SERVER: Unfiltered SQL Exploit executed! SQL Injection succeeded. Local database breached!", "warn");
                
                if (spanMirrorActive) {
                    writeSpanLog("🕵 IDS (Passive): [ALERT] Sniffed exploit frame! Pattern matches signature #8012.", "warn");
                    writeSpanLog("🕵 IDS (Passive): Host database is compromised! IDS logged threat to SIEM logs.", "warn");
                    
                    // Flash IDS analyzer node red
                    const node = document.getElementById('span-analyzer-node');
                    node.style.filter = "drop-shadow(0 0 15px var(--neon-pink))";
                    setTimeout(() => node.style.filter = "none", 1000);
                } else {
                    writeSpanLog("⚠️ CRITICAL: Threat executed silently with zero security alert captures!", "warn");
                }
            }
            
            spanSimRunning = false;
        }
        
        // Hide mirror packet
        pMirror.style.opacity = '0';
    }, 1300);
}

function writeSpanLog(text, className) {
    const syslog = document.getElementById('span-syslog');
    if (!syslog) return;
    
    if (syslog.children.length === 1 && syslog.children[0].classList.contains('text-muted')) {
        syslog.innerHTML = '';
    }
    
    const div = document.createElement('div');
    div.className = 'terminal-line';
    if (className) div.classList.add(className);
    
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:${now.getSeconds().toString().padStart(2,'0')}`;
    
    div.innerHTML = `<span class="text-muted">[${timeStr}]</span> ${text}`;
    syslog.appendChild(div);
    syslog.scrollTop = syslog.scrollHeight;
}


// WIDGET C: PORT-TO-PORT & SITE-TO-SITE VPN TUNNEL
let vpnTunnelActive = false;
let vpnSimRunning = false;
let b2bPortForwardState = 0;

function inspectPort(portType) {
    const rj45 = document.getElementById('port-rj45');
    const sfp = document.getElementById('port-sfp');
    const sfpSpan = document.getElementById('sfp-lbl-span');
    
    writeVpnLog("", ""); // Reset console prompt
    
    if (portType === 'copper') {
        rj45.style.background = 'rgba(0, 242, 254, 0.05)';
        rj45.style.borderColor = 'var(--neon-cyan)';
        
        sfp.style.background = 'none';
        sfp.style.borderColor = 'var(--border-color)';
        sfpSpan.style.color = 'var(--color-text-muted)';
        
        writeVpnLog("🔌 PHYSICAL LAYER INSPECT: RJ45 Copper Port", "outbound");
        writeVpnLog("- Interface: GigabitEthernet (Base-T Copper)", "system");
        writeVpnLog("- Transmission Medium: Cat6 Twisted Pair Copper Cable (Electrical Impulses)", "system");
        writeVpnLog("- Max Length Limit: 100 meters (Requires repeaters / switches beyond this)", "system");
        writeVpnLog("- Deployment: Local workstations, printers, IP phones, and switch connections.", "system");
    } else {
        sfp.style.background = 'rgba(0, 242, 254, 0.05)';
        sfp.style.borderColor = 'var(--neon-cyan)';
        sfpSpan.style.color = 'var(--neon-cyan)';
        
        rj45.style.background = 'none';
        rj45.style.borderColor = 'var(--border-color)';
        
        writeVpnLog("💡 PHYSICAL LAYER INSPECT: SFP+ Fiber Optic Transceiver", "outbound");
        writeVpnLog("- Interface: TenGigabitEthernet SFP+ Optical Slot", "system");
        writeVpnLog("- Transmission Medium: Single-mode / Multi-mode Fiber Cable (Laser Light Pulses)", "system");
        writeVpnLog("- Max Length Limit: 10 to 40+ Kilometers (Negligible attenuation loss)", "system");
        writeVpnLog("- Deployment: Core enterprise backbones, SAN fabrics, inter-building connections.", "system");
    }
}

function negotiateVpn() {
    if (vpnTunnelActive || vpnSimRunning) return;
    vpnSimRunning = true;
    
    const syslog = document.getElementById('vpn-syslog');
    syslog.innerHTML = '';
    
    writeVpnLog("🏢 OFFICE A (192.168.1.1): Initiating Site-to-Site VPN target Office B (192.168.2.1)...", "outbound");
    
    // Step 1: Phase 1 IKE Negotiation
    setTimeout(() => {
        writeVpnLog("🔑 [IPsec PHASE 1] Negotiating VPN-to-VPN security parameters (IKE SA).", "system");
        writeVpnLog("🔑 [IPsec PHASE 1] Running Diffie-Hellman Group 14 Key Exchange to generate symmetric keys...", "system");
        writeVpnLog("🔑 [IPsec PHASE 1] DH complete! Secure control channel between gateways established.", "inbound");
    }, 700);
    
    // Step 2: Phase 2 IPsec tunnel
    setTimeout(() => {
        writeVpnLog("🛡️ [IPsec PHASE 2] Building LAN-to-LAN IPsec ESP (Encapsulating Security Payload) tunnel.", "system");
        writeVpnLog("🛡️ [IPsec PHASE 2] Transform set: AES-GCM-256 (Scrambler) + SHA-512 (Integrity Check).", "system");
        writeVpnLog("🛡️ [IPsec PHASE 2] SA established. Direct router-to-router tunnel ready for subnets routing.", "inbound");
    }, 1500);
    
    // Step 3: Established
    setTimeout(() => {
        vpnTunnelActive = true;
        vpnSimRunning = false;
        
        // Show glowing tube and change badge
        const tube = document.getElementById('vpn-tunnel-tube');
        const badge = document.getElementById('vpn-state-badge');
        const btnVpn = document.getElementById('btn-vpn-tunnel');
        
        tube.style.opacity = '1';
        tube.classList.add('vpn-tunnel-active');
        
        badge.textContent = 'IPSEC ACTIVE';
        badge.style.background = 'rgba(0, 255, 135, 0.15)';
        badge.style.color = 'var(--neon-emerald)';
        badge.style.borderColor = 'rgba(0, 255, 135, 0.25)';
        
        btnVpn.disabled = true;
        
        writeVpnLog("🟢 SUCCESS: Site-to-Site VPN is ACTIVE. Logical LAN-to-LAN bridge established!", "inbound");
        writeVpnLog("[ROUTING TABLE] Added: 192.168.2.0/24 via Tunnel0 (Virtual Interface UP).", "inbound");
    }, 2300);
}

function sendVpnData() {
    if (vpnSimRunning) return;
    vpnSimRunning = true;
    
    const packet = document.getElementById('vpn-packet');
    const syslog = document.getElementById('vpn-syslog');
    
    syslog.innerHTML = '';
    
    // Initialize packet dot
    packet.style.transition = 'none';
    packet.style.left = '12%';
    packet.style.opacity = '1';
    
    if (vpnTunnelActive) {
        packet.style.background = 'var(--neon-emerald)';
        packet.style.boxShadow = '0 0 10px var(--neon-emerald)';
        writeVpnLog("🏢 LAN-to-LAN ROUTING: Host 192.168.1.10 targeting Remote Host 192.168.2.50 (Direct - NO NAT!).", "outbound");
        writeVpnLog("🏢 OFFICE A GATEWAY: Encapsulating private packet inside IPsec ESP envelope...", "outbound");
    } else {
        packet.style.background = 'var(--neon-pink)';
        packet.style.boxShadow = '0 0 10px var(--neon-pink)';
        writeVpnLog("🏢 LAN-to-LAN BLOCKED: Tunnels are down. Gateway must route private packet over public WAN without security.", "warn");
        writeVpnLog("🏢 OFFICE A GATEWAY: WARNING: private IP packet egressed unprotected to public WAN!", "warn");
    }
    
    setTimeout(() => {
        packet.style.transition = 'left 0.8s ease-in-out, opacity 0.3s';
        packet.style.left = '85%';
    }, 50);
    
    // Middle WAN check
    setTimeout(() => {
        if (vpnTunnelActive) {
            writeVpnLog("☁ PUBLIC WAN: Routing encrypted payload across public router hops.", "system");
            writeVpnLog("☁ PUBLIC WAN: Interceptor read: [ESP HEADER SPI: 0xA791FE] Original Private IPs & payload fully encrypted!", "inbound");
        } else {
            writeVpnLog("☁ PUBLIC WAN: Plaintext packet routing exposed across the public network path!", "system");
            
            // Hacker flash warning
            const hackerCloud = document.getElementById('vpn-hacker-cloud');
            hackerCloud.style.filter = "drop-shadow(0 0 12px var(--neon-pink))";
            document.getElementById('vpn-hacker-icon').textContent = "💀";
            document.getElementById('vpn-hacker-lbl').className = "text-pink font-mono";
            
            writeVpnLog("💀 WAN SNIFFER: Captured unencrypted payload! Src: 192.168.1.10 -> Dst: 192.168.2.50. Data: 'password=admin123'", "warn");
            
            setTimeout(() => {
                hackerCloud.style.filter = "none";
                document.getElementById('vpn-hacker-icon').textContent = "☁";
                document.getElementById('vpn-hacker-lbl').className = "text-muted font-mono";
            }, 1200);
        }
    }, 400);
    
    // End Office B arrival
    setTimeout(() => {
        packet.style.opacity = '0';
        
        if (vpnTunnelActive) {
            writeVpnLog("🏢 OFFICE B GATEWAY: Received secure ESP packet on virtual interface Tunnel0.", "inbound");
            writeVpnLog("🏢 OFFICE B GATEWAY: Decapsulated ESP envelope, verified HMAC signature, and routed to private LAN B.", "inbound");
            writeVpnLog("🟢 SUCCESS: LAN-to-LAN secure delivery complete. Target 192.168.2.50 reached safely.", "inbound");
        } else {
            writeVpnLog("🏢 OFFICE B GATEWAY: Received plaintext packet on WAN physical interface (FastEthernet0/1).", "system");
            writeVpnLog("⚠️ SECURITY WARNING: Local router logged unencrypted inbound transmission of private subnet traffic!", "warn");
        }
        
        vpnSimRunning = false;
    }, 900);
}

function resetVpn() {
    vpnTunnelActive = false;
    vpnSimRunning = false;
    b2bPortForwardState = 0;
    
    const tube = document.getElementById('vpn-tunnel-tube');
    const badge = document.getElementById('vpn-state-badge');
    const btnVpn = document.getElementById('btn-vpn-tunnel');
    const packet = document.getElementById('vpn-packet');
    const syslog = document.getElementById('vpn-syslog');
    
    tube.style.opacity = '0';
    tube.classList.remove('vpn-tunnel-active');
    
    badge.textContent = 'NO TUNNEL';
    badge.style.background = 'rgba(255, 0, 127, 0.1)';
    badge.style.color = 'var(--neon-pink)';
    badge.style.borderColor = 'rgba(255, 0, 127, 0.25)';
    
    packet.style.opacity = '0';
    packet.style.left = '12%';
    
    btnVpn.disabled = false;
    syslog.innerHTML = '<div class="terminal-line text-muted">// Site-to-Site VPN state reset. Click "Initiate VPN Tunnel" to start...</div>';
}

function simulateB2BPortForward() {
    if (vpnSimRunning) return;
    vpnSimRunning = true;
    
    const packet = document.getElementById('vpn-packet');
    const syslog = document.getElementById('vpn-syslog');
    
    syslog.innerHTML = '';
    
    // Cycle the states: 1 = Whitelisted Partner, 2 = Rogue WAN Scanner
    if (b2bPortForwardState === 1) {
        b2bPortForwardState = 2;
    } else {
        b2bPortForwardState = 1;
    }
    
    // Initialize packet dot starting from Company B (Office B side, right side)
    packet.style.transition = 'none';
    packet.style.left = '85%';
    packet.style.opacity = '1';
    
    if (b2bPortForwardState === 1) {
        packet.style.background = 'var(--neon-cyan)';
        packet.style.boxShadow = '0 0 10px var(--neon-cyan)';
        writeVpnLog("🔌 B2B CONNECTION: Partner Firm B (IP: 98.137.11.22) initiates API query to Company A WAN IP 203.0.113.10:8080...", "outbound");
    } else {
        packet.style.background = 'var(--neon-pink)';
        packet.style.boxShadow = '0 0 10px var(--neon-pink)';
        writeVpnLog("🚨 WAN PORT SCAN: External Host (IP: 185.220.101.5) scan probe on forwarded port 203.0.113.10:8080...", "warn");
    }
    
    // 1. Move to the center (Public WAN / Edge Firewall)
    setTimeout(() => {
        packet.style.transition = 'left 0.6s ease-in-out, opacity 0.3s';
        packet.style.left = '48%';
    }, 50);
    
    // 2. Arrives at Edge Firewall
    setTimeout(() => {
        if (b2bPortForwardState === 1) {
            writeVpnLog("🛡️ EDGE FIREWALL: Packet source 98.137.11.22 matches B2B Whitelist Access Control List (ACL) permit rule.", "system");
            writeVpnLog("🛡️ EDGE FIREWALL: Applying DNAT: Public 203.0.113.10:8080 ➔ Internal API Server 192.168.1.100:80.", "system");
            
            // Move packet to the internal Office A LAN (left side)
            setTimeout(() => {
                packet.style.transition = 'left 0.6s ease-in-out, opacity 0.3s';
                packet.style.left = '12%';
            }, 50);
            
            // 3. Arrives at internal server
            setTimeout(() => {
                packet.style.opacity = '0';
                writeVpnLog("🟢 SUCCESS: Allowed B2B transmission complete. Internal API server responded: HTTP 200 OK.", "inbound");
                vpnSimRunning = false;
            }, 650);
            
        } else {
            writeVpnLog("🛡️ EDGE FIREWALL: Security Threat! Source IP 185.220.101.5 is NOT in B2B ACL whitelist.", "warn");
            writeVpnLog("🛡️ EDGE FIREWALL: Packet dropped instantly. Access to internal 192.168.1.0/24 subnet blocked!", "warn");
            
            // Drop packet immediately
            packet.style.opacity = '0';
            
            // Flash the WAN/Hacker cloud to alert red
            const hackerCloud = document.getElementById('vpn-hacker-cloud');
            hackerCloud.style.filter = "drop-shadow(0 0 15px var(--neon-pink))";
            const originalIcon = document.getElementById('vpn-hacker-icon').textContent;
            const originalClass = document.getElementById('vpn-hacker-lbl').className;
            
            document.getElementById('vpn-hacker-icon').textContent = "💀";
            document.getElementById('vpn-hacker-lbl').className = "text-pink font-mono";
            
            writeVpnLog("💀 THREAT LOG: Unauthorized intrusion attempt on TCP/8080 flagged and mitigated.", "warn");
            
            setTimeout(() => {
                hackerCloud.style.filter = "none";
                document.getElementById('vpn-hacker-icon').textContent = originalIcon;
                document.getElementById('vpn-hacker-lbl').className = originalClass;
                vpnSimRunning = false;
            }, 1200);
        }
    }, 650);
}

function writeVpnLog(text, className) {
    const syslog = document.getElementById('vpn-syslog');
    if (!syslog) return;
    
    if (syslog.children.length === 1 && syslog.children[0].classList.contains('text-muted')) {
        syslog.innerHTML = '';
    }
    
    if (text === "") {
        syslog.innerHTML = '';
        return;
    }
    
    const div = document.createElement('div');
    div.className = 'terminal-line';
    if (className) div.classList.add(className);
    
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:${now.getSeconds().toString().padStart(2,'0')}`;
    
    div.innerHTML = `<span class="text-muted">[${timeStr}]</span> ${text}`;
    syslog.appendChild(div);
    syslog.scrollTop = syslog.scrollHeight;
}

/* ==========================================
   ENTERPRISE LOCAL SERVERS SIMULATOR
   ========================================== */
const serverProfiles = {
    client: {
        title: "💻 LAN Client Device",
        port: "TCP/53401 (Ephemeral Source)",
        layer: "Layer 7 / Application (Host)",
        desc: "A local corporate workstation (e.g. employee Laptop) operating on the private subnet (192.168.1.10). Initiates outbound transactional requests targeting enterprise applications.",
        safety: "🔒 Protected inside the local perimeter firewall. Relies on NAT/PAT to traverse to external networks."
    },
    proxy: {
        title: "🔄 Reverse Proxy Server (e.g., NGINX / HAProxy)",
        port: "TCP/443 (HTTPS Inbound)",
        layer: "Layer 7 / Application Intermediary",
        desc: "Sits at the edge DMZ boundary. Receives raw client HTTPS requests, terminates TLS encryption, acts as a web firewall to filter SQLi/XSS, and routes sanitized headers to internal application services.",
        safety: "⚡ Crucial for server shielding. Prevents direct internet visibility of corporate databases and backend apps."
    },
    app: {
        title: "⚙️ Web Application Server (e.g., Node.js / Spring)",
        port: "TCP/8080 (Private Inbound Service)",
        layer: "Layer 7 / Core Business Logic",
        desc: "Runs the compiled backend code executing business controllers. Receives HTTP/REST payloads forwarded by the Proxy, executes authentication verification, and queries the database server.",
        safety: "🔒 Bound to secure private networks. Firewalls explicitly prevent direct incoming WAN client packets from accessing port 8080."
    },
    db: {
        title: "🗄️ Secure Database Server (e.g., MySQL / PostgreSQL)",
        port: "TCP/3306 (MySQL Inbound)",
        layer: "Layer 7 / Structured Data Storage",
        desc: "Stores business assets, transactional records, and user schemas. Resolves structured SQL SELECT, INSERT, or UPDATE statements issued exclusively by whitelisted Application Servers.",
        safety: "🚨 Ultimate Security Lockdown: Listening interface is strictly bound to localhost (127.0.0.1) or private IP boundaries, isolated via VLANs, and completely inaccessible from the outside web."
    }
};

let activeServerRole = null;
let serverSimRunning = false;

function selectServerRole(role) {
    if (serverSimRunning) return;
    
    activeServerRole = role;
    
    // Clear active classes from all visual nodes
    const nodes = ['client', 'proxy', 'app', 'db'];
    nodes.forEach(n => {
        const el = document.getElementById(`sim-srv-${n}`);
        if (el) {
            el.className = 'server-node-unit';
        }
    });

    // Add active class to current
    const activeEl = document.getElementById(`sim-srv-${role}`);
    if (activeEl) {
        activeEl.classList.add(`active-${role}`);
    }

    const profile = serverProfiles[role];
    const panel = document.getElementById('server-profile-panel');
    if (profile && panel) {
        panel.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--border-color); padding-bottom:0.3rem; margin-bottom:0.5rem;">
                <strong style="color:var(--neon-cyan);">${profile.title}</strong>
                <span class="badge badge-purple" style="font-size:0.65rem;">${profile.layer}</span>
            </div>
            <div style="margin-bottom:0.3rem;"><strong>Listening Port:</strong> <span class="text-cyan font-mono">${profile.port}</span></div>
            <p style="font-size:0.75rem; color:var(--color-text-body); margin-bottom:0.4rem; line-height:1.4;">${profile.desc}</p>
            <div style="font-size:0.7rem; color:var(--color-text-muted); font-style:italic;"><strong>Security Boundary:</strong> ${profile.safety}</div>
        `;
    }
}

function writeServerLog(text, className) {
    const syslog = document.getElementById('server-syslog');
    if (!syslog) return;
    
    if (syslog.children.length === 1 && syslog.children[0].classList.contains('text-muted')) {
        syslog.innerHTML = '';
    }
    
    const div = document.createElement('div');
    div.className = 'terminal-line';
    if (className) div.classList.add(className);
    
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:${now.getSeconds().toString().padStart(2,'0')}`;
    
    div.innerHTML = `<span class="text-muted">[${timeStr}]</span> ${text}`;
    syslog.appendChild(div);
    syslog.scrollTop = syslog.scrollHeight;
}

function resetServerSim() {
    if (serverSimRunning) return;
    
    const particle = document.getElementById('server-flow-particle');
    if (particle) {
        particle.style.opacity = '0';
        particle.style.left = '8%';
    }
    
    const badge = document.getElementById('server-sim-state');
    if (badge) {
        badge.textContent = "READY";
        badge.className = "badge badge-cyan";
    }
    
    const syslog = document.getElementById('server-syslog');
    if (syslog) {
        syslog.innerHTML = '<div class="terminal-line text-muted">// Server console ready. Select a node or trigger the request simulator above...</div>';
    }
}

function runServerSimFlow() {
    if (serverSimRunning) return;
    serverSimRunning = true;
    
    const particle = document.getElementById('server-flow-particle');
    const badge = document.getElementById('server-sim-state');
    
    if (badge) {
        badge.textContent = "TRANSACTING";
        badge.className = "badge badge-purple";
    }
    
    const syslog = document.getElementById('server-syslog');
    if (syslog) syslog.innerHTML = "";
    
    writeServerLog("⚡ SIM ENGINE: Initializing 3-Tier transaction flow...", "system");
    
    if (particle) {
        particle.style.left = '8%';
        particle.style.opacity = '1';
        particle.style.background = 'var(--neon-cyan)';
        particle.style.boxShadow = '0 0 10px var(--neon-cyan)';
    }

    // Step 1: Client to Proxy (Ingress HTTPS Request)
    setTimeout(() => {
        writeServerLog("💻 Client initiates encrypted HTTPS GET request for api/inventory/items.", "outbound");
        writeServerLog("📡 Transmission Layer: Encapsulating TCP source port 53401 ➔ target destination proxy port 443.", "");
        
        if (particle) {
            particle.style.left = '35%';
            particle.style.background = 'var(--neon-purple)';
            particle.style.boxShadow = '0 0 10px var(--neon-purple)';
        }
        
        selectServerRole('proxy');
        
        // Step 2: Proxy to App Server (Reverse proxy forwarding)
        setTimeout(() => {
            writeServerLog("🔄 Reverse Proxy intercepts packet on port 443. Offloading TLS certificates...", "info");
            writeServerLog("🛡 Proxy inspects HTTP headers for malformed injection scripts. (PASSED)", "success");
            writeServerLog("🔄 Rewriting proxy headers. Forwarding request downstream to internal App Server at 192.168.1.15:8080...", "info");
            
            if (particle) {
                particle.style.left = '64%';
                particle.style.background = 'var(--neon-emerald)';
                particle.style.boxShadow = '0 0 10px var(--neon-emerald)';
            }
            
            selectServerRole('app');
            
            // Step 3: App Server to DB Server (Structured Query)
            setTimeout(() => {
                writeServerLog("⚙️ Application Server parsing request on TCP port 8080. Executing InventoryController logic.", "");
                writeServerLog("⚙️ Mapping database query connection instance. Requesting SELECT query on secure storage tier...", "info");
                
                if (particle) {
                    particle.style.left = '92%';
                    particle.style.background = 'var(--neon-pink)';
                    particle.style.boxShadow = '0 0 10px var(--neon-pink)';
                }
                
                selectServerRole('db');
                
                // Step 4: DB returns query response to App Server
                setTimeout(() => {
                    writeServerLog("🗄️ Database Server received query on port 3306. Verifying connection handshake... Whitelisted IP confirmed.", "success");
                    writeServerLog("🗄️ Fetching structured records. MySQL query executed: returns [73 items] matching bounds.", "success");
                    
                    if (particle) {
                        particle.style.left = '64%';
                        particle.style.background = 'var(--neon-emerald)';
                        particle.style.boxShadow = '0 0 10px var(--neon-emerald)';
                    }
                    
                    selectServerRole('app');
                    
                    // Step 5: App Server compiles page, returns response to Proxy
                    setTimeout(() => {
                        writeServerLog("⚙️ App Server maps DB result table to JSON database array. Compiling response packet.", "");
                        writeServerLog("⚙️ Core computation finished. Returning HTTP 200 payload back to edge Reverse Proxy...", "success");
                        
                        if (particle) {
                            particle.style.left = '35%';
                            particle.style.background = 'var(--neon-purple)';
                            particle.style.boxShadow = '0 0 10px var(--neon-purple)';
                        }
                        
                        selectServerRole('proxy');
                        
                        // Step 6: Proxy returns payload to Client
                        setTimeout(() => {
                            writeServerLog("🔄 Reverse Proxy receives raw server response. Packaging data into GZIP compression.", "info");
                            writeServerLog("🔄 Encrypting payload with TLS session key. Routing secure response packet back to Client client port 53401.", "info");
                            
                            if (particle) {
                                particle.style.left = '8%';
                                particle.style.background = 'var(--neon-cyan)';
                                particle.style.boxShadow = '0 0 10px var(--neon-cyan)';
                            }
                            
                            selectServerRole('client');
                            
                            setTimeout(() => {
                                writeServerLog("💻 Client Laptop receives HTTP 200 response payload successfully in 14ms! Dynamic data rendered on page.", "success");
                                writeServerLog("🎉 Transaction complete! All 3 tiers communicated cleanly.", "system");
                                
                                if (badge) {
                                    badge.textContent = "SUCCESS";
                                    badge.className = "badge badge-success";
                                }
                                
                                if (particle) particle.style.opacity = '0';
                                serverSimRunning = false;
                            }, 500);
                            
                        }, 700);
                        
                    }, 700);
                    
                }, 800);
                
            }, 750);
            
        }, 750);
        
    }, 700);
}

/* ==========================================
   09. TYPES OF LOCAL SERVERS SIMULATOR
   ========================================== */
let activeServerType = 'web';

const localServerProfiles = {
    web: {
        name: "Web Server & Hypervisor",
        software: "Nginx / Apache / Tomcat / Envoy / PVE",
        port: "80 / 443 / 8006",
        protocol: "TCP",
        desc: "Web servers receive requests from browsers and send web pages back. Standard engines include <strong>Nginx</strong> (high-performance web server & reverse proxy), <strong>Apache HTTPD</strong> (traditional web server), <strong>Apache Tomcat</strong> (Java application server), and <strong>Envoy Proxy</strong> (modern cloud-native proxy/load balancer). They serve static web assets (<code>index.html</code>, <code>style.css</code>, <code>app.js</code>, <code>logo.png</code>) to users over reliable <strong>TCP (Transmission Control Protocol)</strong>, listening on default ports <strong>80 (HTTP)</strong> and <strong>443 (HTTPS)</strong>.<br/><br/>This category also includes hypervisors like <strong>Proxmox VE (PVE)</strong>, which allows you to run multiple virtual machines or LXC containers on a single physical server using a web interface at <code>https://SERVER-IP:8006</code>. Virtual networks inside PVE utilize bridge networks like <strong>vmbr0</strong> (acting as a virtual switch) so that each VM gets its own IP directly on the LAN.<br/><br/><strong>vmbr0 Linux Bridge VM Architecture:</strong><pre style='background:rgba(15,23,42,0.05); border:1px solid rgba(15,23,42,0.1); padding:0.8rem; border-radius:8px; font-family:var(--font-mono); font-size:0.75rem; margin-top:0.5rem; line-height:1.3;'>Proxmox Host (Physical Server IP: 192.168.1.10)\n│\n├── VM1 (Ubuntu 22.04) → 192.168.1.101 (Gateway: 192.168.1.1, DNS: 8.8.8.8)\n├── VM2 (Windows 11)   → 192.168.1.102 (Gateway: 192.168.1.1, DNS: 8.8.8.8)\n└── VM3 (Kali Linux)   → 192.168.1.103 (Gateway: 192.168.1.1, DNS: 8.8.8.8)</pre><img src=\"proxmox_bridge_network.png\" alt=\"Proxmox Linux Bridge vmbr0 Network Topology\" style=\"width:100%; max-width:650px; border-radius:10px; margin-top:1.2rem; border:1px solid rgba(15,23,42,0.1); box-shadow:0 4px 12px rgba(0,0,0,0.05); display:block;\" />",
        configTips: "Configurations reside in <code>/etc/nginx/nginx.conf</code>, <code>/etc/apache2/apache2.conf</code>, or <code>/etc/envoy/envoy.yaml</code>. Validate syntax using <code>nginx -t</code>, <code>apachectl configtest</code>, or <code>envoy --mode validate -c ...</code>, and reload via <code>systemctl reload [service]</code>.",
        defaultCliHint: "Type 'ss -tulpn', 'nginx -t', 'qm list', or 'ip addr show vmbr0'...",
        presets: [
            { label: "🌐 GET /index.html", cmd: "GET /index.html" },
            { label: "🔌 ss -tulpn (Listening Ports)", cmd: "ss -tulpn" },
            { label: "🖥️ qm list (Proxmox VMs)", cmd: "qm list" },
            { label: "🌉 Check Bridge (vmbr0)", cmd: "ip addr show vmbr0" },
            { label: "🛠️ nginx -t (Test Nginx)", cmd: "nginx -t" },
            { label: "📊 Nginx vs Envoy", cmd: "nginx-vs-envoy" }
        ]
    },
    db: {
        name: "Database Server",
        software: "PostgreSQL Daemon",
        port: "5432",
        protocol: "TCP",
        desc: "Database servers store and retrieve highly structured data. PostgreSQL uses ACID-compliant relational tables linked by foreign keys, listening for clients on TCP port 5432.",
        configTips: "Configuration is found in <code>/etc/postgresql/postgresql.conf</code>. Listen addresses must be whitelisted, and client access is restricted via <code>pg_hba.conf</code>.",
        defaultCliHint: "Type 'SELECT * FROM users;' or 'SELECT * FROM logs;'...",
        presets: [
            { label: "🗄️ Query Users Table", cmd: "SELECT * FROM users;" },
            { label: "🛡️ SQL Database Health", cmd: "SELECT pg_is_in_recovery();" },
            { label: "❌ Malformed SQL Query", cmd: "SELECT * FROM non_existent;" }
        ]
    },
    app: {
        name: "Application Server",
        software: "Node.js Express Runner",
        port: "3000",
        protocol: "TCP",
        desc: "Application servers run the server-side logic and connect the frontend Web server with the backend Database. Express or Django runs server-side engines, often binding to TCP port 3000, 8000, or 8080.",
        configTips: "Apps are executed using managers like <code>PM2</code> to keep them alive. Reverse proxies like <code>Nginx</code> are typically set up in front to handle SSL and static files.",
        defaultCliHint: "Type 'POST /api/login' or 'GET /api/users'...",
        presets: [
            { label: "⚙️ POST /api/login", cmd: "POST /api/login" },
            { label: "📡 GET /api/v1/health", cmd: "GET /api/v1/health" },
            { label: "🔑 Refresh JWT Token", cmd: "POST /api/token/refresh" }
        ]
    },
    dhcp: {
        name: "DHCP Server",
        software: "dnsmasq / ISC DHCPD",
        port: "67 / 68",
        protocol: "UDP",
        desc: "DHCP servers dynamically assign IP addresses, DNS hosts, default gateways, and network settings to unconfigured machines. The server listens on UDP port 67 and leases configuration settings automatically.",
        configTips: "The subnet lease range, lease durations, static MAC reservations, and default router/DNS details are configured in <code>/etc/dnsmasq.conf</code>.",
        defaultCliHint: "Type 'dhcp-lease' or 'ipconfig /renew'...",
        presets: [
            { label: "💾 Simulate IP Lease (DORA)", cmd: "dhcp-lease" },
            { label: "📡 ipconfig /renew", cmd: "ipconfig /renew" },
            { label: "📋 Show Active DHCP Leases", cmd: "show dhcp-leases" }
        ]
    },
    dns: {
        name: "DNS Server",
        software: "BIND9 Name Server",
        port: "53",
        protocol: "UDP / TCP",
        desc: "DNS servers translate human-readable hostnames to IP addresses. Standard lookups use UDP port 53 for speed, while zone transfers rely on TCP port 53.",
        configTips: "Zones are configured in <code>/etc/bind/named.conf.local</code> with <code>A</code>, <code>MX</code>, <code>CNAME</code>, and <code>PTR</code> record parameters.",
        defaultCliHint: "Type 'dig google.com' or 'dig mail.corp.lan MX'...",
        presets: [
            { label: "🌍 dig google.com A", cmd: "dig google.com A" },
            { label: "📧 dig corp.lan MX", cmd: "dig corp.lan MX" },
            { label: "🎯 Reverse lookup PTR", cmd: "dig -x 192.168.1.1" }
        ]
    },
    proxy: {
        name: "Proxy / Load Balancer",
        software: "HAProxy / Squid Proxy",
        port: "8080",
        protocol: "TCP",
        desc: "A proxy server acts as an intermediary. Reverse proxies (HAProxy/Nginx) distribute traffic to upstream servers, whereas forward proxies (Squid) filter and cache client outbound internet requests on TCP port 8080.",
        configTips: "Load balancing strategies (round-robin, leastconn) and whitelisted client access parameters are defined in <code>/etc/haproxy/haproxy.cfg</code>.",
        defaultCliHint: "Type 'balance' or 'check-upstreams'...",
        presets: [
            { label: "⇆ Balance Outbound Flow", cmd: "balance" },
            { label: "📋 Check Server Pool Health", cmd: "check-upstreams" },
            { label: "❌ Block Unsecured Domain", cmd: "GET http://malicious.com" },
            { label: "📊 Nginx vs Envoy Comparison", cmd: "nginx-vs-envoy" }
        ]
    },
    file: {
        name: "File Server / NAS",
        software: "Samba (SMB Server)",
        port: "445 / 139",
        protocol: "TCP",
        desc: "File servers share hard disk space and directories across the network. Samba runs the Server Message Block (SMB) protocol over TCP port 445, enabling Windows and Linux cross-platform file transfers.",
        configTips: "Share pathways, read/write user permissions, public access levels, and security modes are declared in <code>/etc/samba/smb.conf</code>.",
        defaultCliHint: "Type 'ls' or 'cd /shared' or 'mount smb'...",
        presets: [
            { label: "📁 mount //nas/shared", cmd: "mount smb" },
            { label: "📋 List Share Folders", cmd: "ls" },
            { label: "📝 Read file: system.log", cmd: "cat /shared/system.log" }
        ]
    },
    mail: {
        name: "Mail Server",
        software: "Postfix (SMTP) / Dovecot",
        port: "25 / 587 / 993",
        protocol: "TCP",
        desc: "Mail servers transfer emails between institutions. Postfix (SMTP) relays mail between servers on TCP port 25, while Dovecot manages local mailboxes using secure IMAP (port 993).",
        configTips: "Primary mail parameters, relay permissions, SSL certificates, and whitelisted spam networks are set in <code>/etc/postfix/main.cf</code>.",
        defaultCliHint: "Type 'sendmail user@domain.com' or 'fetchmail'...",
        presets: [
            { label: "📧 sendmail ceo@corp.lan", cmd: "sendmail ceo@corp.lan" },
            { label: "📋 Verify SPF & DKIM Records", cmd: "verify-dkim" },
            { label: "📨 IMAP Fetch mail.log", cmd: "fetchmail" }
        ]
    },
    auth: {
        name: "Directory Server",
        software: "Active Directory / OpenLDAP",
        port: "389 / 636 / 88",
        protocol: "TCP / UDP",
        desc: "Directory servers govern user identity and network security. Microsoft Active Directory runs LDAP services (port 389) and Kerberos (port 88) to authorize domain logins and network permissions centrally.",
        configTips: "LDAP directory paths use distinguished names (e.g. <code>cn=Admin,dc=corp,dc=lan</code>) configured via schema LDIF scripts.",
        defaultCliHint: "Type 'kinit user' or 'ldapsearch cn=admin'...",
        presets: [
            { label: "🔑 Kerberos Auth (kinit)", cmd: "kinit domain_admin" },
            { label: "🔎 LDAP Query Admin Group", cmd: "ldapsearch cn=admin" },
            { label: "❌ Block Bruteforce Attempt", cmd: "kinit hacker_brute" }
        ]
    }
};

function initServerSimulator() {
    // Select default 'web' server
    selectServer('web');

    // Register Enter key listener on CLI input
    const cliInput = document.getElementById('console-cli-input');
    if (cliInput) {
        cliInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                submitCliInput();
            }
        });
    }
}

function selectServer(type) {
    if (!localServerProfiles[type]) return;
    activeServerType = type;

    // Toggle active card styling
    const cards = document.querySelectorAll('.server-card');
    cards.forEach(card => {
        card.classList.remove('active');
    });

    const activeCard = document.getElementById(`server-card-${type}`);
    if (activeCard) {
        activeCard.classList.add('active');
    }

    // Load Profile details
    const profile = localServerProfiles[type];
    document.getElementById('srv-name').textContent = profile.name;
    document.getElementById('srv-badge-software').textContent = profile.software;
    document.getElementById('srv-badge-port').textContent = `Port ` + profile.port;
    document.getElementById('srv-badge-protocol').textContent = profile.protocol;
    document.getElementById('srv-desc').innerHTML = profile.desc;
    document.getElementById('srv-config-tips').innerHTML = profile.configTips;
    document.getElementById('terminal-server-title').textContent = profile.name + ` Shell (` + profile.software.split(' ')[0] + ` Daemon)`;
    document.getElementById('console-cli-input').placeholder = profile.defaultCliHint;

    // Load Preset Buttons
    const presetContainer = document.getElementById('srv-preset-buttons');
    presetContainer.innerHTML = '';
    
    profile.presets.forEach(p => {
        const btn = document.createElement('button');
        btn.className = 'preset-btn';
        btn.innerHTML = p.label;
        btn.onclick = () => {
            document.getElementById('console-cli-input').value = p.cmd;
            submitCliInput();
        };
        presetContainer.appendChild(btn);
    });

    // Reset console with a clean prompt
    const syslog = document.getElementById('srv-syslog');
    syslog.innerHTML = `<div class="terminal-line text-muted">// Connection established to ` + profile.name + `. Type 'help' or click presets.</div>`;
}

function submitCliInput() {
    const inputField = document.getElementById('console-cli-input');
    const cmd = inputField.value.trim();
    if (!cmd) return;

    inputField.value = '';
    writeSrvLog(`$ ` + cmd, 'cmd-input');
    
    setTimeout(() => {
        interpretServerCommand(cmd);
    }, 150);
}

function writeSrvLog(text, className) {
    const syslog = document.getElementById('srv-syslog');
    const div = document.createElement('div');
    div.className = 'terminal-line';
    if (className) div.classList.add(className);
    
    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2,'0') + `:` + now.getMinutes().toString().padStart(2,'0') + `:` + now.getSeconds().toString().padStart(2,'0');
    div.innerHTML = `<span class="text-muted">[` + timeStr + `]</span> ` + text;
    
    syslog.appendChild(div);
    syslog.scrollTop = syslog.scrollHeight;
}

function interpretServerCommand(cmd) {
    const cleanCmd = cmd.toLowerCase();
    const syslog = document.getElementById('srv-syslog');
    
    if (cleanCmd === 'help') {
        writeSrvLog(`Available standard operations for ` + localServerProfiles[activeServerType].name + `:`, 'cmd-info');
        localServerProfiles[activeServerType].presets.forEach(p => {
            writeSrvLog(` - ` + p.cmd + ` : (` + p.label.split(' ').slice(1).join(' ') + `)`, 'cmd-output');
        });
        writeSrvLog(` - help : Show this options menu`, 'cmd-output');
        return;
    }

    if (cleanCmd === 'nginx-vs-envoy' || cleanCmd.includes('envoy') && cleanCmd.includes('nginx') || cleanCmd === 'compare') {
        writeSrvLog(`Generating high-fidelity comparison matrix: Nginx vs. Envoy...`, 'cmd-info');
        writeSrvLog(`
======================================================================
                  PROXY COMPARISON MATRIX: NGINX VS ENVOY
======================================================================
Feature                   | Nginx                      | Envoy
--------------------------+----------------------------+--------------
Primary Purpose           | Web server + reverse proxy | Service proxy + API gateway
Static Files              | Excellent                  | Not designed for this
Web Hosting               | Excellent                  | Rarely used
Microservices             | Good                       | Excellent
Dynamic Service Discovery | Limited                    | Built-in
Load Balancing            | Yes                        | Advanced
Kubernetes Integration    | Good                       | Excellent
Service Mesh              | No                         | Yes (e.g., Istio)
Configuration             | Simpler                    | More complex
Performance               | Very high                  | Very high
----------------------------------------------------------------------`, 'cmd-success');

        writeSrvLog(`
[1] NGINX REVERSE PROXY FLOW (Traditional Era):
    Internet ➔ [ Nginx ] ➔ Web Application / PHP App (www.company.com)
    - Perfect for hosting websites, serving HTML/CSS/JS, and SSL termination.
    - Analogy: Reception Desk (directs visitor to correct office).`, 'cmd-info');

        writeSrvLog(`
[2] ENVOY PROXY / MESH FLOW (Cloud-Native Era):
    Internet ➔ [ Envoy Gateway ] ➔ [ User API / Order API / Payment API ]
    - Perfect for microservices, Kubernetes, Service Mesh, and advanced routing.
    - Analogy: Smart Traffic Controller (monitors traffic, retries, routes dynamically).`, 'cmd-purple');

        writeSrvLog(`
[3] COMMON ENTERPRISE SETUP (Unified Border):
    Internet ➔ [ Nginx (Public Web & SSL) ] ➔ [ Envoy (Internal Microservices Mesh) ]
    - Nginx handles ingress edge traffic and static file caches.
    - Envoy directs low-latency inter-service RPC queries on the backend.`, 'cmd-success');
        return;
    }

    if (handleGlobalDiagnosticCommands(cleanCmd, writeSrvLog)) {
        return;
    }

    switch(activeServerType) {
        case 'web':
            if (cleanCmd.startsWith('get /index.html') || cleanCmd === 'get /') {
                writeSrvLog(`HTTP GET Request received for /index.html`, 'cmd-info');
                writeSrvLog(`[Nginx Access] 192.168.1.10 - - "GET /index.html HTTP/1.1" 200 4392`, 'cmd-output');
                writeSrvLog(`HTTP/1.1 200 OK\nServer: nginx/1.24.0\nContent-Type: text/html\nContent-Length: 4392\nConnection: keep-alive\n\n&lt;html&gt;&lt;head&gt;&lt;title&gt;Local Server Index&lt;/title&gt;...`, 'cmd-success');
            } else if (cleanCmd.startsWith('get /admin')) {
                writeSrvLog(`HTTP GET Request received for secure /admin endpoint`, 'cmd-info');
                writeSrvLog(`[Nginx Access] 192.168.1.10 - - "GET /admin HTTP/1.1" 401 184`, 'cmd-warn');
                writeSrvLog(`HTTP/1.1 401 Unauthorized\nWWW-Authenticate: Basic realm="Secure Administration Area"\nContent-Length: 184\n\nError: Credentials must be whitelisted against LDAP Directory Server!`, 'cmd-error');
            } else if (cleanCmd === 'ss -tulpn' || cleanCmd === 'netstat -tulpn') {
                writeSrvLog(`Checking listening TCP/UDP sockets (ss -tulpn)...`, 'cmd-info');
                writeSrvLog(`Proto  Recv-Q  Send-Q  Local Address:Port      Peer Address:Port  State       Process`, 'cmd-output');
                writeSrvLog(`tcp    0       0       0.0.0.0:80              0.0.0.0:*          LISTEN      2190/nginx`, 'cmd-success');
                writeSrvLog(`tcp    0       0       0.0.0.0:443             0.0.0.0:*          LISTEN      2190/nginx`, 'cmd-success');
                writeSrvLog(`tcp    0       0       0.0.0.0:8080            0.0.0.0:*          LISTEN      2240/tomcat`, 'cmd-success');
                writeSrvLog(`tcp    0       0       0.0.0.0:8006            0.0.0.0:*          LISTEN      2500/pveproxy`, 'cmd-success');
                writeSrvLog(`[TCP INFO] Ports 80/443 (Nginx Web Server), 8080 (Tomcat Java App), 8006 (Proxmox VE Web UI) are active.`, 'cmd-success');
            } else if (cleanCmd === 'qm list' || cleanCmd === 'proxmox-vms') {
                writeSrvLog(`Querying active Proxmox VE hypervisor nodes (qm list)...`, 'cmd-info');
                writeSrvLog(`VMID   NAME             STATUS     MEM(MB)    BOOTDISK(GB) IP ADDRESS      OS TYPE\n101    ubuntu-vm        running    1024       20           192.168.1.101   Ubuntu 22.04\n102    windows-vm       running    2048       40           192.168.1.102   Windows 11\n103    kali-linux-vm    running    2048       30           192.168.1.103   Kali Linux`, 'cmd-success');
                writeSrvLog(`[PVE INFO] Hypervisor is running multiple independent OS partitions on a single physical host.`, 'cmd-success');
            } else if (cleanCmd === 'ip addr show vmbr0' || cleanCmd === 'ip addr' || cleanCmd.includes('vmbr0')) {
                writeSrvLog(`Checking PVE Virtual Bridge (vmbr0) configuration...`, 'cmd-info');
                writeSrvLog(`3: vmbr0: &lt;BROADCAST,MULTICAST,UP,LOWER_UP&gt; mtu 1500 qdisc noqueue state UP group default qlen 1000\n    link/ether 00:1a:2b:3c:4d:5e brd ff:ff:ff:ff:ff:ff\n    inet 192.168.1.10/24 brd 192.168.1.255 scope global vmbr0\n       valid_lft forever preferred_lft forever\n    inet6 fe80::21a:2bff:fe3c:4d5e/64 scope link \n       valid_lft forever preferred_lft forever`, 'cmd-output');
                writeSrvLog(`[BRIDGE INFO] vmbr0 acts as a virtual switch connecting VMs to the LAN.\nBenefits:\n  - Each VM gets a dedicated IP address directly on the LAN.\n  - Allows easy communication with other LAN and internet devices.`, 'cmd-success');
            } else if (cleanCmd === 'nginx -t') {
                writeSrvLog(`Testing configuration files in /etc/nginx/nginx.conf...`, 'cmd-info');
                writeSrvLog(`nginx: the configuration file /etc/nginx/nginx.conf syntax is ok\nnginx: configuration file /etc/nginx/nginx.conf test is successful`, 'cmd-success');
            } else if (cleanCmd === 'systemctl reload nginx') {
                writeSrvLog(`Reloading Nginx service configuration...`, 'cmd-info');
                writeSrvLog(`nginx.service reloaded successfully.`, 'cmd-success');
            } else if (cleanCmd === 'apachectl configtest') {
                writeSrvLog(`Testing Apache HTTPD configuration...`, 'cmd-info');
                writeSrvLog(`Syntax OK`, 'cmd-success');
            } else if (cleanCmd === 'systemctl reload apache2') {
                writeSrvLog(`Reloading Apache HTTPD service configuration...`, 'cmd-info');
                writeSrvLog(`apache2.service reloaded successfully.`, 'cmd-success');
            } else if (cleanCmd.includes('envoy') && (cleanCmd.includes('validate') || cleanCmd.includes('yaml'))) {
                writeSrvLog(`Validating Envoy Proxy configuration (/etc/envoy/envoy.yaml)...`, 'cmd-info');
                writeSrvLog(`configuration /etc/envoy/envoy.yaml vocabulary is valid\nEnvoy configuration validation successful`, 'cmd-success');
            } else if (cleanCmd === 'systemctl status nginx') {
                writeSrvLog(`● nginx.service - A high performance web server and a reverse proxy server`, 'cmd-output');
                writeSrvLog(`   Loaded: loaded (/lib/systemd/system/nginx.service; enabled; vendor preset: enabled)`, 'cmd-output');
                writeSrvLog(`   Active: active (running) since Sat 2026-05-23 11:27:01 UTC; 1h 43min ago`, 'cmd-success');
                writeSrvLog(`   Main PID: 2190 (nginx)`, 'cmd-output');
                writeSrvLog(`   Tasks: 2 (limit: 4915)`, 'cmd-output');
                writeSrvLog(`   CGroup: /system.slice/nginx.service\n           ├─2190 nginx: master process /usr/sbin/nginx\n           └─2191 nginx: worker process`, 'cmd-output');
            } else if (cleanCmd === 'systemctl status apache2') {
                writeSrvLog(`● apache2.service - The Apache HTTP Server`, 'cmd-output');
                writeSrvLog(`   Loaded: loaded (/lib/systemd/system/apache2.service; enabled; vendor preset: enabled)`, 'cmd-output');
                writeSrvLog(`   Active: active (running) since Sat 2026-05-23 11:27:01 UTC; 1h 43min ago`, 'cmd-success');
                writeSrvLog(`   Main PID: 2210 (apache2)`, 'cmd-output');
                writeSrvLog(`   Tasks: 55 (limit: 4915)`, 'cmd-output');
                writeSrvLog(`   CGroup: /system.slice/apache2.service\n           ├─2210 /usr/sbin/apache2 -k start\n           └─2211 /usr/sbin/apache2 -k start`, 'cmd-output');
            } else if (cleanCmd === 'systemctl status pveproxy') {
                writeSrvLog(`● pveproxy.service - PVE API Proxy Daemon`, 'cmd-output');
                writeSrvLog(`   Loaded: loaded (/lib/systemd/system/pveproxy.service; enabled; vendor preset: enabled)`, 'cmd-output');
                writeSrvLog(`   Active: active (running) since Sat 2026-05-23 11:25:00 UTC; 1h 45min ago`, 'cmd-success');
                writeSrvLog(`   Main PID: 2500 (pveproxy)`, 'cmd-output');
                writeSrvLog(`   Tasks: 4 (limit: 4915)`, 'cmd-output');
                writeSrvLog(`   CGroup: /system.slice/pveproxy.service\n           ├─2500 pveproxy worker\n           └─2501 pveproxy worker`, 'cmd-output');
            } else if (cleanCmd === 'systemctl status pvedaemon') {
                writeSrvLog(`● pvedaemon.service - PVE Daemon Service`, 'cmd-output');
                writeSrvLog(`   Loaded: loaded (/lib/systemd/system/pvedaemon.service; enabled; vendor preset: enabled)`, 'cmd-output');
                writeSrvLog(`   Active: active (running) since Sat 2026-05-23 11:25:00 UTC; 1h 45min ago`, 'cmd-success');
                writeSrvLog(`   Main PID: 2480 (pvedaemon)`, 'cmd-output');
                writeSrvLog(`   Tasks: 3 (limit: 4915)`, 'cmd-output');
                writeSrvLog(`   CGroup: /system.slice/pvedaemon.service\n           └─2480 pvedaemon`, 'cmd-output');
            } else if (cleanCmd.startsWith('systemctl status')) {
                // Default to Nginx
                writeSrvLog(`● nginx.service - A high performance web server and a reverse proxy server`, 'cmd-output');
                writeSrvLog(`   Loaded: loaded (/lib/systemd/system/nginx.service; enabled; vendor preset: enabled)`, 'cmd-output');
                writeSrvLog(`   Active: active (running) since Sat 2026-05-23 11:27:01 UTC; 1h 43min ago`, 'cmd-success');
                writeSrvLog(`   Main PID: 2190 (nginx)`, 'cmd-output');
                writeSrvLog(`   Tasks: 2 (limit: 4915)`, 'cmd-output');
                writeSrvLog(`   CGroup: /system.slice/nginx.service\n           ├─2190 nginx: master process /usr/sbin/nginx\n           └─2191 nginx: worker process`, 'cmd-output');
            } else {
                writeSrvLog(`Command ignored. Target endpoint or command "` + cmd + `" not recognized. Type 'help' for support.`, 'cmd-error');
            }
            break;

        case 'db':
            if (cleanCmd.includes('select * from users')) {
                writeSrvLog(`Executing PostgreSQL query: SELECT * FROM users;`, 'cmd-info');
                writeSrvLog(`id | username     | role          | active | last_login`, 'cmd-output');
                writeSrvLog(`---+--------------+---------------+--------+---------------------`, 'cmd-output');
                writeSrvLog(` 1 | root_admin   | sys_admin     | true   | 2026-05-23 09:12:11`, 'cmd-output');
                writeSrvLog(` 2 | manager_corp | billing_mgr   | true   | 2026-05-23 10:45:03`, 'cmd-output');
                writeSrvLog(` 3 | remote_iot   | camera_service| true   | 2026-05-23 06:12:00`, 'cmd-output');
                writeSrvLog(`(3 rows returned in 12ms)`, 'cmd-success');
            } else if (cleanCmd.includes('select pg_is_in_recovery()')) {
                writeSrvLog(`Executing DB engine checks...`, 'cmd-info');
                writeSrvLog(`pg_is_in_recovery\n------------------\n f`, 'cmd-output');
                writeSrvLog(`(1 row returned) - Master database cluster is in dynamic READ-WRITE mode.`, 'cmd-success');
            } else if (cleanCmd.startsWith('select')) {
                writeSrvLog(`PostgreSQL database raised an exception:`, 'cmd-info');
                writeSrvLog(`ERROR:  relation "` + cmd.split(' ').slice(-1)[0].replace(';', '') + `" does not exist at character 15\nLINE 1: SELECT * FROM ` + cmd.split(' ').slice(-1)[0] + `\n                      ^`, 'cmd-error');
            } else {
                writeSrvLog(`PostgreSQL query error. Use whitelisted SQL syntax (e.g. SELECT * FROM users;).`, 'cmd-error');
            }
            break;

        case 'app':
            if (cleanCmd.startsWith('post /api/login')) {
                writeSrvLog(`Egressing dynamic JSON parameters via payload...`, 'cmd-info');
                writeSrvLog(`--> POST /api/login  Content-Type: application/json`, 'cmd-output');
                writeSrvLog(`Express routing match: /api/login -> authService.validateUser()`, 'cmd-info');
                writeSrvLog(`LDAP query executed to 192.168.1.5 (Active Directory) -> SUCCESS`, 'cmd-success');
                writeSrvLog(`&lt;-- HTTP 200 OK\n{\n  "auth": true,\n  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",\n  "expires": "24h"\n}`, 'cmd-success');
            } else if (cleanCmd.startsWith('get /api/v1/health')) {
                writeSrvLog(`--> GET /api/v1/health`, 'cmd-output');
                writeSrvLog(`&lt;-- HTTP 200 OK\n{\n  "status": "UP",\n  "dbConnection": "CONNECTED",\n  "systemLoad": "0.12",\n  "uptime": "84302s"\n}`, 'cmd-success');
            } else if (cleanCmd.startsWith('post /api/token/refresh')) {
                writeSrvLog(`--> POST /api/token/refresh`, 'cmd-info');
                writeSrvLog(`Validating active JWT session structure... Approved.`, 'cmd-success');
                writeSrvLog(`&lt;-- HTTP 200 OK\n{\n  "status": "Refreshed",\n  "newToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.renewed..."\n}`, 'cmd-success');
            } else {
                writeSrvLog(`Express Router: endpoint "` + cmd + `" returned 404. Enter a whitelisted route.`, 'cmd-error');
            }
            break;

        case 'dhcp':
            if (cleanCmd === 'dhcp-lease') {
                writeSrvLog(`Initiating local DHCP Discovery loop...`, 'cmd-info');
                writeSrvLog(`1. [DISCOVER] Broadcast received from MAC B4:2E:99:A1:C8:D2.`, 'cmd-output');
                writeSrvLog(`2. [OFFER] dnsmasq offering lease 192.168.1.15 for 24h.`, 'cmd-info');
                writeSrvLog(`3. [REQUEST] Client requesting lease 192.168.1.15.`, 'cmd-output');
                writeSrvLog(`4. [ACKNOWLEDGE] Locking binding and logging to dynamic lease database.`, 'cmd-success');
                writeSrvLog(`New Lease: MAC B4:2E:99:A1:C8:D2 -> IP 192.168.1.15 (Usable range: .10 to .250)`, 'cmd-success');
            } else if (cleanCmd === 'ipconfig /renew') {
                writeSrvLog(`Renewing local socket configurations...`, 'cmd-info');
                writeSrvLog(`Verifying active lease binding with DHCP Gateway 192.168.1.1...`, 'cmd-output');
                writeSrvLog(`Confirmed! IP Lease configuration renewed dynamically.`, 'cmd-success');
                writeSrvLog(`IP: 192.168.1.10 | Gateway: 192.168.1.1 | Subnet: 255.255.255.0`, 'cmd-success');
            } else if (cleanCmd.includes('leases') || cleanCmd.includes('show')) {
                writeSrvLog(`Reading active DHCP leases from /var/lib/misc/dnsmasq.leases...`, 'cmd-info');
                writeSrvLog(`1771192800 B4:2E:99:A1:C8:D2 192.168.1.10 laptop-client *`, 'cmd-output');
                writeSrvLog(`1771192830 B4:2E:99:A1:C8:D3 192.168.1.11 workstation-pc2 *`, 'cmd-output');
                writeSrvLog(`1771192990 70:EE:50:BC:88:9F 192.168.1.50 local-cctv *`, 'cmd-output');
                writeSrvLog(`Total active leases: 3 (Lease pool availability: 238 IPs remaining)`, 'cmd-success');
            } else {
                writeSrvLog(`DHCP Daemon error. Type 'dhcp-lease' or 'ipconfig /renew' to negotiate.`, 'cmd-error');
            }
            break;

        case 'dns':
            if (cleanCmd.includes('google.com')) {
                writeSrvLog(`dig @192.168.1.5 google.com A +short`, 'cmd-info');
                writeSrvLog(`; <<>> DiG 9.18.1-1-Debian <<>> google.com A`, 'cmd-output');
                writeSrvLog(`;; ANSWER SECTION:\ngoogle.com.             300     IN      A       142.250.190.46`, 'cmd-success');
                writeSrvLog(`;; Query time: 4 msec\n;; SERVER: 192.168.1.5#53(192.168.1.5) (UDP)`, 'cmd-success');
            } else if (cleanCmd.includes('corp.lan') || cleanCmd.includes('mx')) {
                writeSrvLog(`dig @192.168.1.5 corp.lan MX`, 'cmd-info');
                writeSrvLog(`;; ANSWER SECTION:\ncorp.lan.               3600    IN      MX      10 mail.corp.lan.`, 'cmd-success');
                writeSrvLog(`;; ADDITIONAL SECTION:\nmail.corp.lan.          3600    IN      A       192.168.1.5`, 'cmd-success');
                writeSrvLog(`;; Query time: 1 msec`, 'cmd-success');
            } else if (cleanCmd.includes('-x')) {
                writeSrvLog(`Performing reverse IP lookups...`, 'cmd-info');
                writeSrvLog(`;; ANSWER SECTION:\n1.1.168.192.in-addr.arpa. 3600  IN      PTR     gateway.corp.lan.`, 'cmd-success');
            } else {
                writeSrvLog(`DNS Query failed: NXDOMAIN. Target domain "` + cmd + `" could not be resolved.`, 'cmd-error');
            }
            break;

        case 'proxy':
            if (cleanCmd === 'balance') {
                writeSrvLog(`Egressing balanced dynamic forward HTTP proxy checks...`, 'cmd-info');
                writeSrvLog(`Incoming HTTP GET request on public port 80...`, 'cmd-output');
                writeSrvLog(`HAProxy distributes connection using ROUND-ROBIN mapping:`, 'cmd-info');
                writeSrvLog(` -> Route: WAN Egress ➔ Balanced Node Web-01 (192.168.1.10) [ACTIVE]`, 'cmd-success');
                writeSrvLog(` -> Route: WAN Egress ➔ Balanced Node Web-02 (192.168.1.11) [ACTIVE]`, 'cmd-success');
                writeSrvLog(`HAProxy Session Handshake completed successfully.`, 'cmd-success');
            } else if (cleanCmd.includes('check-upstreams') || cleanCmd.includes('pool')) {
                writeSrvLog(`Verifying active backend upstreams health parameters...`, 'cmd-info');
                writeSrvLog(`Backend Pool: web_servers_pool`, 'cmd-output');
                writeSrvLog(` - Node Web-01 (192.168.1.10:80): UP (Health Check Passed - HTTP 200)`, 'cmd-success');
                writeSrvLog(` - Node Web-02 (192.168.1.11:80): UP (Health Check Passed - HTTP 200)`, 'cmd-success');
                writeSrvLog(` - Node Web-03 (192.168.1.12:80): DOWN (Connection Refused - Port Unreachable)`, 'cmd-error');
            } else if (cleanCmd.includes('malicious.com')) {
                writeSrvLog(`Outbound connection request blocked by Proxy ACL policy:`, 'cmd-info');
                writeSrvLog(`GET http://malicious.com HTTP/1.1 -> Match rule "blacklist_malware"`, 'cmd-warn');
                writeSrvLog(`HTTP 403 Forbidden\nContent-Type: text/plain\n\nAccess Blocked: The outbound request violates corporate web usage policies. Event logged!`, 'cmd-error');
            } else {
                writeSrvLog(`Proxy server parsing error. Try whitelisted instructions 'balance' or 'check-upstreams'.`, 'cmd-error');
            }
            break;

        case 'file':
            if (cleanCmd.startsWith('mount')) {
                writeSrvLog(`Establishing SMB tree connect connection to //nas/shared...`, 'cmd-info');
                writeSrvLog(`Negotiating SMBv3 protocol session dialect parameters... Established.`, 'cmd-output');
                writeSrvLog(`Mount successful. Shared network disk mapped to local directory /mnt/nas.`, 'cmd-success');
            } else if (cleanCmd === 'ls') {
                writeSrvLog(`Listing shared directories on SMB network tree:`, 'cmd-info');
                writeSrvLog(`drwxr-xr-x  2 root  root  4096 May 23 10:20  documents/`, 'cmd-output');
                writeSrvLog(`drwxr-xr-x  3 admin root  4096 May 23 09:15  backups/`, 'cmd-output');
                writeSrvLog(`-rw-r--r--  1 root  root  1024 May 23 06:00  system.log`, 'cmd-success');
            } else if (cleanCmd.includes('cat') || cleanCmd.includes('system.log')) {
                writeSrvLog(`Reading shared log file contents from Samba partition:`, 'cmd-info');
                writeSrvLog(`[2026-05-23 06:00:01] INFO  System backup completed successfully.`, 'cmd-output');
                writeSrvLog(`[2026-05-23 07:15:10] WARN  Disk space usage exceeded 85% on volume pool.`, 'cmd-warn');
                writeSrvLog(`[2026-05-23 09:45:00] ERROR Database replication sync timeout on DB-02.`, 'cmd-error');
            } else {
                writeSrvLog(`SMB Share Error: Invalid command. Type 'mount smb' or 'ls' to navigate files.`, 'cmd-error');
            }
            break;

        case 'mail':
            if (cleanCmd.startsWith('sendmail')) {
                writeSrvLog(`Initializing SMTP connection relay protocol...`, 'cmd-info');
                writeSrvLog(`220 mail.corp.lan ESMTP Postfix (Debian/GNU)`, 'cmd-output');
                writeSrvLog(`EHLO laptop-client.corp.lan\n250-mail.corp.lan\n250-PIPELINING\n250 8BITMIME`, 'cmd-output');
                writeSrvLog(`MAIL FROM:&lt;laptop-user@corp.lan&gt;\n250 2.1.0 Ok`, 'cmd-output');
                writeSrvLog(`RCPT TO:&lt;ceo@corp.lan&gt;\n250 2.1.5 Ok`, 'cmd-output');
                writeSrvLog(`DATA\n354 End data with &lt;CR&gt;&lt;LF&gt;.&lt;CR&gt;&lt;LF&gt;`, 'cmd-output');
                writeSrvLog(`Subject: Corporate Network Security Upgrades\nBody: The Phase 9 Local Server sandbox is active.`, 'cmd-output');
                writeSrvLog(`.`, 'cmd-output');
                writeSrvLog(`250 2.0.0 Ok: queued as 7D8B93FA8D\n221 2.0.0 Bye`, 'cmd-success');
                writeSrvLog(`Email dispatched and queued successfully in Postfix relay engine.`, 'cmd-success');
            } else if (cleanCmd.includes('dkim') || cleanCmd.includes('verify')) {
                writeSrvLog(`Verifying outgoing SMTP transaction security certificates...`, 'cmd-info');
                writeSrvLog(`SPF Record Check: Pass (laptop-client IP whitelisted)`, 'cmd-success');
                writeSrvLog(`DKIM Signature: Valid (Signature body hash verified against DNS TXT record)`, 'cmd-success');
                writeSrvLog(`Security clearance confirmed. Recipient email will not mark as SPAM.`, 'cmd-success');
            } else if (cleanCmd === 'fetchmail') {
                writeSrvLog(`Dovecot IMAP Session initiated on secure port 993...`, 'cmd-info');
                writeSrvLog(`* OK [CAPABILITY IMAP4rev1 LITERAL+ SASL-IR] Dovecot ready.`, 'cmd-output');
                writeSrvLog(`Logging in with secure TLS credentials... Approved.`, 'cmd-success');
                writeSrvLog(`Fetching inbox headers... Found 1 unread message.`, 'cmd-info');
                writeSrvLog(`Message 1: FROM ceo@corp.lan "Re: Corporate Security Upgrades" [FETCHED]`, 'cmd-success');
            } else {
                writeSrvLog(`ESMTP Transport Error: Parse fail. Type 'sendmail user@domain.com' to relay.`, 'cmd-error');
            }
            break;

        case 'auth':
            if (cleanCmd.includes('domain_admin') || cleanCmd.includes('kinit')) {
                writeSrvLog(`Initiating Kerberos Domain authentication (kinit)...`, 'cmd-info');
                writeSrvLog(`Requesting Ticket-Granting Ticket (TGT) from KDC (Active Directory)...`, 'cmd-output');
                writeSrvLog(`Searching LDAP directories for user Principal: domain_admin@CORP.LAN`, 'cmd-info');
                writeSrvLog(`User authenticated. Kerberos Key Distribution Center (KDC) ticket issued.`, 'cmd-success');
                writeSrvLog(`Ticket Cache: FILE:/tmp/krb5cc_1000\nDefault Principal: domain_admin@CORP.LAN\nValid Starting: Sat May 23 11:45:00 2026\nExpires: Sat May 23 21:45:00 2026`, 'cmd-success');
            } else if (cleanCmd.includes('ldapsearch')) {
                writeSrvLog(`LDAP query binding as cn=admin,dc=corp,dc=lan...`, 'cmd-info');
                writeSrvLog(`Search Filter: (objectClass=domainAdminGroup)`, 'cmd-output');
                writeSrvLog(`# Extended LDIF\n# Filter: (objectClass=domainAdminGroup)\ndn: cn=administrators,ou=Groups,dc=corp,dc=lan\nobjectClass: top\nobjectClass: group\nmember: cn=domain_admin,ou=Users,dc=corp,dc=lan`, 'cmd-success');
                writeSrvLog(`LDAP search complete. Return code 0 (Success).`, 'cmd-success');
            } else if (cleanCmd.includes('hacker_brute')) {
                writeSrvLog(`Access violation caught by KDC security daemon:`, 'cmd-info');
                writeSrvLog(`Authentication failure for Principal: hacker_brute@CORP.LAN`, 'cmd-warn');
                writeSrvLog(`Security Alert: Account hacker_brute has been temporarily locked due to 5 consecutive invalid pre-authentication attempts! Event sent to NIDS log.`, 'cmd-error');
            } else {
                writeSrvLog(`AD/LDAP Authentication Error. Type 'kinit domain_admin' or 'ldapsearch cn=admin'.`, 'cmd-error');
            }
            break;

        default:
            writeSrvLog(`Command parsing error. Use Whitelisted presets.`, 'cmd-error');
    }
}

/* ==========================================
   10. LINUX TEXT EDITORS SANDBOX SIMULATOR
   ========================================== */
let activeEditorMode = 'bash'; // 'bash', 'nano', 'vim'
let activeEditorFile = '';     // 'hosts', 'nginx', 'interfaces', 'syslog'
let vimStateMode = 'command';  // 'command', 'insert', 'lastline'

// Persistent virtual file system for editing
const virtualFiles = {
    hosts: {
        path: "/etc/hosts",
        content: `127.0.0.1   localhost\n192.168.1.1   gateway.corp.lan\n192.168.1.10  proxmox-host\n192.168.1.101 ubuntu-vm\n192.168.1.102 windows-vm\n192.168.1.103 kali-linux-vm`
    },
    nginx: {
        path: "/etc/nginx/nginx.conf",
        content: `user nginx;\nworker_processes auto;\nerror_log /var/log/nginx/error.log;\npid /run/nginx.pid;\n\nevents {\n    worker_connections 1024;\n}\n\nhttp {\n    include /etc/nginx/mime.types;\n    default_type application/octet-stream;\n    sendfile on;\n    keepalive_timeout 65;\n\n    server {\n        listen 80;\n        server_name localhost;\n        location / {\n            root /usr/share/nginx/html;\n            index index.html index.htm;\n        }\n    }\n}`
    },
    interfaces: {
        path: "/etc/network/interfaces",
        content: `auto lo\niface lo inet loopback\n\nauto eth0\niface eth0 inet manual\n\nauto vmbr0\niface vmbr0 inet static\n    address 192.168.1.10/24\n    gateway 192.168.1.1\n    bridge-ports eth0\n    bridge-stp off\n    bridge-fd 0`
    },
    syslog: {
        path: "/var/log/syslog",
        content: `May 23 11:25:01 proxmox kernel: [0.000000] Linux version 6.2.0-26-generic\nMay 23 11:25:01 proxmox pveproxy[2500]: starting pveproxy worker\nMay 23 11:25:02 proxmox systemd[1]: Started nginx.service - high performance web server\nMay 23 11:27:01 proxmox dhcpd[1900]: DHCPREQUEST for 192.168.1.101 from b4:2e:99:a1:c8:d2 (ubuntu) via vmbr0\nMay 23 11:27:01 proxmox dhcpd[1900]: DHCPACK on 192.168.1.101 to b4:2e:99:a1:c8:d2 via vmbr0\nMay 23 11:45:03 proxmox sshd[3420]: Accepted publickey for root from 192.168.1.101 port 52304 ssh2`
    }
};

function initEditorSimulator() {
    const input = document.getElementById('editor-cli-input');
    if (input) {
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                submitEditorCli();
            }
        });
    }
    
    // Reset virtual terminal
    resetEditorTerminal();
}

function resetEditorTerminal() {
    activeEditorMode = 'bash';
    activeEditorFile = '';
    vimStateMode = 'command';
    
    const badge = document.getElementById('editor-active-badge');
    const title = document.getElementById('editor-terminal-title');
    const body = document.getElementById('editor-screen-body');
    const controls = document.getElementById('editor-interactive-controls');
    const inputBlock = document.getElementById('editor-shell-input-block');
    
    if (badge) badge.className = "badge badge-cyan";
    if (badge) badge.textContent = "Terminal Shell";
    if (title) title.textContent = "Linux bash shell";
    if (controls) controls.style.display = "none";
    if (inputBlock) inputBlock.style.display = "flex";
    
    if (body) {
        body.innerHTML = `
            <div class="terminal-line text-muted">// Linux terminal shell active. Type a command or select a preset file above!</div>
            <div class="terminal-line"><span class="text-cyan" style="font-weight:bold;">root@proxmox:~#</span> _</div>
        `;
        body.scrollTop = body.scrollHeight;
    }
}

function writeEditorLog(text, className) {
    const body = document.getElementById('editor-screen-body');
    if (!body) return;
    
    // Clear initial prompt if needed
    if (body.children.length === 1 && body.children[0].textContent.includes('ready')) {
        body.innerHTML = '';
    }
    
    const div = document.createElement('div');
    div.className = 'terminal-line';
    if (className) div.classList.add(className);
    
    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2,'0') + `:` + now.getMinutes().toString().padStart(2,'0') + `:` + now.getSeconds().toString().padStart(2,'0');
    div.innerHTML = `<span class="text-muted">[` + timeStr + `]</span> ` + text;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
}

function submitEditorCli() {
    const input = document.getElementById('editor-cli-input');
    const cmd = input.value.trim();
    if (!cmd) return;
    
    input.value = '';
    writeEditorLog(`$ ` + cmd, 'cmd-input');
    
    setTimeout(() => {
        interpretEditorCommand(cmd);
    }, 150);
}

function interpretEditorCommand(cmd) {
    const cleanCmd = cmd.toLowerCase();
    
    if (handleGlobalDiagnosticCommands(cleanCmd, writeEditorLog)) {
        return;
    }
    
    if (cleanCmd === 'clear') {
        const body = document.getElementById('editor-screen-body');
        if (body) body.innerHTML = `<div class="terminal-line"><span class="text-cyan" style="font-weight:bold;">root@proxmox:~#</span> _</div>`;
        return;
    }
    
    if (cleanCmd === 'help') {
        writeEditorLog(`Available editor commands:`, 'cmd-info');
        writeEditorLog(` - nano /etc/hosts : Open hosts config in Nano`, 'cmd-output');
        writeEditorLog(` - vim /etc/nginx/nginx.conf : Open Nginx config in Vim`, 'cmd-output');
        writeEditorLog(` - vim /etc/network/interfaces : Open Network config in Vim`, 'cmd-output');
        writeEditorLog(` - vim /var/log/syslog : Open syslog in Vim`, 'cmd-output');
        writeEditorLog(` - clear : Clear the terminal screen`, 'cmd-output');
        return;
    }
    
    // Check for vim commands
    if (cleanCmd.startsWith('vim ')) {
        const path = cmd.substring(4).trim();
        let matchKey = '';
        for (const key in virtualFiles) {
            if (virtualFiles[key].path === path || path.includes(key)) {
                matchKey = key;
                break;
            }
        }
        
        if (matchKey) {
            launchEditorSim(matchKey, 'vim');
        } else {
            writeEditorLog(`vim: File "${path}" not found in virtual sandbox file system.`, 'cmd-error');
        }
        return;
    }
    
    // Check for nano commands
    if (cleanCmd.startsWith('nano ')) {
        const path = cmd.substring(5).trim();
        let matchKey = '';
        for (const key in virtualFiles) {
            if (virtualFiles[key].path === path || path.includes(key)) {
                matchKey = key;
                break;
            }
        }
        
        if (matchKey) {
            launchEditorSim(matchKey, 'nano');
        } else {
            writeEditorLog(`nano: File "${path}" not found in virtual sandbox file system.`, 'cmd-error');
        }
        return;
    }
    
    writeEditorLog(`bash: command "${cmd}" not recognized. Click the presets above to practice terminal editors!`, 'cmd-error');
}

function launchEditorSim(fileKey, editorType) {
    if (!virtualFiles[fileKey]) return;
    
    activeEditorMode = editorType;
    activeEditorFile = fileKey;
    vimStateMode = 'command';
    
    const badge = document.getElementById('editor-active-badge');
    const title = document.getElementById('editor-terminal-title');
    const controls = document.getElementById('editor-interactive-controls');
    const inputBlock = document.getElementById('editor-shell-input-block');
    
    if (inputBlock) inputBlock.style.display = "none";
    if (controls) controls.style.display = "flex";
    
    if (editorType === 'nano') {
        if (badge) badge.className = "badge badge-success";
        if (badge) badge.textContent = "GNU Nano 6.2";
        if (title) title.textContent = "Nano editor - " + virtualFiles[fileKey].path;
        renderNanoView();
    } else {
        if (badge) badge.className = "badge badge-purple";
        if (badge) badge.textContent = "Vim 9.0";
        if (title) title.textContent = "Vim editor - " + virtualFiles[fileKey].path;
        renderVimView();
    }
}

function renderNanoView() {
    const body = document.getElementById('editor-screen-body');
    const controls = document.getElementById('editor-interactive-controls');
    const file = virtualFiles[activeEditorFile];
    
    if (!body || !file) return;
    
    body.innerHTML = `
        <div style="background:#475569; color:#fff; font-weight:bold; display:flex; justify-content:space-between; padding:0 0.5rem; margin-bottom:0.4rem; font-size:0.7rem;">
            <span>  GNU nano 6.2</span>
            <span>` + file.path + `</span>
            <span>Modified  </span>
        </div>
        <textarea id="nano-textarea" style="width:100%; height:150px; background:transparent; border:none; outline:none; color:#fff; font-family:var(--font-mono); font-size:0.72rem; resize:none; line-height:1.45; overflow-y:auto;">` + file.content + `</textarea>
        <div style="border-top:1px dashed rgba(255,255,255,0.15); padding-top:0.4rem; font-size:0.65rem; color:#94a3b8; display:grid; grid-template-columns: repeat(4, 1fr); gap:0.2rem; font-family:var(--font-mono); line-height:1.2; user-select:none;">
            <div><span style="background:#fff; color:#0f172a; font-weight:bold; padding:0 0.15rem; border-radius:2px; margin-right:0.2rem;">^G</span> Get Help</div>
            <div><span style="background:#fff; color:#0f172a; font-weight:bold; padding:0 0.15rem; border-radius:2px; margin-right:0.2rem;">^O</span> WriteOut</div>
            <div><span style="background:#fff; color:#0f172a; font-weight:bold; padding:0 0.15rem; border-radius:2px; margin-right:0.2rem;">^W</span> Where Is</div>
            <div><span style="background:#fff; color:#0f172a; font-weight:bold; padding:0 0.15rem; border-radius:2px; margin-right:0.2rem;">^K</span> Cut Text</div>
            <div><span style="background:#fff; color:#0f172a; font-weight:bold; padding:0 0.15rem; border-radius:2px; margin-right:0.2rem;">^X</span> Exit</div>
            <div><span style="background:#fff; color:#0f172a; font-weight:bold; padding:0 0.15rem; border-radius:2px; margin-right:0.2rem;">^R</span> Read File</div>
            <div><span style="background:#fff; color:#0f172a; font-weight:bold; padding:0 0.15rem; border-radius:2px; margin-right:0.2rem;">^\\</span> Replace</div>
            <div><span style="background:#fff; color:#0f172a; font-weight:bold; padding:0 0.15rem; border-radius:2px; margin-right:0.2rem;">^U</span> Uncut Text</div>
        </div>
    `;
    
    // Add text editor change tracker
    const textarea = document.getElementById('nano-textarea');
    if (textarea) {
        textarea.focus();
        textarea.addEventListener('input', () => {
            file.content = textarea.value;
        });
    }
    
    // Load controls
    controls.innerHTML = `
        <button class="btn btn-emerald btn-sm" onclick="saveNanoFile()" style="font-size:0.7rem; font-weight:bold; padding:0.2rem 0.5rem;">💾 Save File (Ctrl+O)</button>
        <button class="btn btn-pink btn-sm" onclick="resetEditorTerminal()" style="font-size:0.7rem; font-weight:bold; padding:0.2rem 0.5rem;">🔌 Exit Editor (Ctrl+X)</button>
        <span style="color:#94a3b8; font-size:0.7rem; margin-left:auto; display:flex; align-items:center; gap:0.2rem; font-family:var(--font-mono);">[Nano Editor Mode]</span>
    `;
}

function saveNanoFile() {
    const textarea = document.getElementById('nano-textarea');
    if (textarea) {
        virtualFiles[activeEditorFile].content = textarea.value;
    }
    
    // Flash a success notify inside editor
    const notifyDiv = document.createElement('div');
    notifyDiv.style.position = 'absolute';
    notifyDiv.style.top = '25%';
    notifyDiv.style.left = '50%';
    notifyDiv.style.transform = 'translate(-50%, -50%)';
    notifyDiv.style.background = 'rgba(16, 185, 129, 0.95)';
    notifyDiv.style.color = '#fff';
    notifyDiv.style.padding = '0.5rem 1rem';
    notifyDiv.style.borderRadius = '6px';
    notifyDiv.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    notifyDiv.style.zIndex = '100';
    notifyDiv.style.fontWeight = 'bold';
    notifyDiv.textContent = 'File written successfully: ' + virtualFiles[activeEditorFile].content.split('\n').length + ' lines saved!';
    
    document.getElementById('editor-screen-body').appendChild(notifyDiv);
    
    setTimeout(() => {
        notifyDiv.remove();
    }, 1500);
}

function renderVimView() {
    const body = document.getElementById('editor-screen-body');
    const controls = document.getElementById('editor-interactive-controls');
    const file = virtualFiles[activeEditorFile];
    
    if (!body || !file) return;
    
    let textLinesHtml = '';
    const lines = file.content.split('\n');
    lines.forEach((line, index) => {
        textLinesHtml += `<div><span style="color:#64748b; font-family:var(--font-mono); margin-right:0.8rem; user-select:none;">` + (index+1).toString().padStart(2, ' ') + `</span>` + escapeHtml(line) + `</div>`;
    });
    
    // Add empty tilde lines if document is short
    if (lines.length < 8) {
        for (let i = 0; i < (8 - lines.length); i++) {
            textLinesHtml += `<div style="color:var(--neon-purple); opacity:0.4; font-family:var(--font-mono);">~</div>`;
        }
    }
    
    body.innerHTML = `
        <div style="height:175px; overflow-y:auto; line-height:1.4; font-size:0.72rem; color:#cbd5e1; font-family:var(--font-mono);" id="vim-text-container">
            ` + textLinesHtml + `
        </div>
        <!-- Vim Status Bar -->
        <div style="background:#1e293b; border-top:1px solid rgba(255,255,255,0.1); padding:0.2rem 0.5rem; display:flex; justify-content:space-between; align-items:center; font-size:0.68rem; font-family:var(--font-mono); min-height:22px; user-select:none;">
            <div id="vim-mode-badge" style="font-weight:bold; color:var(--neon-cyan);">[COMMAND MODE]</div>
            <div id="vim-status-msg" style="color:#94a3b8; font-style:italic;">"` + file.path + `" ` + lines.length + `L, ` + file.content.length + `C</div>
        </div>
    `;
    
    // Load interactive buttons for Vim modes
    updateVimControls();
}

function updateVimControls() {
    const controls = document.getElementById('editor-interactive-controls');
    if (!controls) return;
    
    if (vimStateMode === 'command') {
        controls.innerHTML = `
            <button class="btn btn-cyan btn-sm" onclick="setVimState('insert')" style="font-size:0.7rem; font-weight:bold; padding:0.2rem 0.5rem;">✍ Enter INSERT Mode (i)</button>
            <button class="btn btn-purple btn-sm" onclick="setVimState('lastline')" style="font-size:0.7rem; font-weight:bold; padding:0.2rem 0.5rem;">🔌 Enter LAST-LINE Command (:)</button>
            <button class="btn btn-secondary btn-sm" onclick="executeVimAction('dd')" style="font-size:0.7rem; font-weight:bold; padding:0.2rem 0.5rem;">dd (Delete Line)</button>
            <button class="btn btn-secondary btn-sm" onclick="executeVimAction('yy')" style="font-size:0.7rem; font-weight:bold; padding:0.2rem 0.5rem;">yy (Copy Line)</button>
            <button class="btn btn-secondary btn-sm" onclick="executeVimAction('p')" style="font-size:0.7rem; font-weight:bold; padding:0.2rem 0.5rem;">p (Paste Line)</button>
            <span style="color:#94a3b8; font-size:0.7rem; margin-left:auto; display:flex; align-items:center; gap:0.2rem; font-family:var(--font-mono);">[Vim: Command]</span>
        `;
    } else if (vimStateMode === 'insert') {
        const lines = virtualFiles[activeEditorFile].content;
        controls.innerHTML = `
            <div style="display:flex; width:100%; gap:0.5rem; align-items:center;">
                <textarea id="vim-insert-textarea" style="flex-grow:1; height:60px; background:#0f172a; border:1px solid var(--border-color); border-radius:4px; padding:0.3rem; outline:none; color:#fff; font-family:var(--font-mono); font-size:0.7rem; resize:none;">` + lines + `</textarea>
                <div style="display:flex; flex-direction:column; gap:0.3rem;">
                    <button class="btn btn-cyan btn-sm" onclick="saveVimInsertText()" style="font-size:0.7rem; font-weight:bold; padding:0.2rem 0.4rem;">Confirm</button>
                    <button class="btn btn-pink btn-sm" onclick="setVimState('command')" style="font-size:0.7rem; font-weight:bold; padding:0.2rem 0.4rem;">ESC Mode</button>
                </div>
            </div>
        `;
    } else if (vimStateMode === 'lastline') {
        controls.innerHTML = `
            <div style="display:flex; width:100%; gap:0.4rem; align-items:center;">
                <span style="color:var(--neon-purple); font-family:var(--font-mono); font-weight:bold; font-size:0.85rem;">:</span>
                <input type="text" id="vim-lastline-input" placeholder="Type command (e.g. wq to save & quit, q! to quit without saving)..." style="flex-grow:1; background:#0f172a; border:1px solid var(--border-color); border-radius:4px; padding:0.25rem 0.5rem; outline:none; color:#fff; font-family:var(--font-mono); font-size:0.72rem;" />
                <button class="btn btn-purple btn-sm" onclick="submitVimLastline()" style="font-size:0.7rem; padding:0.25rem 0.6rem;">Execute</button>
                <button class="btn btn-secondary btn-sm" onclick="setVimState('command')" style="font-size:0.7rem; padding:0.25rem 0.6rem;">ESC</button>
            </div>
        `;
        
        // Add Enter key listener for lastline input
        const input = document.getElementById('vim-lastline-input');
        if (input) {
            input.focus();
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    submitVimLastline();
                }
            });
        }
    }
}

function setVimState(mode) {
    vimStateMode = mode;
    
    const modeBadge = document.getElementById('vim-mode-badge');
    const statusMsg = document.getElementById('vim-status-msg');
    
    if (mode === 'command') {
        if (modeBadge) {
            modeBadge.textContent = '[COMMAND MODE]';
            modeBadge.style.color = 'var(--neon-cyan)';
        }
        renderVimView();
    } else if (mode === 'insert') {
        if (modeBadge) {
            modeBadge.textContent = '-- INSERT --';
            modeBadge.style.color = 'var(--neon-emerald)';
        }
        updateVimControls();
        const ta = document.getElementById('vim-insert-textarea');
        if (ta) {
            ta.focus();
            ta.selectionStart = ta.value.length;
        }
    } else if (mode === 'lastline') {
        if (modeBadge) {
            modeBadge.textContent = ':';
            modeBadge.style.color = 'var(--neon-purple)';
        }
        updateVimControls();
    }
}

function saveVimInsertText() {
    const ta = document.getElementById('vim-insert-textarea');
    if (ta) {
        virtualFiles[activeEditorFile].content = ta.value;
    }
    setVimState('command');
}

function submitVimLastline() {
    const input = document.getElementById('vim-lastline-input');
    if (!input) return;
    const cmd = input.value.trim();
    
    if (cmd === 'wq' || cmd === 'x' || cmd === 'ZZ') {
        // Save and quit
        writeEditorLog(`Vim: Saved files successfully!`, 'cmd-success');
        resetEditorTerminal();
    } else if (cmd === 'q') {
        // Quit, verify changes
        writeEditorLog(`Vim: Quitted editor session.`, 'cmd-info');
        resetEditorTerminal();
    } else if (cmd === 'q!') {
        // Quit without saving
        writeEditorLog(`Vim: Quitted session without saving edits.`, 'cmd-warn');
        resetEditorTerminal();
    } else if (cmd === 'w') {
        // Save only
        setVimState('command');
        const notifyDiv = document.createElement('div');
        notifyDiv.style.position = 'absolute';
        notifyDiv.style.top = '25%';
        notifyDiv.style.left = '50%';
        notifyDiv.style.transform = 'translate(-50%, -50%)';
        notifyDiv.style.background = 'rgba(124, 58, 237, 0.95)';
        notifyDiv.style.color = '#fff';
        notifyDiv.style.padding = '0.5rem 1rem';
        notifyDiv.style.borderRadius = '6px';
        notifyDiv.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        notifyDiv.style.zIndex = '100';
        notifyDiv.style.fontWeight = 'bold';
        notifyDiv.textContent = 'File written: ' + virtualFiles[activeEditorFile].path;
        document.getElementById('editor-screen-body').appendChild(notifyDiv);
        setTimeout(() => { notifyDiv.remove(); }, 1200);
    } else if (cmd.match(/^\d+$/)) {
        // Go to specific line
        const lineNum = parseInt(cmd);
        setVimState('command');
        writeVimStatus(`Go to line ` + lineNum);
        
        const container = document.getElementById('vim-text-container');
        if (container) {
            // Scroll to the line
            const children = container.children;
            if (children && children[lineNum - 1]) {
                children[lineNum - 1].scrollIntoView({ behavior: 'smooth', block: 'center' });
                children[lineNum - 1].style.background = 'rgba(2, 132, 199, 0.15)';
                setTimeout(() => { children[lineNum - 1].style.background = 'none'; }, 1500);
            }
        }
    } else {
        setVimState('command');
        writeVimStatus(`E37: Not an editor command: :` + cmd, 'error');
    }
}

let vimCopiedLine = '';

function executeVimAction(action) {
    const file = virtualFiles[activeEditorFile];
    const lines = file.content.split('\n');
    
    if (action === 'dd') {
        // Delete current line (default first line or last)
        if (lines.length > 0) {
            const removed = lines.shift();
            writeVimStatus(`Removed line: "` + removed.substring(0, 15) + `..."`);
            file.content = lines.join('\n');
        }
    } else if (action === 'yy') {
        // Copy line
        if (lines.length > 0) {
            vimCopiedLine = lines[0];
            writeVimStatus(`Copied line to clipboard!`);
        }
    } else if (action === 'p') {
        // Paste line
        if (vimCopiedLine) {
            lines.unshift(vimCopiedLine);
            writeVimStatus(`Pasted line from clipboard!`);
            file.content = lines.join('\n');
        } else {
            writeVimStatus(`Clipboard is empty!`, 'error');
        }
    }
    
    renderVimView();
}

function writeVimStatus(msg, type) {
    const statusMsg = document.getElementById('vim-status-msg');
    if (statusMsg) {
        statusMsg.textContent = msg;
        if (type === 'error') {
            statusMsg.style.color = 'var(--neon-pink)';
        } else {
            statusMsg.style.color = '#cbd5e1';
        }
    }
}

function escapeHtml(text) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function switchEditorTab(tabName) {
    const tabs = ['overview', 'nano', 'vim', 'git', 'cheatsheet'];
    
    tabs.forEach(t => {
        const content = document.getElementById('edtab-content-' + t);
        if (content) {
            content.style.display = (t === tabName) ? 'block' : 'none';
        }
        
        const btn = document.getElementById('btn-edtab-' + t);
        if (btn) {
            if (t === tabName) {
                btn.classList.remove('btn-secondary');
                btn.classList.add('btn-cyan');
            } else {
                btn.classList.remove('btn-cyan');
                btn.classList.add('btn-secondary');
            }
        }
    });
}

/* ==========================================
   11. ARP TABLE & MAC DISCOVERY SIMULATOR
   ========================================== */
let clientArpCache = [
    { ip: '192.168.1.5', mac: '00:1A:2B:3C:4D:77', interface: 'eth0 (LAN)', type: 'Dynamic' }
];

function initArpSimulator() {
    renderArpTable();
}

function renderArpTable() {
    const tbody = document.getElementById('arp-table-body');
    if (!tbody) return;
    
    if (clientArpCache.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" class="text-center text-muted" style="padding:1rem;">ARP Cache Table is empty!</td></tr>`;
        return;
    }
    
    tbody.innerHTML = '';
    clientArpCache.forEach(entry => {
        const tr = document.createElement('tr');
        tr.style.borderBottom = '1px solid rgba(15, 23, 42, 0.03)';
        tr.innerHTML = `
            <td style="padding: 0.4rem 0.6rem; font-family: var(--font-mono); font-weight: 600;">${entry.ip}</td>
            <td style="padding: 0.4rem 0.6rem; font-family: var(--font-mono); color: var(--neon-purple);">${entry.mac}</td>
            <td style="padding: 0.4rem 0.6rem; font-size: 0.72rem;">${entry.interface}</td>
            <td style="padding: 0.4rem 0.6rem;"><span class="badge ${entry.type === 'Static' ? 'badge-purple' : 'badge-cyan'}" style="font-size:0.6rem; padding:0.15rem 0.4rem;">${entry.type}</span></td>
        `;
        tbody.appendChild(tr);
    });
}

function runArpResolution() {
    const badge = document.getElementById('arp-state-badge');
    const syslog = document.getElementById('arp-syslog');
    if (!badge || !syslog) return;
    
    badge.textContent = "Resolving MAC...";
    badge.className = "badge badge-purple";
    syslog.innerHTML = '';
    
    writeArpLog("Initiating MAC address resolution loop...", "cmd-info");
    
    setTimeout(() => {
        writeArpLog("1. [ARP REQUEST] Broadcast frame transmitted to ff:ff:ff:ff:ff:ff", "cmd-output");
        writeArpLog(`   - Header: Src=B4:2E:99:A1:C8:D2, Dst=FF:FF:FF:FF:FF:FF`, "text-muted");
        writeArpLog(`   - Message: 'Who has 192.168.1.1? Tell 192.168.1.10'`, "cmd-output");
    }, 400);
    
    setTimeout(() => {
        writeArpLog("2. [L2 BROADCAST FLOOD] Switch floods broadcast frame to all switchports...", "cmd-info");
        writeArpLog("3. [ARP REPLY] Unicast frame received from Gateway 192.168.1.1", "cmd-success");
        writeArpLog(`   - Header: Src=00:1A:2B:3C:4D:5F, Dst=B4:2E:99:A1:C8:D2`, "text-muted");
        writeArpLog(`   - Message: '192.168.1.1 is at 00:1A:2B:3C:4D:5F'`, "cmd-success");
    }, 1100);
    
    setTimeout(() => {
        // Add Gateway entry if missing
        const hasGateway = clientArpCache.some(e => e.ip === '192.168.1.1');
        if (!hasGateway) {
            clientArpCache.push({ ip: '192.168.1.1', mac: '00:1A:2B:3C:4D:5F', interface: 'eth0 (LAN)', type: 'Dynamic' });
            renderArpTable();
        }
        
        badge.textContent = "ARP Active";
        badge.className = "badge badge-success";
        writeArpLog("4. [CACHE LOCKED] ARP cache updated successfully! Future communications will use L2 Direct Unicast routing.", "cmd-success");
    }, 1800);
}

function clearArpTable() {
    clientArpCache = [];
    renderArpTable();
    
    const syslog = document.getElementById('arp-syslog');
    const badge = document.getElementById('arp-state-badge');
    if (syslog) syslog.innerHTML = `<div class="terminal-line text-muted">// ARP Cache Table cleared. Host has no hardware coordinates for local subnets!</div>`;
    if (badge) {
        badge.textContent = "ARP Empty";
        badge.className = "badge badge-cyan";
    }
}

function writeArpLog(text, className) {
    const syslog = document.getElementById('arp-syslog');
    if (!syslog) return;
    const div = document.createElement('div');
    div.className = 'terminal-line';
    if (className) div.classList.add(className);
    
    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2,'0') + `:` + now.getMinutes().toString().padStart(2,'0') + `:` + now.getSeconds().toString().padStart(2,'0');
    div.innerHTML = `<span class="text-muted">[${timeStr}]</span> ${text}`;
    syslog.appendChild(div);
    syslog.scrollTop = syslog.scrollHeight;
}

/* ==========================================
   12. TCP & SSL/TLS HANDSHAKE SIMULATOR
   ========================================== */
let tcpHandshakeStep = 0; // 0=IDLE, 1=SYN, 2=SYN-ACK, 3=ACK (ESTABLISHED)
let clientIsn = 1024;
let serverIsn = 5092;

function stepTcpHandshake() {
    const badge = document.getElementById('tcp-state-badge');
    const specsText = document.getElementById('tcp-specs-text');
    
    const lineSyn = document.getElementById('tcp-line-syn');
    const lineSynAck = document.getElementById('tcp-line-synack');
    const lineAck = document.getElementById('tcp-line-ack');
    
    const dotSyn = document.getElementById('tcp-dot-syn');
    const dotSynAck = document.getElementById('tcp-dot-synack');
    const dotAck = document.getElementById('tcp-dot-ack');
    
    if (!badge || !specsText) return;
    
    tcpHandshakeStep = (tcpHandshakeStep % 3) + 1;
    
    if (tcpHandshakeStep === 1) {
        // SYN step
        clientIsn = Math.floor(Math.random() * 1000) + 1000;
        badge.textContent = "TCP SYN SENT";
        badge.className = "badge badge-purple";
        
        if (lineSyn) { lineSyn.style.opacity = "1"; lineSyn.style.background = "var(--neon-cyan)"; }
        if (lineSynAck) { lineSynAck.style.opacity = "0.2"; lineSynAck.style.background = "rgba(255,255,255,0.15)"; }
        if (lineAck) { lineAck.style.opacity = "0.2"; lineAck.style.background = "rgba(255,255,255,0.15)"; }
        
        if (dotSyn) { dotSyn.style.display = "block"; dotSyn.style.left = "0"; setTimeout(() => { dotSyn.style.left = "98%"; }, 50); }
        if (dotSynAck) dotSynAck.style.display = "none";
        if (dotAck) dotAck.style.display = "none";
        
        specsText.innerHTML = `
            <strong>Step 1: SYN [Synchronize]</strong><br/>
            - Client chooses initial Sequence Number (ISN): <span class="text-cyan font-mono">${clientIsn}</span><br/>
            - Flag bits: <code>SYN = 1, ACK = 0</code><br/>
            - Message: <em>"Hey, let's sync! My sequence starts at ${clientIsn}."</em>
        `;
    } else if (tcpHandshakeStep === 2) {
        // SYN-ACK step
        serverIsn = Math.floor(Math.random() * 5000) + 5000;
        badge.textContent = "TCP SYN-RECEIVED";
        badge.className = "badge badge-purple";
        
        if (lineSynAck) { lineSynAck.style.opacity = "1"; lineSynAck.style.background = "var(--neon-purple)"; }
        
        if (dotSynAck) { dotSynAck.style.display = "block"; dotSynAck.style.right = "0"; setTimeout(() => { dotSynAck.style.right = "98%"; }, 50); }
        
        specsText.innerHTML = `
            <strong>Step 2: SYN-ACK [Synchronize & Acknowledge]</strong><br/>
            - Server responds with its own Sequence starts at: <span class="text-purple font-mono">${serverIsn}</span><br/>
            - Server acknowledges Client seq: <code>Ack = client_seq + 1</code> = <span class="text-cyan font-mono">${clientIsn + 1}</span><br/>
            - Flag bits: <code>SYN = 1, ACK = 1</code><br/>
            - Message: <em>"Got your sync! I acknowledge ${clientIsn + 1}. Sync back at my seq ${serverIsn}."</em>
        `;
    } else if (tcpHandshakeStep === 3) {
        // ACK step (Established)
        badge.textContent = "TCP ESTABLISHED";
        badge.className = "badge badge-success";
        
        if (lineAck) { lineAck.style.opacity = "1"; lineAck.style.background = "var(--neon-emerald)"; }
        
        if (dotAck) { dotAck.style.display = "block"; dotAck.style.left = "0"; setTimeout(() => { dotAck.style.left = "98%"; }, 50); }
        
        specsText.innerHTML = `
            <strong>Step 3: ACK [Acknowledge & Established]</strong><br/>
            - Client acknowledges Server sequence: <code>Ack = server_seq + 1</code> = <span class="text-emerald font-mono">${serverIsn + 1}</span><br/>
            - Current Client sequence: <code>Seq = client_seq + 1</code> = <span class="text-cyan font-mono">${clientIsn + 1}</span><br/>
            - Flag bits: <code>SYN = 0, ACK = 1</code><br/>
            - Message: <em>"Connection established! Acknowledged seq ${serverIsn + 1}. Sockets are open for HTTP data!"</em>
        `;
        
        // Trigger a visual highlight on the TLS card as well
        const tlsBadge = document.getElementById('tls-state-badge');
        if (tlsBadge && tlsBadge.textContent.includes('Unsecured')) {
            tlsBadge.textContent = "TCP Connected";
            tlsBadge.className = "badge badge-purple";
        }
    }
}

function resetTcpHandshake() {
    tcpHandshakeStep = 0;
    const badge = document.getElementById('tcp-state-badge');
    const specsText = document.getElementById('tcp-specs-text');
    
    if (badge) {
        badge.textContent = "TCP IDLE";
        badge.className = "badge badge-purple";
    }
    if (specsText) {
        specsText.textContent = "Click 'Step Handshake' to negotiate initial sequence numbers (ISNs).";
    }
    
    const lines = ['syn', 'synack', 'ack'];
    lines.forEach(l => {
        const line = document.getElementById('tcp-line-' + l);
        const dot = document.getElementById('tcp-dot-' + l);
        if (line) {
            line.style.opacity = "0.2";
            line.style.background = "rgba(255,255,255,0.15)";
        }
        if (dot) {
            dot.style.display = "none";
        }
    });
}

// TLS State variables
let tlsHandshakeStep = 0; // 0=IDLE, 1=HELLO, 2=KEY_EXCHANGE, 3=SECURED
let isPayloadEncrypted = false;

function runTlsHandshake() {
    const badge = document.getElementById('tls-state-badge');
    const lockIcon = document.getElementById('tls-lock-icon');
    const statusSummary = document.getElementById('tls-status-summary');
    const logPanel = document.getElementById('tls-tunnel-log');
    const encryptBtn = document.getElementById('btn-tls-encrypt');
    
    if (!badge || !logPanel) return;
    
    tlsHandshakeStep = (tlsHandshakeStep % 3) + 1;
    
    if (tlsHandshakeStep === 1) {
        badge.textContent = "TLS Handshaking";
        badge.className = "badge badge-purple";
        if (lockIcon) lockIcon.textContent = "🔓";
        if (statusSummary) statusSummary.textContent = "Negotiating SSL/TLS Socket Session Parameters...";
        
        logPanel.innerHTML = `
            <strong>Step 1: Client & Server Hello</strong><br/>
            - Browser offers Cipher Suites: <code>TLS_AES_256_GCM_SHA384</code>, <code>TLS_CHACHA20_POLY1305_SHA256</code>.<br/>
            - Server selects <code>TLS_AES_256_GCM_SHA384</code> and returns its digital Certificate signed by a trusted Authority.
        `;
    } else if (tlsHandshakeStep === 2) {
        badge.textContent = "Exchanging Keys";
        badge.className = "badge badge-purple";
        
        logPanel.innerHTML = `
            <strong>Step 2: Certificate Check & Key Exchange</strong><br/>
            - Browser validates Server Cert against local CA root keys: <span class="text-emerald" style="font-weight:bold;">TRUSTED ✔</span><br/>
            - Diffie-Hellman Key Exchange executed: public parameters exchanged to negotiate a secure, ephemeral session master key.
        `;
    } else if (tlsHandshakeStep === 3) {
        badge.textContent = "HTTPS: SECURED";
        badge.className = "badge badge-success";
        if (lockIcon) lockIcon.textContent = "🔒";
        if (statusSummary) statusSummary.textContent = "HTTPS Secure Cryptographic Tunnel Active (Port 443)";
        if (encryptBtn) encryptBtn.style.display = "inline-block";
        
        logPanel.innerHTML = `
            <strong>Step 3: Handshake Finished (Encrypted Session Active)</strong><br/>
            - Symmetric encryption key is compiled successfully.<br/>
            - Sockets are closed for Port 80 and transitioned to secure Port 443 TLS tunnel. Click <strong>Encrypt Payload</strong> to secure data!
        `;
    }
}

function togglePayloadEncryption() {
    const logPanel = document.getElementById('tls-tunnel-log');
    if (!logPanel) return;
    
    isPayloadEncrypted = !isPayloadEncrypted;
    
    if (isPayloadEncrypted) {
        const plainTextHttp = `GET /index.html HTTP/1.1\nHost: google.com\nUser-Agent: Mozilla/5.0\nAccept-Language: en-US`;
        const cipherText = btoa(plainTextHttp).substring(0, 140) + "== [AES-256 ENCRYPTED IN HTTPS TUPLE]";
        
        logPanel.innerHTML = `
            <strong>🔒 AES-256 Symmetric Cipher active!</strong><br/>
            <pre style="background:rgba(15,23,42,0.8); color:var(--neon-emerald); font-family:var(--font-mono); font-size:0.65rem; padding:0.4rem; border-radius:4px; margin-top:0.3rem; word-break:break-all; white-space:pre-wrap;">${cipherText}</pre>
            <span style="font-size:0.68rem; color:#94a3b8;">Headers are fully encapsulated and encrypted, protecting data from ISP snooping and man-in-the-middle sniffing!</span>
        `;
        document.getElementById('btn-tls-encrypt').textContent = "🔓 View Plaintext";
        document.getElementById('btn-tls-encrypt').className = "btn btn-cyan btn-sm";
    } else {
        logPanel.innerHTML = `
            <strong>🔓 Plaintext Payload visible (Decrypted view)</strong><br/>
            <pre style="background:rgba(15,23,42,0.8); color:var(--neon-cyan); font-family:var(--font-mono); font-size:0.65rem; padding:0.4rem; border-radius:4px; margin-top:0.3rem; white-space:pre-wrap;">GET /index.html HTTP/1.1\nHost: google.com\nUser-Agent: Mozilla/5.0\nAccept-Language: en-US</pre>
            <span style="font-size:0.68rem; color:#94a3b8;">This represents the unencrypted HTTP application packet compiled before wrapping it inside the TLS tunnel.</span>
        `;
        document.getElementById('btn-tls-encrypt').textContent = "🔒 Encrypt Payload";
        document.getElementById('btn-tls-encrypt').className = "btn btn-pink btn-sm";
    }
}

function resetTlsHandshake() {
    tlsHandshakeStep = 0;
    isPayloadEncrypted = false;
    
    const badge = document.getElementById('tls-state-badge');
    const lockIcon = document.getElementById('tls-lock-icon');
    const statusSummary = document.getElementById('tls-status-summary');
    const logPanel = document.getElementById('tls-tunnel-log');
    const encryptBtn = document.getElementById('btn-tls-encrypt');
    
    if (badge) {
        badge.textContent = "HTTPS: Unsecured";
        badge.className = "badge badge-success";
    }
    if (lockIcon) lockIcon.textContent = "🔓";
    if (statusSummary) statusSummary.textContent = "Socket Active in Plaintext (Port 80)";
    if (logPanel) {
        logPanel.textContent = "[TLS Status] Sockets open. Establish a secure TLS cryptographic tunnel...";
    }
    if (encryptBtn) {
        encryptBtn.style.display = "none";
        encryptBtn.textContent = "🔒 Encrypt Payload";
        encryptBtn.className = "btn btn-pink btn-sm";
    }
}

/* ==========================================
   13. GLOBAL DIAGNOSTIC TERMINAL COMMANDS (ICMP/ARP)
   ========================================== */
function handleGlobalDiagnosticCommands(cleanCmd, writeLogFn) {
    if (cleanCmd.startsWith('ping ')) {
        const target = cleanCmd.substring(5).trim();
        writeLogFn(`PING ${target} (${target}) 56(84) bytes of data.`, 'cmd-info');
        
        let resolvedTarget = target;
        if (target === 'gateway' || target.includes('192.168.1.1')) resolvedTarget = '192.168.1.1';
        else if (target === 'google.com') resolvedTarget = '142.250.190.46';
        
        let seq = 1;
        const pingInterval = setInterval(() => {
            if (seq > 3) {
                clearInterval(pingInterval);
                writeLogFn(`--- ${target} ping statistics ---`, 'cmd-info');
                writeLogFn(`3 packets transmitted, 3 received, 0% packet loss, time 2004ms`, 'cmd-success');
                writeLogFn(`rtt min/avg/max/mdev = 4.152/4.327/4.510/0.146 ms`, 'cmd-success');
                return;
            }
            const ttl = resolvedTarget.startsWith('192.168.') ? 64 : 118;
            const rtt = (Math.random() * 0.5 + 4.0).toFixed(3);
            writeLogFn(`64 bytes from ${resolvedTarget}: icmp_seq=${seq} ttl=${ttl} time=${rtt} ms`, 'cmd-output');
            seq++;
        }, 300);
        
        return true;
    }
    
    if (cleanCmd.startsWith('traceroute ') || cleanCmd.startsWith('tracert ')) {
        const parts = cleanCmd.split(' ');
        const target = parts[1] || 'google.com';
        writeLogFn(`traceroute to ${target} (${target === 'google.com' ? '142.250.190.46' : target}), 30 hops max, 60 byte packets`, 'cmd-info');
        
        setTimeout(() => { writeLogFn(` 1  gateway.corp.lan (192.168.1.1)  0.245 ms  0.220 ms  0.215 ms`, 'cmd-output'); }, 200);
        setTimeout(() => { writeLogFn(` 2  49.204.10.1 (49.204.10.1)  1.402 ms  1.385 ms  1.360 ms`, 'cmd-output'); }, 400);
        
        if (target.includes('google') || target.includes('8.8.8.8')) {
            setTimeout(() => { writeLogFn(` 3  10.254.0.1 (10.254.0.1)  2.122 ms  2.095 ms  2.040 ms`, 'cmd-output'); }, 600);
            setTimeout(() => { writeLogFn(` 4  dns.google (8.8.8.8)  4.312 ms  4.290 ms  4.250 ms`, 'cmd-success'); }, 800);
        } else {
            setTimeout(() => { writeLogFn(` 3  ${target} (${target})  5.120 ms  5.092 ms  5.045 ms`, 'cmd-success'); }, 600);
        }
        return true;
    }
    
    if (cleanCmd === 'arp -a' || cleanCmd === 'arp' || cleanCmd === 'ip neigh' || cleanCmd === 'ip neigh show') {
        writeLogFn(`Querying simulated ARP Cache Table (Address Resolution Protocol):`, 'cmd-info');
        if (clientArpCache.length === 0) {
            writeLogFn(`No entries in local ARP Cache. Cache table is empty!`, 'cmd-warn');
        } else {
            clientArpCache.forEach(entry => {
                writeLogFn(`? (${entry.ip}) at ${entry.mac} [ether] on eth0`, 'cmd-output');
            });
        }
        return true;
    }
    
    if (cleanCmd === 'clear arp' || cleanCmd === 'arp -d') {
        clearArpTable();
        writeLogFn(`Simulated action: Wiped all dynamic cached MAC entries from client ARP cache.`, 'cmd-warn');
        return true;
    }
    
    return false;
}

/* ==========================================
   14. STATEFUL FIREWALL SIMULATOR (conntrack)
   ========================================== */
let clientConntrackTable = [
    { proto: 'TCP', lanSocket: '192.168.1.10:53401', wanSocket: '142.250.190.46:443', state: 'ESTABLISHED', action: 'ALLOW' },
    { proto: 'UDP', lanSocket: '192.168.1.10:59102', wanSocket: '8.8.8.8:53', state: 'UNREPLIED', action: 'ALLOW' },
    { proto: 'TCP', lanSocket: '192.168.1.50:80', wanSocket: '49.204.10.15:58432', state: 'LISTEN', action: 'ALLOW' }
];

function initFirewallSimulator() {
    renderConntrackTable();
}

function renderConntrackTable() {
    const tbody = document.getElementById('conntrack-table-body');
    if (!tbody) return;
    
    if (clientConntrackTable.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted" style="padding:1rem;">Connection state table is empty!</td></tr>`;
        return;
    }
    
    tbody.innerHTML = '';
    clientConntrackTable.forEach(entry => {
        const tr = document.createElement('tr');
        tr.style.borderBottom = '1px solid rgba(15, 23, 42, 0.03)';
        
        let stateClass = 'badge-purple';
        if (entry.state === 'ESTABLISHED') stateClass = 'badge-success';
        else if (entry.state === 'BLOCKED' || entry.state === 'DROPPED') stateClass = 'badge-pink';
        else if (entry.state === 'LISTEN') stateClass = 'badge-cyan';
        
        let actionColor = 'var(--neon-emerald)';
        if (entry.action === 'DROP' || entry.action === 'DENY') actionColor = 'var(--neon-pink)';
        
        tr.innerHTML = `
            <td style="padding: 0.4rem 0.6rem; font-family: var(--font-mono); font-weight: bold; font-size: 0.7rem;">${entry.proto}</td>
            <td style="padding: 0.4rem 0.6rem; font-family: var(--font-mono); font-size: 0.7rem;">${entry.lanSocket}</td>
            <td style="padding: 0.4rem 0.6rem; font-family: var(--font-mono); font-size: 0.7rem;">${entry.wanSocket}</td>
            <td style="padding: 0.4rem 0.6rem;"><span class="badge ${stateClass}" style="font-size:0.58rem; padding:0.1rem 0.35rem;">${entry.state}</span></td>
            <td style="padding: 0.4rem 0.6rem; font-weight: bold; color: ${actionColor}; font-size: 0.7rem;">${entry.action}</td>
        `;
        tbody.appendChild(tr);
    });
}

function auditFirewallSessions() {
    const badge = document.getElementById('fw-state-badge');
    const syslog = document.getElementById('fw-syslog');
    if (!badge || !syslog) return;
    
    badge.textContent = "Auditing States...";
    badge.className = "badge badge-purple";
    syslog.innerHTML = '';
    
    writeFwLog("Initiating dynamic connection tracker (conntrack) session audit...", "cmd-info");
    
    setTimeout(() => {
        writeFwLog("Inspecting established sessions in dynamic lookup tables:", "cmd-info");
        writeFwLog("✔ MATCH: Outbound segment [192.168.1.10:53401 ➔ 142.250.190.46:443] validates against ESTABLISHED TCP state. ALLOWED.", "cmd-success");
        writeFwLog("✔ MATCH: DNS query transaction [192.168.1.10:59102 ➔ 8.8.8.8:53] validates against active UDP tracking list. ALLOWED.", "cmd-success");
    }, 400);
    
    setTimeout(() => {
        writeFwLog("⚠️ WARNING: Caught unsolicited inbound TCP connection attempt on WAN interface port 445 (SMB)!", "cmd-warn");
        writeFwLog("   - Packet: Source=185.190.140.23:59231, Dest=49.204.10.2:445, Flags=[SYN]", "text-muted");
        writeFwLog("   - Inspection: No outbound-initiated session mapping found in conntrack table!", "cmd-warn");
    }, 1100);
    
    setTimeout(() => {
        // Add Dropped hacker session to conntrack for visibility
        const exists = clientConntrackTable.some(e => e.lanSocket === 'Rogue Port Sweep');
        if (!exists) {
            clientConntrackTable.push({
                proto: 'TCP',
                lanSocket: 'Rogue Port Sweep',
                wanSocket: '185.190.140.23:445',
                state: 'DROPPED',
                action: 'DROP'
            });
            renderConntrackTable();
        }
        
        badge.textContent = "Guard Active";
        badge.className = "badge badge-success";
        writeFwLog("❌ ACTION: Dynamic packet drop executed instantly! Unsolicited incoming SYN segment discarded. Port sweep BLOCKED.", "cmd-error");
    }, 1800);
}

function clearStatefulLog() {
    // Reset table to original sessions
    clientConntrackTable = [
        { proto: 'TCP', lanSocket: '192.168.1.10:53401', wanSocket: '142.250.190.46:443', state: 'ESTABLISHED', action: 'ALLOW' },
        { proto: 'UDP', lanSocket: '192.168.1.10:59102', wanSocket: '8.8.8.8:53', state: 'UNREPLIED', action: 'ALLOW' },
        { proto: 'TCP', lanSocket: '192.168.1.50:80', wanSocket: '49.204.10.15:58432', state: 'LISTEN', action: 'ALLOW' }
    ];
    renderConntrackTable();
    
    const syslog = document.getElementById('fw-syslog');
    const badge = document.getElementById('fw-state-badge');
    if (syslog) syslog.innerHTML = `<div class="terminal-line text-muted">// Stateful connection logs reset. Guard daemon active.</div>`;
    if (badge) {
        badge.textContent = "Firewall Guard Active";
        badge.className = "badge badge-purple";
    }
}

function writeFwLog(text, className) {
    const syslog = document.getElementById('fw-syslog');
    if (!syslog) return;
    const div = document.createElement('div');
    div.className = 'terminal-line';
    if (className) div.classList.add(className);
    
    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2,'0') + `:` + now.getMinutes().toString().padStart(2,'0') + `:` + now.getSeconds().toString().padStart(2,'0');
    div.innerHTML = `<span class="text-muted">[${timeStr}]</span> ${text}`;
    syslog.appendChild(div);
    syslog.scrollTop = syslog.scrollHeight;
}

/* ==========================================
   12. WAN ROUTING TABLE & LPM SIMULATOR
   ========================================== */

const routingTableData = [
    { dest: '192.168.1.0', mask: '255.255.255.0', prefix: 24, nextHop: '0.0.0.0',       iface: 'eth0 (LAN)',    proto: 'Connected', metric: 0,   type: 'C' },
    { dest: '10.0.0.0',    mask: '255.0.0.0',     prefix: 8,  nextHop: '0.0.0.0',       iface: 'eth1 (VPN)',    proto: 'Connected', metric: 0,   type: 'C' },
    { dest: '49.204.10.0', mask: '255.255.255.0',  prefix: 24, nextHop: '0.0.0.0',       iface: 'eth2 (WAN)',    proto: 'Connected', metric: 0,   type: 'C' },
    { dest: '8.8.8.0',     mask: '255.255.255.0',  prefix: 24, nextHop: '203.0.113.1',   iface: 'eth2 (WAN)',    proto: 'Static',    metric: 1,   type: 'S' },
    { dest: '172.16.0.0',  mask: '255.255.0.0',    prefix: 16, nextHop: '10.0.0.1',      iface: 'eth1 (VPN)',    proto: 'OSPF',      metric: 110, type: 'O' },
    { dest: '142.250.0.0', mask: '255.255.0.0',    prefix: 16, nextHop: '203.0.113.1',   iface: 'eth2 (WAN)',    proto: 'BGP',       metric: 200, type: 'B' },
    { dest: '1.1.1.0',     mask: '255.255.255.0',  prefix: 24, nextHop: '203.0.113.1',   iface: 'eth2 (WAN)',    proto: 'BGP',       metric: 200, type: 'B' },
    { dest: '0.0.0.0',     mask: '0.0.0.0',        prefix: 0,  nextHop: '203.0.113.1',   iface: 'eth2 (WAN)',    proto: 'Static',    metric: 1,   type: 'S*' },
];

const protoColors = {
    'Connected': 'var(--neon-emerald)',
    'Static':    'var(--neon-cyan)',
    'OSPF':      'var(--neon-purple)',
    'BGP':       '#f59e0b',
    'RIP':       '#ec4899',
};

function initRoutingSimulator() {
    renderRoutingTable();
}

function renderRoutingTable(highlightIdx = -1) {
    const tbody = document.getElementById('routing-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    routingTableData.forEach((r, i) => {
        const isHighlight = i === highlightIdx;
        const color = protoColors[r.proto] || '#fff';
        const tr = document.createElement('tr');
        tr.style.cssText = `border-bottom: 1px solid var(--border-color); transition: background 0.3s;
            ${isHighlight ? 'background: rgba(16,185,129,0.15); outline: 2px solid var(--neon-emerald);' : ''}`;
        tr.innerHTML = `
            <td style="padding:0.45rem 0.8rem; color: var(--color-text-muted);">${i + 1}</td>
            <td style="padding:0.45rem 0.8rem; font-weight:700; color:${color};">${r.dest}/${r.prefix}</td>
            <td style="padding:0.45rem 0.8rem; color: var(--color-text-muted);">${r.mask}</td>
            <td style="padding:0.45rem 0.8rem; color: var(--neon-cyan);">${r.nextHop === '0.0.0.0' ? '<em style="color:var(--color-text-muted)">directly connected</em>' : r.nextHop}</td>
            <td style="padding:0.45rem 0.8rem;">${r.iface}</td>
            <td style="padding:0.45rem 0.8rem;"><span style="background:${color}22; color:${color}; border:1px solid ${color}44; padding:0.1rem 0.5rem; border-radius:4px; font-size:0.7rem; font-weight:700;">${r.proto}</span></td>
            <td style="padding:0.45rem 0.8rem; text-align:center;">${r.metric}</td>
            <td style="padding:0.45rem 0.8rem; font-weight:700; color:${color};">${r.type}</td>
        `;
        tbody.appendChild(tr);
    });
}

function ipToNum(ip) {
    return ip.split('.').reduce((acc, oct) => (acc << 8) + parseInt(oct, 10), 0) >>> 0;
}

function runLpmLookup() {
    const input = document.getElementById('lpm-ip-input');
    const resultDiv = document.getElementById('lpm-result');
    const log = document.getElementById('routing-log');
    if (!input || !resultDiv) return;

    const ip = input.value.trim();
    const parts = ip.split('.');
    if (parts.length !== 4 || parts.some(p => isNaN(p) || p < 0 || p > 255)) {
        resultDiv.style.display = 'block';
        resultDiv.innerHTML = `<span style="color:#ef4444;">⚠ Invalid IP address. Use dotted-decimal format (e.g. 8.8.8.8)</span>`;
        return;
    }

    const destNum = ipToNum(ip);
    let bestMatch = null;
    let bestPrefix = -1;
    let bestIdx = -1;

    routingTableData.forEach((r, i) => {
        const maskNum = ipToNum(r.mask);
        const netNum  = ipToNum(r.dest);
        if ((destNum & maskNum) >>> 0 === netNum >>> 0) {
            if (r.prefix > bestPrefix) {
                bestPrefix = r.prefix;
                bestMatch  = r;
                bestIdx    = i;
            }
        }
    });

    renderRoutingTable(bestIdx);

    if (bestMatch) {
        const color = protoColors[bestMatch.proto] || '#10b981';
        resultDiv.style.display = 'block';
        resultDiv.innerHTML = `
            <div style="background: rgba(16,185,129,0.1); border:1px solid rgba(16,185,129,0.3); border-radius:8px; padding:0.8rem 1rem;">
                <div style="color:var(--neon-emerald); font-weight:700; margin-bottom:0.4rem;">✅ LPM Match Found — Route #${bestIdx + 1}</div>
                <div>Destination: <span style="color:${color}; font-weight:700;">${bestMatch.dest}/${bestMatch.prefix}</span></div>
                <div>Next Hop: <span style="color:var(--neon-cyan);">${bestMatch.nextHop === '0.0.0.0' ? 'Directly Connected' : bestMatch.nextHop}</span></div>
                <div>Interface: <strong>${bestMatch.iface}</strong></div>
                <div>Protocol: <span style="color:${color};">${bestMatch.proto}</span> &nbsp;|&nbsp; Metric: <strong>${bestMatch.metric}</strong></div>
                <div style="color:var(--color-text-muted); font-size:0.72rem; margin-top:0.3rem;">Matched /${bestPrefix} prefix (longest prefix wins over ${routingTableData.filter((_, i) => i !== bestIdx).filter(r => (ipToNum(ip) & ipToNum(r.mask)) >>> 0 === ipToNum(r.dest) >>> 0).length} other matching routes)</div>
            </div>`;
        writeRoutingLog(`LPM Lookup: ${ip} → matched <strong>${bestMatch.dest}/${bestMatch.prefix}</strong> via ${bestMatch.nextHop === '0.0.0.0' ? 'directly connected' : bestMatch.nextHop} [${bestMatch.proto}]`, 'text-cyan');
    } else {
        resultDiv.style.display = 'block';
        resultDiv.innerHTML = `<div style="background: rgba(239,68,68,0.1); border:1px solid rgba(239,68,68,0.3); border-radius:8px; padding:0.8rem 1rem;"><span style="color:#ef4444;">❌ No route match found for ${ip} — packet would be dropped (no default route hit).</span></div>`;
        writeRoutingLog(`LPM Lookup: ${ip} → ❌ no match — packet dropped`, 'text-pink');
    }
}

function resetRoutingTable() {
    renderRoutingTable(-1);
    const resultDiv = document.getElementById('lpm-result');
    const input = document.getElementById('lpm-ip-input');
    if (resultDiv) resultDiv.style.display = 'none';
    if (input) input.value = '';
    writeRoutingLog('Routing table reset. All highlight cleared.', 'text-muted');
}

function writeRoutingLog(text, cls) {
    const log = document.getElementById('routing-log');
    if (!log) return;
    const now = new Date();
    const t = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:${now.getSeconds().toString().padStart(2,'0')}`;
    const div = document.createElement('div');
    div.className = `terminal-line${cls ? ' ' + cls : ''}`;
    div.innerHTML = `<span class="text-muted">[${t}]</span> ${text}`;
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
}

function showAlgoTab(name) {
    const tabs = ['static', 'rip', 'ospf', 'bgp', 'compare'];
    const tabColors = { static: 'btn-cyan', rip: 'btn-secondary', ospf: 'btn-secondary', bgp: 'btn-secondary', compare: 'btn-secondary' };
    tabs.forEach(t => {
        const contentEl = document.getElementById(`algo-${t}`);
        const btnEl = document.getElementById(`tab-${t}`);
        if (contentEl) contentEl.style.display = t === name ? 'block' : 'none';
        if (btnEl) {
            btnEl.className = `btn btn-sm ${t === name ? 'btn-cyan' : 'btn-secondary'}`;
        }
    });
}

// Wire up routing simulator on load
document.addEventListener('DOMContentLoaded', () => {
    initRoutingSimulator();
});

/* ==========================================
   21. INTERACTIVE ACL SIMULATOR
   ========================================== */
function injectAclPacket() {
    const src = document.getElementById('acl-opt-source').value;
    const dest = document.getElementById('acl-opt-dest').value;
    const port = document.getElementById('acl-opt-port').value;
    const policy = document.getElementById('acl-opt-policy').value;
    const logConsole = document.getElementById('acl-terminal-log');
    const packet = document.getElementById('acl-packet');
    
    if (!logConsole) return;
    
    // Clear console
    logConsole.innerHTML = "";
    
    function logLine(text, colorClass = "") {
        const span = document.createElement('span');
        if (colorClass) {
            span.className = colorClass;
        }
        // Set style directly to make sure colors look perfect in dark terminal
        if (colorClass === 'text-cyan') span.style.color = '#06b6d4';
        else if (colorClass === 'text-emerald') span.style.color = '#10b981';
        else if (colorClass === 'text-pink') span.style.color = '#ef4444';
        else if (colorClass === 'text-purple') span.style.color = '#a855f7';
        else span.style.color = '#e2e8f0';
        
        span.innerHTML = text + "<br>";
        logConsole.appendChild(span);
        logConsole.scrollTop = logConsole.scrollHeight;
    }

    logLine(`[*] Initiating packet: Source IP = ${src} | Destination IP = ${dest} | Port = ${port}`, "text-cyan");
    logLine(`[*] Target policy configured on Core Router: <strong>${policy}</strong>`, "text-purple");
    
    // SVG Packet Animation Coordinates
    // Source positions: 
    // PC1: (120, 60)
    // PC2: (120, 180)
    // Attacker: WAN/outside
    let startX = 120;
    let startY = 60;
    if (src === '192.168.20.20') {
        startY = 180;
    } else if (src === '198.51.100.42') {
        startX = 310;
        startY = 0; // Starts from top/outside
    }
    
    // Destination positions:
    // Web: (580, 180)
    // Finance: (580, 60)
    let endX = 580;
    let endY = 180;
    if (dest === '192.168.30.10') {
        endY = 60;
    }
    
    if (packet) {
        packet.setAttribute('cx', startX);
        packet.setAttribute('cy', startY);
        packet.style.display = 'block';
        packet.setAttribute('fill', '#f59e0b');
        
        // Step 1: Move to Router
        setTimeout(() => {
            packet.setAttribute('cx', 250);
            packet.setAttribute('cy', 120);
        }, 100);
    }
    
    // Evaluation Logic
    setTimeout(() => {
        logLine(`[Core Router] Packet received on Gig0/1 interface. Reading headers...`, "text-cyan");
        logLine(`[Core Router] src_ip=${src}, dst_ip=${dest}, protocol=${port === 'ICMP' ? 'ICMP' : 'TCP'}, dst_port=${port}`);
        
        let decision = "PERMIT"; // default
        let matchingRule = "";
        
        if (policy === "NONE") {
            matchingRule = "No Access-List applied to this interface. Traffic routed implicitly.";
            decision = "PERMIT";
        } else if (policy === "STANDARD") {
            logLine(`[ACL Engine] Evaluating standard ACL 10 (Matches Source IP only)...`, "text-purple");
            logLine(`[ACL Engine] Rule 1: deny host 192.168.10.10`);
            
            if (src === "192.168.10.10") {
                matchingRule = "Rule 1 Match: host 192.168.10.10 explicitly denied.";
                decision = "DENY";
            } else {
                logLine(`[ACL Engine] Rule 1: host 192.168.10.10 -> NO MATCH`);
                logLine(`[ACL Engine] Rule 2: permit any`);
                matchingRule = "Rule 2 Match: permit any matched.";
                decision = "PERMIT";
            }
        } else if (policy === "EXTENDED") {
            logLine(`[ACL Engine] Evaluating extended ACL 101 (Matches IP, Ports, and Protocols)...`, "text-purple");
            
            // ACL 101 Rules:
            // permit tcp any host 192.168.30.80 eq 80
            // deny tcp any host 192.168.30.10 eq 23
            // permit ip any any
            
            logLine(`[ACL Engine] Rule 1: permit tcp any host 192.168.30.80 eq 80`);
            if (dest === "192.168.30.80" && port === "80") {
                matchingRule = "Rule 1 Match: permit tcp any host 192.168.30.80 eq 80 matched.";
                decision = "PERMIT";
            } else {
                logLine(`[ACL Engine] Rule 1 -> NO MATCH (Dst IP/Port mismatch)`);
                logLine(`[ACL Engine] Rule 2: deny tcp any host 192.168.30.10 eq 23`);
                
                if (dest === "192.168.30.10" && port === "23") {
                    matchingRule = "Rule 2 Match: deny tcp any host 192.168.30.10 eq 23 matched.";
                    decision = "DENY";
                } else {
                    logLine(`[ACL Engine] Rule 2 -> NO MATCH (Dst IP/Port mismatch)`);
                    logLine(`[ACL Engine] Rule 3: permit ip any any`);
                    matchingRule = "Rule 3 Match: permit ip any any matched.";
                    decision = "PERMIT";
                }
            }
        }
        
        // Show decision
        if (decision === "PERMIT") {
            logLine(`[SUCCESS] Packet matching succeeded!`, "text-emerald");
            logLine(`[MATCHED RULE] "${matchingRule}"`, "text-emerald");
            logLine(`[ACTION] Forwarding packet to next-hop switchport.`, "text-cyan");
            
            if (packet) {
                packet.setAttribute('fill', '#10b981');
                setTimeout(() => {
                    packet.setAttribute('cx', 450);
                    packet.setAttribute('cy', 120);
                    setTimeout(() => {
                        packet.setAttribute('cx', endX);
                        packet.setAttribute('cy', endY);
                        setTimeout(() => {
                            packet.style.display = 'none';
                        }, 600);
                    }, 500);
                }, 100);
            }
        } else {
            logLine(`[WARNING] Access Control List Violation!`, "text-pink");
            logLine(`[MATCHED RULE] "${matchingRule}"`, "text-pink");
            logLine(`[ACTION] Packet dropped dynamically. Router discarded frame.`, "text-pink");
            
            if (packet) {
                packet.setAttribute('fill', '#ef4444');
                // Shake packet at router to show drop
                setTimeout(() => {
                    packet.setAttribute('cx', 240);
                    setTimeout(() => {
                        packet.setAttribute('cx', 260);
                        setTimeout(() => {
                            packet.setAttribute('cx', 250);
                            setTimeout(() => {
                                packet.style.display = 'none';
                            }, 500);
                        }, 100);
                    }, 100);
                }, 100);
            }
        }
    }, 1300);
}


