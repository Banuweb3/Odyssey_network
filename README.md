# Complete Network Flow Guide: From ISP to End Device

This guide explains the step-by-step journey of internet packets, device connections, security filtering, and address translation in a local area network (LAN). It is organized in sequential order, detailing how internet access is established, how security is configured, how devices obtain IPs, and how data travels back and forth.

---

## Phase 1: WAN, Security, & LAN Infrastructure Setup

### 1. ISP Provides Internet (WAN Connection & Public IP)
Your Internet Service Provider (ISP) (e.g., Jio, Airtel, BSNL, etc.) delivers internet connectivity to your building. 
* **Public IP Address:** The ISP assigns a globally unique Public IP address. This IP represents your entire home or office network on the global internet.

```text
Public IP Example:
49.204.10.5
```

---

### 2. WAN Connection Connects to the Router
The cable from the ISP plugs into the **WAN (Wide Area Network)** port of your router. 
* The router acts as the boundary controller between your local network (LAN) and the outside world (WAN).
* The router holds the **Public IP** on its WAN interface.

---

### 3. Hardware / Physical Firewall (The Security Gatekeeper)
A **Firewall** is a security device that monitors and filters incoming and outgoing network traffic based on an organization's previously established security policies.

#### Physical/Hardware Firewall vs. Software Firewall

To establish a comprehensive "Defense-in-Depth" security strategy, modern enterprise networks utilize both **Hardware (Perimeter)** and **Software (Host-Based / Virtual)** firewalls together.

| Feature | Hardware Firewalls (Perimeter Shield) | Software Firewalls (Host/Virtual Shield) |
| :--- | :--- | :--- |
| **Form Factor** | Dedicated physical rackmount hardware appliance. | Application installed on OS, or Virtual Machine (VM). |
| **Placement** | Sitting at the boundary between ISP and Core Switch. | Installed directly on PCs, Local Servers, or inside Cloud VPCs. |
| **Performance** | **Ultra-High** (uses dedicated ASIC security processors). | **Medium** (shares CPU & RAM with the host device's OS). |
| **Primary Scope** | Protects the **entire network** and all devices simultaneously. | Protects the **individual endpoint device** or virtual cluster. |
| **Lateral Block** | Cannot easily block traffic *between* hosts on the same switch port. | **Excellent** (stops malware from spreading between internal PCs). |
| **Top Examples** | **Palo Alto Networks** (PA-440, PA-850, PA-3220)<br>**Fortinet FortiGate** (FG-40F, FG-60F, FG-100F)<br>**Cisco Secure Firewall** (FPR-1010, FPR-2100)<br>**Sophos XGS Series** | **Host-Based:** Windows Defender, Linux `iptables`/`ufw`, macOS Firewall<br>**Virtual Appliances:** Palo Alto VM-Series, FortiGate VM<br>**Open-Source OS:** pfSense, OPNsense |

---

#### Physical Firewall Placement Options in a Network
Depending on network design, the hardware firewall can be positioned in different places relative to the router and switch:

```text
Placement 1: Traditional Enterprise Topology (Router at Edge)
[ ISP ] ───> [ Router ] ───> [ Physical Firewall ] ───> [ Switch ] ───> [ LAN Devices ]
* Router manages WAN connection & public routing.
* Physical Firewall acts as the secure middleman, filtering all traffic.
* The Firewall's LAN interface (or the Router) acts as the Default Gateway.

Placement 2: Edge Firewall Topology (Firewall acts as Router)
[ ISP ] ───> [ Physical Firewall (Gateway & Router) ] ───> [ Switch ] ───> [ LAN Devices ]
* A modern hardware firewall handles WAN, NAT, routing, and DHCP directly.
* The Firewall itself acts as the Default Gateway.

Placement 3: Small Business / Home Topology (Integrated Router/Firewall)
[ ISP ] ───> [ Integrated Router & Firewall Device ] ───> [ Switch ] ───> [ LAN Devices ]
* The router has a built-in software-based firewall engine.
* The integrated router acts as the Default Gateway.
```

---

### 4. Router/Firewall Creates the Local Network (LAN)
The gateway device creates a private network for the home or office.

```text
LAN Network Subnet:
192.168.1.0/24 (Allows IPs from 192.168.1.1 to 192.168.1.254)
```

#### Determining the Default Gateway (Router vs. Firewall)
The **Default Gateway** is the IP address that local devices use to send traffic out of their own subnet (e.g., to the internet or other internal subnets). Where this gateway points depends on the network architecture:

* **Case 1: The Router is the Default Gateway (Most Common / Standard Setup)**
  * **How it works:** The Router's LAN IP (e.g., `192.168.1.1`) is configured as the default gateway on all devices. 
  * **Traffic Flow:** Local devices send traffic directly to the Router. If a firewall is present, it is often placed *transparently* (in bridge mode) or traffic is routed through it at the boundary, but the devices themselves see the router as their gateway.
  * **Typical for:** Home networks, Small Offices, and basic networks.

* **Case 2: The Firewall is the Default Gateway (Secure / Enterprise Setup)**
  * **How it works:** The Firewall's LAN IP (e.g., `192.168.1.1`) is configured as the default gateway on all devices.
  * **Traffic Flow:** Devices send all out-of-subnet traffic directly to the Firewall first. The Firewall inspects the traffic against security policies (ACLs, malware scanning, web filtering) and, if allowed, forwards it to the Router (which then routes it to the WAN).
  * **Typical for:** Enterprise networks, banks, and security-focused organizations. This ensures internal network segmentation (routing between different VLANs) is fully inspected and secured.

---

### 5. Switch Connects Devices
The **Switch** is connected to the LAN port of the Firewall or Router.
* The switch works at Layer 2 (Data Link Layer) and routes packets locally using physical **MAC Addresses**.
* It physically expands the ports to connect PCs, Printers, CCTV cameras, and servers together.

---

### 5B. Hardware Classifications, Provisioning, & Port Mirroring Scopes

#### 1. Router Classifications
* **Edge / Border Router:** Placed at the WAN boundary. Handles BGP/MPLS tables, peers with external service providers, and routes traffic straight to ISP fiber links.
* **Core Router:** High-throughput internal backbone router that transfers packets between different corporate subnets, campus buildings, or regional sites.
* **Router Provisioning (ZTP vs. Manual Console):**
  * **ZTP (Zero Touch Provisioning):** Modern automated network provisioning. Upon power-on, a fresh router requests an IP via DHCP, receives TFTP server configurations, and downloads its routing image profile automatically without manual login.
  * **Manual Console Provisioning:** Traditional legacy setup. Requires connecting an RJ45-to-DB9 Console Cable to the physical Console Port of the router and using a terminal client (like PuTTY or TeraTerm) to program hostnames, enable secrets, and local interface configurations.

#### 2. Switch Classifications
* **Domestic (Unmanaged) Switch:** Plug-and-play Layer 2 forwarder. Cheap, operates with no configurable operating system, has no IP address, and does *not* support VLAN subnets, Port Security MAC limits, Link Aggregation, or SPAN port mirroring.
* **Managed Switch:** Configurable enterprise switch. Controlled via a dedicated Switch Virtual Interface (SVI) management IP address. Supports virtual terminal lines (VTY), VLAN networks, LACP Link Aggregation, Port Security protection rules, SNMP statistics, and SPAN mirroring sessions.

#### 3. Where to Apply Port Mirroring (SPAN Scopes)
To capture and inspect packets using a network sniffer (like Wireshark) or an Intrusion Detection System (IDS), you must select the correct switch interface based on the diagnostic objective:

1. **Ingress WAN Uplink Port:** Clone traffic going directly to/from the outer internet. Best for detecting incoming DDoS attacks, security scanning probes, or auditing connections to DMZ servers.
2. **Core-to-Distribution Switch Trunks:** Clone high-speed aggregate trunks between switch blocks. Best for monitoring lateral malware propagation and internal corporate data leaks.
3. **Database Server Access Ports:** Clone exact packets going to a database server. Best for conducting complete database query audits and catching insider data extraction without adding latency to requests.
4. **VoIP Gateway Ports:** Clone telephone gateway ports. Best for conducting voice quality diagnostics (analyzing RTP packet jitter, packet loss, or SIP signaling delays).

---

## Phase 2: Device Connection & IP Address Assignment

### 6. Host Connects to the Network
When a host (Laptop, Mobile, PC) connects via Wi-Fi or Ethernet, it needs an IP address. There are two distinct methods for assigning this: **Dynamic IP (DHCP)** or **Static IP (Manual)**.

| Feature | Dynamic IP (DHCP) | Static IP (Manual) |
| :--- | :--- | :--- |
| **How it is assigned** | Automatically by the router/firewall's DHCP server | Manually configured by the user/administrator |
| **Lifespan** | Temporary (leased; can change upon reconnecting) | Permanent (remains constant until changed) |
| **Management** | Centralized & hands-off | Decentralized & manual configuration |
| **IP Conflict Risk** | Extremely low (managed automatically by DHCP) | Higher (requires careful planning) |
| **Typical Use Cases** | Laptops, phones, smart bulbs, guest devices | Servers, Network Printers, NAS, CCTV cameras, Firewalls |

---

### Where Does the DHCP Server Reside (Stay)?
The DHCP server is the software service responsible for maintaining a pool of IP addresses and leasing them to devices. In a network, the DHCP server can reside ("stay") on several different devices depending on the network's scale and design:

1. **On the Router (Most Common for Home/SMB):** 
   * The router runs a built-in DHCP server. It automatically assigns IPs, default gateways, and DNS addresses to any device that connects.
2. **On the Firewall (Common for Managed Networks):**
   * If the firewall acts as the default gateway and manages different security zones (VLANs), it often runs the DHCP service to automatically assign IPs corresponding to each zone.
3. **On a Dedicated Local Server (Standard for Enterprise):**
   * Large companies run DHCP on dedicated server machines (e.g., Windows Server DHCP, Linux DHCPD, or InfoBlox). This allows advanced management, integration with corporate directories (Active Directory), and coordination with DNS servers.
4. **On a Layer 3 Switch:**
   * In networks with multiple subnets (VLANs), a Layer 3 switch can act as the DHCP server for local VLANs to reduce traffic going all the way up to the router.

---

### 7. The IP Allocation Process

#### Method A: Dynamic IP Allocation (DHCP - DORA Process)
If the host is set to "Obtain an IP address automatically", it performs the **DORA** handshake:

```mermaid
sequenceDiagram
    autonumber
    participant Host as Host Device (PC/Laptop)
    participant Server as Router/Firewall (DHCP Server)

    Host->>Server: DISCOVER (Broadcast: "Who can give me an IP?")
    Server->>Host: OFFER (Unicast: "I can give you 192.168.1.10")
    Host->>Server: REQUEST (Broadcast: "I would like to lease 192.168.1.10")
    Server->>Host: ACKNOWLEDGE (Unicast: "Confirmed! It's yours for 24h")
```

1. **Discover (D):** The host broadcasts a request looking for a DHCP server.
2. **Offer (O):** The DHCP server offers an available IP from its pool.
3. **Request (R):** The host requests to lease the offered IP.
4. **Acknowledge (A):** The DHCP server confirms the lease and locks the IP.

---

#### Method B: Static IP Allocation (Manual Configuration)
If a device needs a constant IP address (like a CCTV camera or server), it is manually configured:
* **Rule of Static IP Assignment:** The static IP must be **outside** the DHCP pool range (e.g., if DHCP pool is `192.168.1.100` to `.254`, assign Static IP as `192.168.1.50`) to avoid duplicate IP conflicts.
* **Manual Inputs Required:**
  * **IP Address:** e.g., `192.168.1.50`
  * **Subnet Mask:** `255.255.255.0`
  * **Default Gateway:** `192.168.1.1` (the Router or Firewall's LAN IP)
  * **DNS Server:** e.g., `8.8.8.8` (Google DNS)

---

### 8. Host Gets Full Network Details
Once assigned, the host has 4 crucial configurations:
* **IP Address:** The device's identity on the LAN (e.g., `192.168.1.10`).
* **Subnet Mask:** Defines the network boundaries (e.g., `255.255.255.0`).
* **Default Gateway:** The IP of the Router/Firewall (e.g., `192.168.1.1`) to send out-of-network traffic.
* **DNS Server:** Translates human-readable names (e.g., `google.com`) to IP addresses.

---

### 9. Understanding the Network Address, Broadcast Address, and Subnetting
Using the assigned IP and Subnet mask, the host calculates:
* **Network Address:** The ID of the subnet (Bitwise AND of IP and Mask) -> `192.168.1.0`.
* **Broadcast Address:** Used to send packets to all devices in the subnet -> `192.168.1.255`.

#### Common Subnet Masks and Host Capacities (CIDR Chart)
The Subnet Mask defines the size of the network. Below is a reference chart showing how different **CIDR (Classless Inter-Domain Routing)** notations map to subnet masks and the number of usable hosts:

| CIDR | Subnet Mask     | Hosts      |
| ---- | --------------- | ---------- |
| /8   | 255.0.0.0       | 16 Million |
| /16  | 255.255.0.0     | 65,534     |
| /24  | 255.255.255.0   | 254        |
| /25  | 255.255.255.128 | 126        |
| /26  | 255.255.255.192 | 62         |
| /27  | 255.255.255.224 | 30         |
| /28  | 255.255.255.240 | 14         |
| /29  | 255.255.255.248 | 6          |
| /30  | 255.255.255.252 | 2          |

---

## Phase 3: Outbound Internet Request

### 10. Host Wants Internet (DNS Resolution)
1. The user types `google.com` in their browser.
2. The browser asks the **DNS Server** (e.g., `8.8.8.8`) to resolve the domain.
3. The DNS server replies back with Google's IP address: `142.250.190.46`.

---

### 11. Host Checks the Destination IP
The host compares the destination IP (`142.250.190.46`) with its own network settings:
* **Question:** Is the destination IP inside the local network (`192.168.1.0/24`)?
* **Answer:** **No** (it belongs to the WAN).
* **Action:** The packet must be sent to the **Default Gateway** (e.g., `192.168.1.1`) to reach the outside internet.

---

### 12. Packet Goes to Switch
The host sends the packet to the Switch.
* The Switch reads the destination MAC Address (which points to the default gateway's physical port) and forwards the packet directly to the default gateway device (Firewall or Router).

---

### 13. Packet Passes Through Physical Firewall
If a dedicated **Physical/Hardware Firewall** is installed between the switch and the router:
1. The Firewall intercepts the outgoing packet.
2. It inspects the packet headers (Source IP, Destination IP, Source Port, Destination Port, Protocol) against its **Access Control Lists (ACLs)** and security rules.
3. If the packet complies with the policies (e.g., HTTP/HTTPS traffic is allowed), the firewall permits the packet to pass. If not, it drops/blocks the packet.

---

### 14. Router Receives and Routes the Packet
The Router receives the packet, inspects the destination IP address (`142.250.190.46`), checks its internal **Routing Table**, and prepares to send it out of the WAN port.

---

## Phase 4: Network Address Translation (NAT/PAT)

### 15. NAT (Network Address Translation) Happens
Local IP addresses (`192.168.1.x`) are private and cannot route over the public internet. The router (or edge firewall) performs NAT:
* It translates the packet's source IP from the private IP (`192.168.1.10`) to the public IP (`49.204.10.5`).

---

### 16. PAT (Port Address Translation) Handles Multiple Devices
Since multiple devices (PCs, laptops, phones) share a single Public IP address, the router uses **PAT (Port Address Translation)** to keep track of who requested what:
* It assigns a unique source port to each outbound request.

```text
PAT Translation Table Example:
Device 1 (Laptop) : 192.168.1.10:8080 ───> 49.204.10.5:5001
Device 2 (CCTV)   : 192.168.1.50:9000 ───> 49.204.10.5:5002
```

---

### 17. Packet Travels Through WAN to Server
The translated packet leaves the router's WAN port, travels through your ISP's network infrastructure, and moves across the global internet (WAN) until it reaches the destination server (e.g., Google's server).

---

## Phase 5: Response, Security Inspection, & Inbound Delivery

### 18. Server Responds to the Public IP
Google's server processes the request and sends the response packet back to your Public IP address and the specific port assigned during the PAT stage:

```text
Destination: 49.204.10.5:5001
```

---

### 19. Router Translates Address Back
The router receives the incoming packet on its WAN interface.
1. It looks up the port `5001` in its dynamic **PAT Table**.
2. It identifies that port `5001` maps back to the Laptop's private address `192.168.1.10:8080`.
3. It changes the destination IP back to `192.168.1.10` and forwards the packet toward the LAN.

---

### 20. Physical Firewall Inspects Return Traffic
Before entering the LAN, the incoming packet passes through the **Physical Firewall**:
1. The firewall uses **Stateful Packet Inspection (SPI)**.
2. It verifies that this incoming traffic is a direct response to a valid outbound request that was recently made by a local device.
3. If verified, the firewall allows the packet to pass. Any unsolicited incoming traffic (e.g., hacker scanning ports) is instantly blocked.

---

### 21. Switch Delivers Packet to Host
The packet arrives at the switch, which forwards it to the physical port connected to the laptop. The web browser receives the response and renders the webpage.

---

## Summary & Network Architecture

### Complete End-to-End Order Flow (With Dedicated Firewall)

```text
[ ISP (Provides Public IP: 49.204.10.5) ]
                    │
                    ▼
       [ Router (WAN Interface) ]
                    │
                    ▼
      [ Physical/Hardware Firewall ]  <--- Inspects & filters traffic
                    │
                    ▼
 [ Default Gateway LAN IP: 192.168.1.1 ] (May reside on Router or Firewall)
                    │
                    ▼
       [ Switch (Connects LAN Ports) ]
        ┌───────────┴───────────┐
        ▼                       ▼
 [ Device A: DHCP ]      [ Device B: Static ]
 (Gets 192.168.1.10)     (Gets 192.168.1.50)
        │                       │
        └───────────┬───────────┘
                    ▼
        [ Request internet: google.com ]
                    │
                    ▼
   [ Switch forwards to Default Gateway ]
                    │
                    ▼
   [ Physical Firewall Inspects Packet ]
                    │
                    ▼
[ Router NAT/PAT (Converts 192.168.1.10 -> 49.204.10.5:5001) ]
                    │
                    ▼
        [ WAN / Public Internet ]
                    │
                    ▼
      [ Google Server (Responds) ]
                    │
                    ▼
[ Router NAT/PAT (Converts 49.204.10.5:5001 -> 192.168.1.10) ]
                    │
                    ▼
   [ Physical Firewall Inspects Return Traffic ]
                    │
                    ▼
   [ Switch routes packet to Laptop ]
                    │
                    ▼
      [ User sees google.com website ]
```

---

### Real-World Example Parameters
* **Public IP (ISP):** `49.204.10.5`
* **Router WAN IP:** `49.204.10.5`
* **Physical Firewall IP:** `192.168.1.1` (acting as Default Gateway)
* **Subnet Mask:** `255.255.255.0`
* **Laptop (Dynamic IP via DHCP):** `192.168.1.10`
* **CCTV Camera (Static IP):** `192.168.1.50`

---

### Dedicated Physical Firewall Topology Diagram

This diagram shows how a dedicated hardware firewall acts as a security bridge between the router (which connects to the WAN) and the switch (which connects local devices).

```text
                     WAN / INTERNET
                           │
                 Public IP: 49.204.10.5
                           │
                      [ ROUTER ]
                 WAN IP:  49.204.10.5
                           │
                           ▼
             [ PHYSICAL HARDWARE FIREWALL ]
                 LAN IP (Gateway): 192.168.1.1
           (DHCP Server can reside here or on Router)
                           │
                           ▼
                       [ SWITCH ]
            ┌──────────────┼──────────────┐
            ▼              ▼              ▼
          [ PC1 ]       [ PC2 ]        [ CCTV ]
        (Dynamic IP)  (Dynamic IP)   (Static IP)
        192.168.1.10  192.168.1.11   192.168.1.50
```

---

## Example DHCP Configuration & Topology (Packet Tracer)

### Topology Diagram (Router, Switch, 4 PCs)

```mermaid
graph TD
    Router["Router (192.168.1.1)"]
    Switch["Switch"]
    PC1["PC 1 (DHCP)"]
    PC2["PC 2 (DHCP)"]
    PC3["PC 3 (DHCP)"]
    PC4["PC 4 (DHCP)"]
    Router ---|g0/0| Switch
    Switch --- PC1
    Switch --- PC2
    Switch --- PC3
    Switch --- PC4
```

### Network Details

*   **Router IP:** 192.168.1.1
*   **Network:** 192.168.1.0/24
*   **DHCP Range:** 192.168.1.2 - 192.168.1.254

### Router Configuration

**Step 1: Configure Router Interface**
```text
enable
configure terminal
interface g0/0
ip address 192.168.1.1 255.255.255.0
no shutdown
exit
```

**Step 2: Exclude Reserved IP Addresses**
```text
ip dhcp excluded-address 192.168.1.1 192.168.1.10
```

**Step 3: Create DHCP Pool**
```text
ip dhcp pool LAN
network 192.168.1.0 255.255.255.0
default-router 192.168.1.1
dns-server 8.8.8.8
exit
```

**Step 4: Save Configuration**
```text
end
write memory
```

### Client Setup (PCs)
1. Go to **Desktop → IP Configuration**.
2. Select **DHCP**. The PC will automatically receive an IP in the `192.168.1.x` range.

### Verification Commands (On Router)
*   `show ip dhcp binding` - Verify DHCP Leases
*   `show ip dhcp pool` - Verify DHCP Pool
*   `show ip interface brief` - Check Interface Status

---

## 16-Host Network Topology Example

This is an expanded version of the previous topology, featuring one router, one switch, and **16 host PCs**. The DHCP configuration remains identical, but the switch now provides connectivity for 16 dynamic hosts.

### Topology Diagram (Router, Switch, 16 PCs)

```mermaid
graph TD
    Router["Router (192.168.1.1)"]
    Switch["24-Port Switch"]
    
    %% 16 PCs
    PC1["PC 1 (DHCP)"]
    PC2["PC 2 (DHCP)"]
    PC3["PC 3 (DHCP)"]
    PC4["PC 4 (DHCP)"]
    PC5["PC 5 (DHCP)"]
    PC6["PC 6 (DHCP)"]
    PC7["PC 7 (DHCP)"]
    PC8["PC 8 (DHCP)"]
    PC9["PC 9 (DHCP)"]
    PC10["PC 10 (DHCP)"]
    PC11["PC 11 (DHCP)"]
    PC12["PC 12 (DHCP)"]
    PC13["PC 13 (DHCP)"]
    PC14["PC 14 (DHCP)"]
    PC15["PC 15 (DHCP)"]
    PC16["PC 16 (DHCP)"]

    %% Connections
    Router ---|g0/0| Switch
    Switch --- PC1
    Switch --- PC2
    Switch --- PC3
    Switch --- PC4
    Switch --- PC5
    Switch --- PC6
    Switch --- PC7
    Switch --- PC8
    Switch --- PC9
    Switch --- PC10
    Switch --- PC11
    Switch --- PC12
    Switch --- PC13
    Switch --- PC14
    Switch --- PC15
    Switch --- PC16
```

---

# Cisco Packet Tracer Lab Documentation

## DHCP Configuration and VLAN Configuration

---

# 1. DHCP Configuration on Router

## Network Details

| Device      | IP Address                   |
| ----------- | ---------------------------- |
| Router G0/0 | 192.168.1.1                  |
| Network     | 192.168.1.0/24               |
| DHCP Range  | 192.168.1.11 - 192.168.1.254 |

## Router Configuration

```bash
enable
configure terminal

interface g0/0
ip address 192.168.1.1 255.255.255.0
no shutdown

exit

ip dhcp excluded-address 192.168.1.1 192.168.1.10

ip dhcp pool LAN
network 192.168.1.0 255.255.255.0
default-router 192.168.1.1
dns-server 8.8.8.8

end
write memory
```

## Verification

```bash
show ip dhcp binding
show ip dhcp pool
show ip interface brief
```

---

# 2. Basic VLAN Configuration

## VLAN Creation

```bash
enable
configure terminal

vlan 10
name SALES

vlan 20
name HR

exit
```

## Verify VLAN

```bash
show vlan brief
```

---

# 3. Assign Ports to VLANs

### VLAN 10

```bash
interface range fa0/1-12
switchport mode access
switchport access vlan 10
exit
```

### VLAN 20

```bash
interface range fa0/13-24
switchport mode access
switchport access vlan 20
exit
```

### Verification

```bash
show vlan brief
```

---

# 4. Inter-VLAN Routing (Router-on-a-Stick)

## Switch Trunk Configuration

```bash
interface g0/1
switchport mode trunk
exit
```

## Router Configuration

```bash
interface g0/0
no shutdown

interface g0/0.10
encapsulation dot1Q 10
ip address 192.168.10.1 255.255.255.0

interface g0/0.20
encapsulation dot1Q 20
ip address 192.168.20.1 255.255.255.0
```

## Verification

```bash
show ip interface brief
```

---

# 5. DHCP for Multiple VLANs

## VLAN 10 DHCP

```bash
ip dhcp excluded-address 192.168.10.1 192.168.10.10

ip dhcp pool VLAN10
network 192.168.10.0 255.255.255.0
default-router 192.168.10.1
dns-server 8.8.8.8
```

## VLAN 20 DHCP

```bash
ip dhcp excluded-address 192.168.20.1 192.168.20.10

ip dhcp pool VLAN20
network 192.168.20.0 255.255.255.0
default-router 192.168.20.1
dns-server 8.8.8.8
```

## Verification

```bash
show ip dhcp binding
show ip dhcp pool
```

---

# 6. Useful Troubleshooting Commands

### Router

```bash
show ip interface brief
show running-config
show ip route
show ip dhcp binding
show ip dhcp pool
```

### Switch

```bash
show vlan brief
show interfaces trunk
show mac address-table
show running-config
```

### Connectivity Test

```bash
ping 192.168.10.1
ping 192.168.20.1
```

---

# Common Network Types

### Single LAN + DHCP

```mermaid
graph TD
    Router["Router(DHCP)"]
    Switch["Switch"]
    PCs["PCs (DHCP Clients)"]
    
    Router --- Switch
    Switch --- PCs
```

### Multiple VLANs

```mermaid
graph TD
    Router["Router"]
    Switch["Switch"]
    VLAN10["VLAN 10 PCs"]
    VLAN20["VLAN 20 PCs"]
    
    Router --- Switch
    Switch --- VLAN10
    Switch --- VLAN20
```

### Inter-VLAN Routing

```mermaid
graph TD
    Router["Router (Router-on-a-Stick)"]
    Switch["Switch(Trunk)"]
    VLAN10["VLAN 10 PCs"]
    VLAN20["VLAN 20 PCs"]
    
    Router ---|Trunk| Switch
    Switch ---|Access VLAN 10| VLAN10
    Switch ---|Access VLAN 20| VLAN20
```

This covers the most common Packet Tracer labs:

* Basic Router Configuration
* DHCP Server Configuration
* VLAN Creation
* Port Assignment
* Trunking
* Inter-VLAN Routing
* DHCP for Multiple VLANs
* Verification Commands

---

# Packet Tracer Configuration Cheat Sheet

This guide provides step-by-step instructions for setting up networks in Cisco Packet Tracer. It is divided into two parts: a basic "flat" network without VLANs, and an advanced network utilizing VLANs.

---

## Part 0: Initial Device Connection & CLI Modes

Before configuring a Router or Switch, you must physically connect to it and understand the Command Line Interface (CLI) modes.

### 1. How to Connect a PC to a Device (Console Connection)
In real life (and in Packet Tracer), you configure a brand new Router or Switch by connecting a laptop directly to it using a Console Cable.
1. Select the **Console Cable** (the light blue curved wire) in Packet Tracer.
2. Click on the **PC** and select the **RS 232** port.
3. Click on the **Router** or **Switch** and select the **Console** port (which is a special RJ45 management port).
4. Click on the PC -> go to the **Desktop** tab -> open the **Terminal** app.
5. Leave the default settings (Bits per second: 9600) and click **OK**. You are now in the device's CLI!

> [!TIP]
> **🌍 Real-World Connection:** In real life, you plug the RJ45 end of the console cable into the Switch/Router, and the other end into a **USB-to-Serial Adapter** connected to your laptop. Instead of the Packet Tracer Terminal app, you download a free program like **PuTTY** or Tera Term, select "Serial", set the speed to 9600 baud rate, and connect!

### 2. The Three Main CLI Modes
When you first connect, you start with very limited permissions. You must type commands to enter deeper configuration modes.

* **User EXEC Mode (Normal Mode)**
  * **Prompt:** `Router>`
  * **What it does:** Very limited checking. You cannot change any settings.
  * **Command to move deeper:** Type `enable` to enter Privileged mode.

* **Privileged EXEC Mode (Access/Enable Mode)**
  * **Prompt:** `Router#`
  * **What it does:** Allows you to run verification commands like `show running-config` or `show vlan brief`. You still cannot make changes here.
  * **Command to move deeper:** Type `configure terminal` to enter Global Config mode.

* **Global Configuration Mode (Config Mode)**
  * **Prompt:** `Router(config)#`
  * **What it does:** This is where you actually change the settings (IP addresses, VLANs, DHCP, etc.) that affect the whole device.
  * **Command to go back:** Type `exit` to go back one level, or `end` to jump straight back to Privileged EXEC mode (`#`).

### 3. Securing the Device (Admin & Passwords)
To protect your router or switch from unauthorized access, you should set up passwords. You must be in **Global Configuration Mode (`config#`)** to do this.

```text
! 1. Secure the Privileged EXEC Mode (Enable Password)
Router(config)# enable secret admin123

! 2. Secure the physical Console Port (The blue cable)
Router(config)# line console 0
Router(config-line)# password cisco
Router(config-line)# login
Router(config-line)# exit

! 3. Secure Remote Network Access (VTY / Telnet / SSH)
Router(config)# line vty 0 4
Router(config-line)# password cisco
Router(config-line)# login
Router(config-line)# exit

! 4. Encrypt all plain-text passwords so they don't show in the config
Router(config)# service password-encryption

! 5. Create Local Users with Specific Privilege Levels
! Level 1 = Normal User EXEC Mode (Limited) | Level 15 = Full Admin Privileged EXEC Mode
Router(config)# username admin privilege 15 secret adminpass
Router(config)# username guest privilege 1 secret guestpass

! 6. Force Console & VTY to require these local Usernames/Passwords
Router(config)# line console 0
Router(config-line)# login local
Router(config-line)# exit
Router(config)# line vty 0 4
Router(config-line)# login local
Router(config-line)# exit

! 7. Setup SSH (Secure Remote Access instead of Telnet)
! You must set a hostname and domain-name first!
Router(config)# hostname R1
R1(config)# ip domain-name mynetwork.com
R1(config)# crypto key generate rsa
! (When prompted for modulus size, enter 1024 or 2048)

! 8. Force VTY to ONLY accept SSH connections (Disable insecure Telnet)
R1(config)# line vty 0 4
R1(config-line)# transport input ssh
R1(config-line)# exit
```

> [!TIP]
> **Does this apply to Switches?**
> YES! The exact same commands for creating local users, securing the console, and enabling SSH apply perfectly to **Switches**. The only difference is that to SSH into a switch over a network, you must assign an IP address to its Management VLAN (e.g., `interface vlan 1`) so it has a network address.

---

## Part 1: Normal Connection (Without VLANs)

In this scenario, all devices belong to the same local area network (LAN). No special switch configuration is required because all switch ports default to VLAN 1.

**Topology:** Router `G0/0` --- Switch --- `PCs`
**Network:** `192.168.1.0/24` (Router IP: `192.168.1.1`)

### Step 1: Configure the Router Interface
Assign an IP address to the router interface connecting to the switch and turn it on.

```text
Router> enable
Router# configure terminal
Router(config)# interface g0/0
Router(config-if)# ip address 192.168.1.1 255.255.255.0
Router(config-if)# no shutdown
Router(config-if)# exit
```

### Step 2: Configure DHCP on the Router (Optional but Recommended)
Set up a DHCP pool so PCs get IP addresses automatically.

```text
Router(config)# ip dhcp excluded-address 192.168.1.1 192.168.1.10
Router(config)# ip dhcp pool LAN_POOL
Router(dhcp-config)# network 192.168.1.0 255.255.255.0
Router(dhcp-config)# default-router 192.168.1.1
Router(dhcp-config)# dns-server 8.8.8.8
Router(dhcp-config)# exit
Router(config)# end
Router# write memory
```

### Step 3: Configure the Switch
*For a basic network without VLANs, the switch is "plug-and-play" and requires no configuration.*

### Step 4: Configure the PCs
1. Open the PC in Packet Tracer.
2. Go to **Desktop** -> **IP Configuration**.
3. Select **DHCP** (it will request an IP from the router) OR select **Static** and enter an IP manually (e.g., `192.168.1.20`, Subnet: `255.255.255.0`, Gateway: `192.168.1.1`).

---

## Part 2: Advanced Connection (Adding VLANs)

In this scenario, we divide the switch into multiple logical networks (VLANs). A router is required to route traffic between the different VLANs (Router-on-a-Stick).

**Topology:** Router `G0/0` --- `(Trunk)` --- `G0/1` Switch `Fa0/1-10` --- `VLAN 10 PCs`
**Networks:** 
* VLAN 10 (Sales): `192.168.10.0/24` (Gateway: `192.168.10.1`)
* VLAN 20 (HR): `192.168.20.0/24` (Gateway: `192.168.20.1`)

### Step 1: Configure the Switch (Create VLANs & Assign Ports)

```text
Switch> enable
Switch# configure terminal

! Create VLANs
Switch(config)# vlan 10
Switch(config-vlan)# name SALES
Switch(config-vlan)# vlan 20
Switch(config-vlan)# name HR
Switch(config-vlan)# exit

! Assign Ports to VLAN 10
Switch(config)# interface range fa0/1-10
Switch(config-if-range)# switchport mode access
Switch(config-if-range)# switchport access vlan 10
Switch(config-if-range)# exit

! Assign Ports to VLAN 20
Switch(config)# interface range fa0/11-20
Switch(config-if-range)# switchport mode access
Switch(config-if-range)# switchport access vlan 20
Switch(config-if-range)# exit
```

### Step 2: Configure the Switch (Trunk Port)
The port connecting to the router must be a "trunk" port to carry traffic for all VLANs.

```text
Switch(config)# interface g0/1
Switch(config-if)# switchport mode trunk
Switch(config-if)# exit
Switch(config)# end
Switch# write memory
```

### Step 3: Configure the Router (Router-on-a-Stick)
The router's physical interface is turned on, but IP addresses are assigned to virtual "sub-interfaces" using 802.1Q encapsulation.

```text
Router> enable
Router# configure terminal

! Turn on the main physical interface
Router(config)# interface g0/0
Router(config-if)# no shutdown
Router(config-if)# exit

! Configure Sub-interface for VLAN 10
Router(config)# interface g0/0.10
Router(config-subif)# encapsulation dot1Q 10
Router(config-subif)# ip address 192.168.10.1 255.255.255.0
Router(config-subif)# exit

! Configure Sub-interface for VLAN 20
Router(config)# interface g0/0.20
Router(config-subif)# encapsulation dot1Q 20
Router(config-subif)# ip address 192.168.20.1 255.255.255.0
Router(config-subif)# exit
Router(config)# end
Router# write memory
```

### Step 4: Verify Connections
* PCs in VLAN 10 should use Gateway `192.168.10.1`.
* PCs in VLAN 20 should use Gateway `192.168.20.1`.
* Test by using the `ping` command from a PC in VLAN 10 to a PC in VLAN 20.

---

# Cisco Packet Tracer Lab – Full VLAN + Router + DHCP Configuration

## Topology

```mermaid
graph TD
    Router["Router (G0/0)"]
    Switch["Switch (G0/1 trunk)"]
    
    subgraph "VLAN 10 (SALES)"
        PC1["PC1 (Fa0/1)"]
        PC2["PC2 (Fa0/2)"]
    end
    
    subgraph "VLAN 20 (HR)"
        PC3["PC3 (Fa0/3)"]
        PC4["PC4 (Fa0/4)"]
    end

    Router ---|G0/0 to G0/1| Switch
    
    Switch --- PC1
    Switch --- PC2
    Switch --- PC3
    Switch --- PC4
```

---

# IP Addressing Scheme

| VLAN    | Network         | Gateway      |
| ------- | --------------- | ------------ |
| VLAN 10 | 192.168.10.0/24 | 192.168.10.1 |
| VLAN 20 | 192.168.20.0/24 | 192.168.20.1 |

---

# Switch Configuration

Enter configuration mode:

```bash
enable
configure terminal
```

## Create VLANs

```bash
vlan 10
name SALES
exit

vlan 20
name HR
exit
```

## Assign Ports to VLAN 10

```bash
interface range fa0/1-2
switchport mode access
switchport access vlan 10
exit
```

## Assign Ports to VLAN 20

```bash
interface range fa0/3-4
switchport mode access
switchport access vlan 20
exit
```

## Configure Trunk Port to Router

> [!NOTE]
> **Why do we need a Trunk Port?**
> The router only has one physical cable connecting to the switch (e.g., `g0/1`). If this was an "Access" port, it could only carry traffic for ONE VLAN. By making it a "Trunk" port, the switch tags the traffic with its VLAN ID (like "10" or "20"). This allows traffic from multiple VLANs to travel over the single cable simultaneously, and the router uses the tags to process the data correctly.

```bash
interface g0/1
switchport mode trunk
exit
```

## Save Configuration

```bash
end
write memory
```

---

# Router Configuration

Enter configuration mode:

```bash
enable
configure terminal
```

## Enable Physical Interface

```bash
interface g0/0
no shutdown
exit
```

---

## Configure VLAN 10 Subinterface

```bash
interface g0/0.10
encapsulation dot1Q 10
ip address 192.168.10.1 255.255.255.0
exit
```

---

## Configure VLAN 20 Subinterface

```bash
interface g0/0.20
encapsulation dot1Q 20
ip address 192.168.20.1 255.255.255.0
exit
```

---

# Configure DHCP for VLAN 10

```bash
ip dhcp excluded-address 192.168.10.1 192.168.10.10

ip dhcp pool VLAN10
network 192.168.10.0 255.255.255.0
default-router 192.168.10.1
dns-server 8.8.8.8
```

---

# Configure DHCP for VLAN 20

```bash
ip dhcp excluded-address 192.168.20.1 192.168.20.10

ip dhcp pool VLAN20
network 192.168.20.0 255.255.255.0
default-router 192.168.20.1
dns-server 8.8.8.8
```

---

# Save Router Configuration

```bash
end
write memory
```

---

# PC Configuration

For each PC:

1. Desktop
2. IP Configuration
3. Select **DHCP**

Expected addresses:

### VLAN 10 PCs

```text
PC1 → 192.168.10.x
PC2 → 192.168.10.x
Gateway → 192.168.10.1
```

### VLAN 20 PCs

```text
PC3 → 192.168.20.x
PC4 → 192.168.20.x
Gateway → 192.168.20.1
```

---

# Scaling to 4 VLANs (Multi-Port Assignment)

In this advanced scenario, we create 4 distinct VLANs on a single switch, assign 4 individual switch ports to those 4 different VLANs, and configure the router with 4 sub-interfaces to route traffic between all of them.

## 1. Switch Configuration (4 VLANs)

```bash
! Create the VLANs
vlan 10
 name SALES
vlan 20
 name HR
vlan 30
 name IT
vlan 40
 name GUEST
exit

! Assign 4 individual ports to 4 different VLANs
interface fa0/1
 switchport mode access
 switchport access vlan 10

interface fa0/2
 switchport mode access
 switchport access vlan 20

interface fa0/3
 switchport mode access
 switchport access vlan 30

interface fa0/4
 switchport mode access
 switchport access vlan 40
exit

! Trunk to Router
interface g0/1
 switchport mode trunk
exit
```

## 2. Router Configuration (4 Sub-Interfaces)

```bash
! Turn on the main physical interface
interface g0/0
 no shutdown

! Sub-interface for VLAN 10 (SALES)
interface g0/0.10
 encapsulation dot1Q 10
 ip address 192.168.10.1 255.255.255.0

! Sub-interface for VLAN 20 (HR)
interface g0/0.20
 encapsulation dot1Q 20
 ip address 192.168.20.1 255.255.255.0

! Sub-interface for VLAN 30 (IT)
interface g0/0.30
 encapsulation dot1Q 30
 ip address 192.168.30.1 255.255.255.0

! Sub-interface for VLAN 40 (GUEST)
interface g0/0.40
 encapsulation dot1Q 40
 ip address 192.168.40.1 255.255.255.0
```

---

# Advanced Topology: Multi-Switch VLAN Architecture (Core-Access)

In larger networks, a single switch is insufficient. This scenario demonstrates a **Star Topology**:
- **1 Core Switch (S1)** connects to the Router and two Access Switches.
- **2 Access Switches (S2 & S3)** connect to the Core Switch and provide ports for PCs.
- **Trunk links** are used between all switches to allow VLAN traffic to traverse the network.

## 1. Core Switch (S1) Configuration

The Core Switch must know about all VLANs and configure trunks to the router and all access switches.

```bash
enable
configure terminal

! Create all VLANs
vlan 10
 name SALES
vlan 20
 name HR
vlan 30
 name IT
vlan 40
 name GUEST
exit

! Trunk to Router
interface g0/1
 switchport mode trunk
exit

! Trunks to Access Switches (S2 and S3)
interface range fa0/1-2
 switchport mode trunk
exit

end
write memory
```

## 2. Access Switch 1 (S2) Configuration

S2 handles VLAN 10 and 20. It needs a trunk to the core, and access ports for the PCs.

```bash
enable
configure terminal

! Create local VLANs
vlan 10
vlan 20
exit

! Trunk to Core Switch
interface g0/1
 switchport mode trunk
exit

! Assign Access Ports
interface fa0/1
 switchport mode access
 switchport access vlan 10

interface fa0/2
 switchport mode access
 switchport access vlan 20
exit

end
write memory
```

## 3. Access Switch 2 (S3) Configuration

S3 handles VLAN 30 and 40. Similar to S2, it needs a trunk up and access ports down.

```bash
enable
configure terminal

! Create local VLANs
vlan 30
vlan 40
exit

! Trunk to Core Switch
interface g0/1
 switchport mode trunk
exit

! Assign Access Ports
interface fa0/1
 switchport mode access
 switchport access vlan 30

interface fa0/2
 switchport mode access
 switchport access vlan 40
exit

end
write memory
```

## 4. Router Configuration

The Router configuration is identical to the standard Router-on-a-Stick setup! It simply needs 4 sub-interfaces on its physical port (e.g., `g0/0.10`, `g0/0.20`, `g0/0.30`, `g0/0.40`) with `encapsulation dot1Q` matching the VLAN IDs.

---

# Advanced Security: Switch Port Security

Port Security protects your access switches from unauthorized users plugging in their own devices. We will use the **Sticky MAC** method so the switch automatically learns and locks to the first device that connects.

## Enable Port Security on an Access Port

```bash
enable
configure terminal
interface fa0/1

! Ensure the port is an access port
switchport mode access

! Enable port security
switchport port-security

! Set max devices to 1
switchport port-security maximum 1

! Learn MAC dynamically and save to running-config (Sticky)
switchport port-security mac-address sticky

! Action if a different MAC connects
switchport port-security violation shutdown
exit
end
write memory
```

## Switch Port Mirroring (SPAN)

**Port Mirroring** (also known as **SPAN** - Switched Port Analyzer on Cisco devices) is a diagnostic technique that clones traffic from one or more source interfaces and duplicates it to a destination interface connected to an IDS, IPS, or a packet analysis host (running sniffer software like Wireshark) for troubleshooting or threat investigation.

### Configure SPAN on an Access Switch

```bash
enable
configure terminal

! 1. Define the source interface to monitor (capturing both incoming Rx and outgoing Tx packets)
monitor session 1 source interface fa0/1 both

! 2. Define the destination port where your traffic analyzer/IDS is connected
monitor session 1 destination interface fa0/24
exit
end
write memory
```

### Verification & Troubleshooting

To inspect the status of your monitoring sessions, run this command on the switch:

```bash
show monitor session 1
```

Expected output:

```text
Session 1
---------
Type                   : Local Session
Source Ports           :
    Both               : Fa0/1
Destination Ports      : Fa0/24
```

---

# Advanced Routing: OSPF Dynamic Routing

When connecting multiple routers (e.g. HQ to Branch), static routes become impossible to manage. We use OSPF to dynamically share networks between routers over a WAN link.

## Configure OSPF on Router 1 (HQ)

Assuming R1 has LAN `192.168.1.0/24` and WAN `10.1.1.0/30`. We must use **wildcard masks** (inverse of subnet mask) to advertise.

```bash
enable
configure terminal

! Start OSPF process 1
router ospf 1

! Advertise LAN
network 192.168.1.0 0.0.0.255 area 0

! Advertise WAN
network 10.1.1.0 0.0.0.3 area 0
exit
end
write memory
```

## Configure OSPF on Router 2 (Branch)

Assuming R2 has LAN `192.168.2.0/24` and WAN `10.1.1.0/30`.

```bash
enable
configure terminal

! Start OSPF process 1
router ospf 1

! Advertise LAN
network 192.168.2.0 0.0.0.255 area 0

! Advertise WAN
network 10.1.1.0 0.0.0.3 area 0
exit
end
write memory
```

---

# THE CAPSTONE: Full Enterprise Network Configuration

This combines the ISP Edge, Hardware Firewall, Core Router (DHCP & Inter-VLAN Routing), Switch (VLANs), and NAT/PAT translation into one massive deployment.

---

## Enterprise Topology Placement Architectures

When designing and deploying corporate networks, the positioning of physical routers and firewalls changes based on scale, cost constraints, and technology standards. Below are the three primary architectural placements used today:

### Option 1: Traditional Architecture
```text
Internet ──> Router ──> Firewall ──> Core Switch ──> Access Switches ──> End Devices
```
* **Why?** The dedicated Router connects directly to the ISP to manage public routing tables and gateway protocols. The physical Firewall sits right behind it to scrub and inspect all clean traffic before entering the internal network.

### Option 2: Modern Consolidated Architecture
```text
Internet ──> Next-Gen Firewall (NGFW) ──> Core Switch ──> Access Switches ──> End Devices
```
* **Why?** Next-Generation Firewalls (such as *FortiGate*, *Palo Alto*, *Sophos*, *Cisco Firepower*) feature high-performance routing engines capable of handles BGP, OSPF, and NAT natively, eliminating the need for a separate physical router entirely.

### Option 3: Large Enterprise / Carrier Architecture
```text
Internet ──> Edge Router ──> Firewall ──> Core Switch
```
* **Why?** The high-speed Edge Router handles the pure carrier-grade WAN peerings (BGP/MPLS transit routes) while the dedicated firewall acts exclusively as a security zone boundary focused completely on deep packet inspection (DPI) and threat mitigation.

---

## ⚙️ Cisco CLI Configurations for Placement Options

### Option 1: Traditional Layout Config (Separate Router & Firewall)
```bash
! 1. ON THE EDGE ROUTER (Handles public NAT/PAT & routing)
interface Gig0/0
 description ISP_WAN_CONNECTION
 ip address 203.0.113.2 255.255.255.252
 ip nat outside
 no shutdown
exit

interface Gig0/1
 description TRANSIT_TO_FIREWALL
 ip address 10.0.0.1 255.255.255.252
 ip nat inside
 no shutdown
exit

ip route 0.0.0.0 0.0.0.0 203.0.113.1

! 2. ON THE PHYSICAL ASA FIREWALL (Perimeter Threat Control)
interface Gig0/0
 nameif outside
 security-level 0
 ip address 10.0.0.2 255.255.255.252
 no shutdown
exit

interface Gig0/1
 nameif inside
 security-level 100
 ip address 192.168.1.1 255.255.255.0
 no shutdown
exit
```

### Option 2: Modern Layout Config (Consolidated Next-Gen Firewall)
```bash
! ON THE PERIMETER ASA FIREWALL (Handles all routing, NAT, and security natively)
interface Gig0/0
 nameif outside
 security-level 0
 ip address 203.0.113.2 255.255.255.252
 no shutdown
exit

interface Gig0/1
 nameif inside
 security-level 100
 ip address 192.168.1.1 255.255.255.0
 no shutdown
exit

! Enable Dynamic PAT / Overload on the Firewall's outside edge
object network INTERNAL_LAN
 subnet 192.168.1.0 255.255.255.0
 nat (inside,outside) dynamic interface
exit

! Default route pointing directly to public ISP gateway
route outside 0.0.0.0 0.0.0.0 203.0.113.1
```

### Option 3: Large Enterprise Layout Config (Edge Router BGP Peering)
```bash
! ON THE HIGH-PERFORMANCE EDGE ROUTER (Handles optical carrier BGP peerings)
interface Gig0/0
 description WAN_ISP_PEERING
 ip address 203.0.113.2 255.255.255.252
 no shutdown
exit

interface Gig0/1
 description TRANSIT_TO_PERIMETER_FW
 ip address 198.51.100.1 255.255.255.252
 no shutdown
exit

router bgp 65000
 neighbor 203.0.113.1 remote-as 64512
 neighbor 203.0.113.1 description ISP_PRIMARY_PEER
 network 198.51.100.0 mask 255.255.255.0
exit

! ON THE DEDICATED ASA FIREWALL (Securing the corporate boundary)
interface Gig0/0
 nameif outside
 security-level 0
 ip address 198.51.100.2 255.255.255.252
 no shutdown
exit
```

---

## 🛡️ Inbound vs. Outbound Firewall Security Rules

Stateful packet inspection (SPI) firewalls examine the direction of the initial connection request to apply security rules.

### 1. Inbound Security Rules (Untrusted ➔ Trusted)
* **What they do:** Control connection attempts initiated by external internet hosts entering your private network.
* **Default State:** **Strictly Blocked** (Implicit Deny). 
* **When to configure:** Only when you host services that public users must access (e.g. web servers). You must explicitly configure a rule allowing traffic on specific destination ports only.
* **Cisco ASA Configuration:**
```bash
! Allow external users to access HTTP (port 80) on DMZ Web Server
access-list OUTSIDE_INBOUND extended permit tcp any host 192.168.30.80 eq 80

! Apply the ruleset to the outside interface
access-group OUTSIDE_INBOUND in interface outside
```

### 2. Outbound Security Rules (Trusted ➔ Untrusted)
* **What they do:** Control connection attempts initiated by internal private LAN users going out to the public internet.
* **Default State:** **Allowed**. Stateful firewalls trust high-security levels (inside = 100) communicating with low-security levels (outside = 0).
* **When to configure:** To prevent employees from visiting blacklisted/malicious IP addresses, blocking specific protocols (e.g., blocking outgoing SMTP to stop spam bots), or filtering applications.
* **Cisco ASA Configuration:**
```bash
! Block internal LAN workstations from communicating with a known malicious host
access-list INSIDE_OUTBOUND extended deny ip any host 198.51.100.42

! Permit all other legitimate outgoing traffic
access-list INSIDE_OUTBOUND extended permit ip any any

! Apply the ruleset to the inside interface
access-group INSIDE_OUTBOUND in interface inside
```

---

## 📣 Interview Prep: Router vs. Firewall Placement

> [!IMPORTANT]
> **Q: "Where are the router and firewall placed in a corporate network architecture?"**
> 
> **A:** "In a **Traditional corporate layout**, the boundary Router connects directly to the ISP to route traffic, and the Firewall sits behind the Router to secure the internal network. Traffic flow travels as:
> `Internet ──> Router ──> Firewall ──> Core Switch ──> Access Switch ──> End Devices`
> 
> However, in a **Modern unified layout**, Next-Generation Firewalls (NGFW) combine routing and security. In these consolidated environments, the firewall connects directly to the ISP edge, simplifying the flow to:
> `Internet ──> Firewall ──> Core Switch ──> Access Switch ──> End Devices`
> 
> Both architectural answers are fully correct depending on the scale and consolidation requirements of the organization."

> [!TIP]
> **💡 Hardware vs. Software Firewall in this Capstone:**
> In a real-world enterprise deployment of this Capstone, the boundary **FW** node represents a physical **Hardware Firewall appliance** (e.g., *FortiGate 60F* or *Palo Alto PA-440*). However, if you are building this as a virtual sandbox, homelab, or Proxmox environment, you will commonly deploy a **Software/Virtual Firewall VM** (e.g., *pfSense*, *OPNsense*, or *Palo Alto VM-Series*) to handle the exact same routing and security filtering policies.

> [!NOTE]
> **🌐 What is a DMZ (Demilitarized Zone)?**
> A **DMZ (Demilitarized Zone)** is an isolated logical subnet that acts as a secure buffer zone between the untrusted public Internet (WAN) and a company's secure internal private local network (LAN).
> * **The Purpose:** Public-facing services (like the Web and Finance servers in this Capstone) must be accessible from the internet. If placed inside your internal LAN, any compromise exposes employee laptops and secure databases. Isolating them in the DMZ contains all security risks.
> * **The Flow Restriction:** Firewall rules allow internet users to connect to the DMZ (e.g., HTTPS port 443) but *never* allow them to reach the internal LAN directly. Furthermore, if a server inside the DMZ is compromised, the firewall blocks it from initiating any connections into the internal LAN, trapping the attacker inside the DMZ.
> * **🏦 Bank Lobby Analogy:** Think of a DMZ like a **secure bank lobby vestibule**. Street visitors (Internet) are allowed to walk into the lobby to talk to the receptionist (Web Server), but they are completely blocked by heavy security doors from walking back into the cash vault or employee back offices (secure internal LAN).

## Step 1: Edge NGFW Interface Setup

Configure the public WAN interface directly on the Firewall facing the ISP, then configure the Inside sub-interfaces on the physical Trunk link to serve as the default gateways for your VLAN subnets.

```bash
enable
configure terminal

! 1. WAN Interface facing ISP
interface Gig0/0
 description OUTSIDE_ISP_WAN
 ip address 203.0.113.2 255.255.255.252
 ip nat outside
 no shutdown
exit

! 2. Inside Trunk Interface facing Core Switch
interface Gig0/1
 description INSIDE_CORE_TRUNK
 no shutdown
exit

! 3. Sub-interfaces for VLAN 10 (Sales) and VLAN 20 (HR) Gateways
interface Gig0/1.10
 encapsulation dot1Q 10
 ip address 192.168.10.1 255.255.255.0
 ip nat inside
exit

interface Gig0/1.20
 encapsulation dot1Q 20
 ip address 192.168.20.1 255.255.255.0
 ip nat inside
exit

! Default Route pointing to ISP Gateway
ip route 0.0.0.0 0.0.0.0 203.0.113.1
```

## Step 2: Unified NAT/PAT & DHCP Server

Enable PAT (Overload) directly on the Firewall edge to translate your private VLAN ranges, then set up the local DHCP server pools to allocate network profiles to workstations automatically.

```bash
! 1. NAT/PAT (Overload) Configuration
access-list 1 permit 192.168.10.0 0.0.0.255
access-list 1 permit 192.168.20.0 0.0.0.255
ip nat inside source list 1 interface Gig0/0 overload

! 2. DHCP Address Allocation Server
ip dhcp excluded-address 192.168.10.1 192.168.10.10
ip dhcp excluded-address 192.168.20.1 192.168.20.10

! DHCP Pool for Sales (VLAN 10)
ip dhcp pool SALES_POOL
 network 192.168.10.0 255.255.255.0
 default-router 192.168.10.1
 dns-server 8.8.8.8
exit

! DHCP Pool for HR (VLAN 20)
ip dhcp pool HR_POOL
 network 192.168.20.0 255.255.255.0
 default-router 192.168.20.1
 dns-server 8.8.8.8
exit
```

## Step 3: Core Switch Uplink & VLANs

On the central Core Switch, declare the broadcast VLAN IDs, configure the trunk link pointing directly to the Edge Firewall trunk interface, and enable trunks on the links going to the Access Switches.

```bash
enable
configure terminal

! Declare VLANs
vlan 10
 name SALES
vlan 20
 name HR
exit

! Trunk port connected to Firewall
interface Gig0/1
 switchport mode trunk
 switchport trunk allowed vlan 10,20
exit

! Trunk ports connected to Access Switches
interface range Gig0/2 - 3
 switchport mode trunk
 switchport trunk allowed vlan 10,20
exit
```

## Step 4: Access Switches & End Ports

On the secondary access switches, establish the trunks back to the Core Switch, and map your user workstation ports directly to the Sales (VLAN 10) and HR (VLAN 20) broadcast domains.

```bash
! 1. ON ACCESS SWITCH 1 (Sales)
enable
configure terminal
vlan 10
 name SALES
exit

interface Gig0/1  # Trunk link to Core Switch
 switchport mode trunk
exit

interface Fa0/1   # Port for PC1
 switchport mode access
 switchport access vlan 10
exit

! 2. ON ACCESS SWITCH 2 (HR)
enable
configure terminal
vlan 20
 name HR
exit

interface Gig0/1  # Trunk link to Core Switch
 switchport mode trunk
exit

interface Fa0/1   # Port for PC2
 switchport mode access
 switchport access vlan 20
exit
```

## Step 5: Firewall Security Rules (Inbound & Outbound ACLs)

Apply security traffic rules on your consolidated boundary Firewall interfaces to manage inbound public connections and protect internal hosts.

```bash
! 1. INBOUND POLICY: Permit web traffic (Port 80) to DMZ Server (e.g. 192.168.10.80)
access-list OUTSIDE_INBOUND extended permit tcp any host 192.168.10.80 eq 80
access-group OUTSIDE_INBOUND in interface outside

! 2. OUTBOUND POLICY: Block connection to malicious IP, allow all other outgoing traffic
access-list INSIDE_OUTBOUND extended deny ip any host 198.51.100.42
access-list INSIDE_OUTBOUND extended permit ip any any
access-group INSIDE_OUTBOUND in interface inside
```

---

# PHASE 24: Traditional Enterprise Capstone (Multi-Device Layout)

This architecture walks through the classic, high-performance enterprise standard where routing, firewall inspection, and switching are dedicated to separate physical devices:

```text
[ ISP ] ──> [ Edge Router (R1) ] ──> [ Firewall ] ──> [ Core Router (R2) ] ──> [ Core Switch ] ──> [ Access Switches ] ──> [ PCs ]
```

## Step 1: Edge Router Setup (WAN & NAT)

The dedicated Edge Router (R1) connects directly to the ISP. It manages WAN routing and performs NAT/PAT overload to translate internal private ranges into the public IP.

```bash
enable
configure terminal

! 1. WAN Interface facing ISP
interface Gig0/0
 description OUTSIDE_ISP
 ip address 203.0.113.2 255.255.255.252
 ip nat outside
 no shutdown
exit

! 2. Downstream interface facing Firewall outside
interface Gig0/1
 description TRANSIT_TO_FW_OUTSIDE
 ip address 10.0.0.1 255.255.255.252
 ip nat inside
 no shutdown
exit

! 3. Default route pointing to ISP public gateway
ip route 0.0.0.0 0.0.0.0 203.0.113.1

! 4. Static transit routes pointing internal subnets down to the Firewall
ip route 192.168.10.0 255.255.255.0 10.0.0.2
ip route 192.168.20.0 255.255.255.0 10.0.0.2

! 5. Dynamic NAT/PAT overload
access-list 1 permit 192.168.10.0 0.0.0.255
access-list 1 permit 192.168.20.0 0.0.0.255
ip nat inside source list 1 interface Gig0/0 overload
```

## Step 2: Perimeter Hardware Firewall

The Perimeter Firewall acts as the security zone boundary, separating the untrusted outside link (Edge Router) from the trusted internal networks (Core Router).

```bash
! 1. Outside Interface facing Edge Router
interface Gig0/0
 nameif outside
 security-level 0
 ip address 10.0.0.2 255.255.255.252
 no shutdown
exit

! 2. Inside Interface facing Core Router
interface Gig0/1
 nameif inside
 security-level 100
 ip address 10.1.1.1 255.255.255.252
 no shutdown
exit

! 3. Default Route pointing to Edge Router IP
route outside 0.0.0.0 0.0.0.0 10.0.0.1

! 4. Static route pointing to internal LANs via Core Router
route inside 192.168.10.0 255.255.255.0 10.1.1.2
route inside 192.168.20.0 255.255.255.0 10.1.1.2
```

## Step 3: Core Router (Inter-VLAN & DHCP)

The Core Router (R2) handles local Inter-VLAN routing (Router-on-a-Stick) and acts as the DHCP server leasing address profiles to workstations.

```bash
enable
configure terminal

! 1. Uplink Interface connecting to Firewall inside
interface Gig0/0
 description UPLINK_TO_FW
 ip address 10.1.1.2 255.255.255.252
 no shutdown
exit

! 2. Default route pointing up to Firewall
ip route 0.0.0.0 0.0.0.0 10.1.1.1

! 3. DHCP IP Address Pools
ip dhcp excluded-address 192.168.10.1 192.168.10.10
ip dhcp excluded-address 192.168.20.1 192.168.20.10

ip dhcp pool SALES_LAN
 network 192.168.10.0 255.255.255.0
 default-router 192.168.10.1
 dns-server 8.8.8.8
exit

ip dhcp pool HR_LAN
 network 192.168.20.0 255.255.255.0
 default-router 192.168.20.1
 dns-server 8.8.8.8
exit

! 4. Sub-interfaces connecting to Core Switch (802.1Q)
interface Gig0/1
 no shutdown
exit
interface Gig0/1.10
 encapsulation dot1Q 10
 ip address 192.168.10.1 255.255.255.0
exit
interface Gig0/1.20
 encapsulation dot1Q 20
 ip address 192.168.20.1 255.255.255.0
exit
```

## Step 4: Core & Access Switch VLANs

Create VLANs on the Switches, trunk the links between switchboards, and assign client devices to access ports.

```bash
! 1. ON THE CORE SWITCH (Trunk Distribution)
enable
configure terminal
vlan 10
 name SALES
vlan 20
 name HR
exit

interface Gig0/1  # Uplink trunk to Core Router
 switchport mode trunk
exit
interface range Gig0/2 - 3  # Downlink trunks to Access SW1/SW2
 switchport mode trunk
exit

! 2. ON ACCESS SWITCH 1 (Sales)
enable
configure terminal
vlan 10
 name SALES
exit

interface Gig0/1  # Trunk uplink to Core SW
 switchport mode trunk
exit
interface Fa0/1   # Access port for PC1
 switchport mode access
 switchport access vlan 10
exit
```

## Step 5: Firewall Security Rules (Inbound & Outbound ACLs)

Apply security traffic rules on your physical Firewall interfaces to filter public inbound packets and protect internal LANs.

```bash
! Inbound rule: Allow external HTTP to DMZ Web Server (e.g. 192.168.10.80)
access-list OUTSIDE_INBOUND extended permit tcp any host 192.168.10.80 eq 80
access-group OUTSIDE_INBOUND in interface outside

! Outbound rule: Block connection to malicious host, permit all other outgoing traffic
access-list INSIDE_OUTBOUND extended deny ip any host 198.51.100.42
access-list INSIDE_OUTBOUND extended permit ip any any
access-group INSIDE_OUTBOUND in interface inside
```

---

# Verification Commands

## Switch

```bash
show vlan brief
show interfaces trunk
show running-config
```

Expected:

```text
VLAN 10 : Fa0/1 Fa0/2
VLAN 20 : Fa0/3 Fa0/4
```

---

## Router

```bash
show ip interface brief
```

Expected:

```text
Gig0/0        up up
Gig0/0.10     up up
Gig0/0.20     up up
```

---

## Check DHCP

```bash
show ip dhcp binding
show ip dhcp pool
```

---

## Test Connectivity

From PC1:

```text
ping 192.168.10.1
ping 192.168.20.1
ping PC3 IP
```

Because the router is performing Inter-VLAN Routing, VLAN 10 and VLAN 20 can communicate with each other.

---

# Lab Concepts Covered

✅ VLAN Creation
✅ Access Ports
✅ Trunk Port
✅ Router-on-a-Stick
✅ DHCP Server on Router
✅ Multiple DHCP Pools
✅ Inter-VLAN Routing
✅ Connectivity Testing
✅ Configuration Verification Commands

---

# Troubleshooting & Verification Guide

To verify that your Router, Switch, and Host configurations are working perfectly, you need to check specific things on each separate device.

## 1. What to check on the SWITCH
Click on the Switch, go to the **CLI** tab, and run these commands:
* **`show vlan brief`** 
  * *What to check:* Make sure `VLAN 10` and `VLAN 20` exist, and that your PC ports (like `Fa0/1`, `Fa0/2`) are assigned to the correct VLAN.
* **`show interfaces trunk`**
  * *What to check:* Ensure the port connected to the router (e.g., `G0/1`) shows up under "Port" and its status is **trunking**. If it's missing, the router won't receive VLAN traffic.

## 2. What to check on the ROUTER
Click on the Router, go to the **CLI** tab, and run these commands:
* **`show ip interface brief`**
  * *What to check:* Look at your sub-interfaces (like `Gig0/0.10` and `Gig0/0.20`). Make sure they have the correct IP addresses (e.g., 192.168.10.1) and their Status/Protocol both say **"up"**.
* **`show ip dhcp binding`**
  * *What to check:* This shows the IP addresses the router has successfully handed out to the PCs. If this is empty, your DHCP or Trunk isn't working.
* **`show ip route`**
  * *What to check:* Look for the `C` (Connected) routes. You should see both the `192.168.10.0` and `192.168.20.0` networks connected to their respective sub-interfaces.

## 3. What to check on the HOST (PC)
Click on a PC, go to the **Desktop** tab, and open the **Command Prompt**:
* **`ipconfig`**
  * *What to check:* Verify that the PC actually received an **IPv4 Address**, **Subnet Mask**, and **Default Gateway**. If it says `169.254.x.x` (APIPA), the PC failed to reach the DHCP server on the router.
* **`ping 192.168.10.1`** (or whatever its Default Gateway is)
  * *What to check:* If you get replies, the PC can reach the router.
* **`ping <IP of a PC in another VLAN>`**
  * *What to check:* If this succeeds, your Inter-VLAN Routing (Router-on-a-Stick) is 100% fully functional!

> [!TIP]
> **Quick Troubleshooting:** If a PC doesn't get an IP address, the problem is almost always that the **Switch Trunk port** isn't configured properly, or the **Router sub-interface encapsulation** doesn't match the Switch VLAN ID.

# PHASE 25: Redundant HA Enterprise Capstone

To prevent any single point of failure (SPOF) from dropping network access, enterprises build complete hardware redundancy. This topology leverages **Dual ISPs** (Primary Fiber and Backup Broadband) connected to an **Active/Standby Firewall Cluster** (sharing a virtual IP via failover heartbeat cables), flowing down to **Redundant Core Switches** running **HSRP (Hot Standby Router Protocol)** to provide virtual gateway failover for internal VLANs.

```text
               [ ISP 1 (WAN1) ]           [ ISP 2 (WAN2) ]
                      \                         /
                       \                       /
                     [ FW-A (Active) ] <=== HA ===> [ FW-B (Standby) ]
                            |                       |
                            |                       |
                     [ Core-SW1 ] <===== HSRP =====> [ Core-SW2 ]
                            \                       /
                             \                     /
                              \   [ Access SW ]   /
                                 /             \
                                /               \
                           [ PC1 ]             [ PC2 ]
```

## 1. Dual-ISP & SLA Route Tracking Configuration
Configure WAN1 (Primary Fiber) and WAN2 (Backup Broadband) on the Firewall. Enable IP SLA tracking to monitor WAN1 health, failing over the default route automatically to WAN2 if a ping probe drops!

```bash
! SLA Monitor settings on NGFW
sla monitor 123
 type echo protocol ipIcmpEcho 8.8.8.8 interface outside1
 num-of-packets 3
 frequency 5
exit
sla monitor schedule 123 life forever start-time now

! Track WAN1 status
track 1 rtr 123 reachability

! Default Route Failover Scopes
! Primary Route (Metric 1) active ONLY when WAN1 is online
route outside1 0.0.0.0 0.0.0.0 203.0.113.1 1 track 1
! Backup Route (Metric 10) active when Primary track drops
route outside2 0.0.0.0 0.0.0.0 198.51.100.1 10
```

## 2. Active/Standby Firewall Failover Configuration
Configure Cisco ASA Failover to bind two identical firewalls into a single HA cluster. All configurations on the Active unit mirror automatically to the Standby unit!

```bash
! 1. ON THE PRIMARY FIREWALL (FW-A)
failover
failover lan unit primary
failover lan interface fover Gig0/2
failover interface ip fover 172.16.1.1 255.255.255.252 standby 172.16.1.2
failover link fover Gig0/2

! 2. ON THE SECONDARY FIREWALL (FW-B)
failover
failover lan unit secondary
failover lan interface fover Gig0/2
failover interface ip fover 172.16.1.1 255.255.255.252 standby 172.16.1.2
failover link fover Gig0/2
```

## 3. Core Switch HSRP Gateway Configuration
On the Core Switches, configure HSRP (Hot Standby Router Protocol). By sharing a Virtual IP (VIP), workstations always exit via the active switch without losing connection if a switch dies.

```bash
! 1. ON CORE SWITCH 1 (HSRP Active)
interface Vlan 10
 ip address 192.168.10.2 255.255.255.0
 standby 10 ip 192.168.10.1   # Virtual IP (Gateway)
 standby 10 priority 110      # Higher priority wins active
 standby 10 preempt           # Take over if recovered
exit

! 2. ON CORE SWITCH 2 (HSRP Standby)
interface Vlan 10
 ip address 192.168.10.3 255.255.255.0
 standby 10 ip 192.168.10.1   # Shares the same VIP
 standby 10 priority 100      # Lower priority
 standby 10 preempt
exit
```

## 4. LACP EtherChannel (Aggregation) Configuration
Bundle multiple physical trunk links between switches into a single high-bandwidth logical link using LACP (Link Aggregation Control Protocol) to prevent loops and provide redundant paths.

```bash
! Group physical ports Gig0/1 and Gig0/2
interface range Gig0/1 - 2
 switchport mode trunk
 channel-group 1 mode active   # Enable LACP active negotiation
exit

! Configure the logical virtual interface
interface Port-Channel 1
 switchport mode trunk
 switchport trunk allowed vlan 10,20
exit
```

## 5. Active/Standby State Mirroring Rules Configuration
Because stateful firewalls are redundant, all connection states are mirrored via the HA failover link. If FW-A dies, FW-B instantly takes over the Active state without dropping any current TCP sessions!

```bash
! Stateful connection failover link
failover link stateGig Gig0/3
failover interface ip stateGig 172.16.2.1 255.255.255.252 standby 172.16.2.2

! Allow TCP connection state tables mirroring
failover replication http
```

---

# PHASE 21: Access Control Lists (ACLs) & Security Filtering

Access Control Lists (ACLs) allow network administrators to filter network traffic at Layer 3 (IP Addresses) and Layer 4 (Port Numbers and Protocols). They act as a packet-filtering firewall, deciding whether to **permit** (allow) or **deny** (block) traffic based on matching rules.

### 📊 Quick Comparison: Standard vs. Extended ACLs

| Feature | Standard Access Lists | Extended Access Lists |
| :--- | :--- | :--- |
| **Inspects** | **Source IP address** only. (Who is sending the packet?) | **Source IP, Destination IP, Protocol** (TCP, UDP, ICMP), and **Port Numbers** (e.g. 80, 443, 22). |
| **Placement** | **Closest to the Destination** network. (To avoid accidentally blocking access to other transit subnets). | **Closest to the Source** network. (Filters bad traffic instantly at the edge before it consumes network bandwidth). |
| **Classic Numbers** | **1 – 99** and **1300 – 1999** | **100 – 199** and **2000 – 2699** |
| **Named Option?** | Yes: `ip access-list standard <NAME>` | Yes: `ip access-list extended <NAME>` |
| **Best Used For** | Basic network blocks or restricting VTY line access. | Precise application filtering (e.g., allow Web traffic but block Telnet to a specific server). |

---

### 💡 Core Rules of ACL Logic:
1. **Top-to-Bottom Evaluation:** The router reads rules in sequence. Once a packet matches a rule, the router stops searching and applies the action (Permit/Deny). Put your most specific rules at the top!
2. **The Implicit Deny:** Every ACL ends with an invisible, automatic `deny ip any any` rule. If a packet matches nothing in the list, it is instantly dropped! Always add `permit ip any any` at the end if you only want to filter specific anomalies.
3. **Direction Matters (In vs. Out):**
   * **INbound:** Filters packets *before* the router makes a routing decision (saves router CPU).
   * **OUTbound:** Filters packets *after* the router has processed routing and is pushing packets out of the target port.

---

## 1. Standard ACL Configuration
Standard ACLs only check the source IP address of packets. They should be applied close to the **destination** network.

```bash
enable
configure terminal

! Create Standard ACL 10
! Rule 1: Deny host PC1 (192.168.10.10)
access-list 10 deny host 192.168.10.10

! Rule 2: Permit all other hosts
access-list 10 permit any

! Apply the ACL OUTbound on the destination VLAN interface
interface g0/1.30
 ip access-group 10 out
exit
```

## 2. Extended ACL Configuration
Extended ACLs inspect source IP, destination IP, protocol (TCP/UDP/ICMP), and port numbers. They should be applied close to the **source** network.

```bash
enable
configure terminal

! Create Extended ACL 101
! Rule 1: Permit HTTP (port 80) from anywhere to the Web Server
access-list 101 permit tcp any host 192.168.30.80 eq 80

! Rule 2: Deny Telnet (port 23) from anywhere to the Finance Server
access-list 101 deny tcp any host 192.168.30.10 eq 23

! Rule 3: Permit all other IP traffic (otherwise everything else gets blocked!)
access-list 101 permit ip any any

! Apply the ACL INbound on the source interface
interface g0/1.10
 ip access-group 101 in
exit
```

## 3. Named Extended ACL (Modern Industry Standard)
Instead of arbitrary numbers, modern network setups use descriptive names for access lists, making troubleshooting significantly easier.

```bash
enable
configure terminal

! Create Named Extended Access List
ip access-list extended SECURE_DMZ_RULES

 ! Permit web traffic
 permit tcp any host 192.168.30.80 eq 80
 
 ! Block Telnet to Finance
 deny tcp any host 192.168.30.10 eq 23
 
 ! Permit all other traffic
 permit ip any any
exit

! Apply named access-list to interface
interface g0/1.10
 ip access-group SECURE_DMZ_RULES in
exit
```

## Verification & Troubleshooting Commands

To verify that your ACLs are matching packets correctly, use these commands on the Router:

* **`show access-lists`**
  * *What it shows:* All configured access lists on the router, showing the number of matches (hits) for each line. If the match counter is not increasing, traffic is not hitting your rule!
* **`show ip interface <interface>`**
  * *What it shows:* Detailed interface info, including which access list is applied (Inbound or Outbound).
* **`clear access-list counters <number/name>`**
  * *What it does:* Resets the match counters to zero, useful during testing to see if new packets match rules.

> [!WARNING]
> **The Implicit Deny:** Remember that every access-list ends with an invisible `deny ip any any` rule. If you apply an access list with only `deny` statements, it will block 100% of all traffic! Always include a `permit` statement (e.g. `permit ip any any` or `permit any`) to allow other legitimate traffic.

---

# PHASE 14: Router & Switch Remote Management (Port 23 & Port 22)

To manage routers and switches remotely without plugging in a physical console cable, administrators configure **Telnet (Port 23)** or **SSH (Port 22)**. Telnet sends all traffic (including passwords) in unencrypted plain text, while SSH encrypts all communications.

## 1. Switch Telnet & Management Interface Configuration (SVI)
To configure remote administration on a Cisco switch, you must assign an IP address to a Switch Virtual Interface (SVI) on your management VLAN (commonly VLAN 1) and configure virtual terminal lines.

```bash
enable
configure terminal

! 1. Assign IP address to Switch Management interface
interface vlan 1
 ip address 192.168.1.50 255.255.255.0
 no shutdown
exit

! 2. Configure Default Gateway (so switch can be managed from other subnets)
ip default-gateway 192.168.1.1

! 3. Configure virtual terminal (VTY) lines for Telnet access
line vty 0 4
 password cisco
 login
exit

! 4. Set enable mode password (mandatory for remote privilege access)
enable secret class
end
write memory
```

## 2. Secure SSH Configuration on Routers
For corporate production environments, upgrade terminal sessions to SSH to enforce encrypted communication.

```bash
enable
configure terminal

! 1. Define device domain name (required for crypto key generation)
ip domain-name company.local

! 2. Create a local administrative user profile
username admin privilege 15 secret admin123

! 3. Generate RSA cryptographic encryption key pair
crypto key generate rsa
! When prompted for key modulus size, type: 1024

! 4. Restrict line terminal lines to accept SSH only (blocking Port 23 Telnet)
line vty 0 4
 login local
 transport input ssh
exit
end
write memory
```

## 3. Securing & Auditing Remote Management (SPAN & ACLs)
In addition to upgrading protocols from Telnet to SSH, administrators enforce two secondary security layers:

### A. Restricting VTY Access via Access Classes (ACLs)
Apply an Access Control List (ACL) directly to virtual VTY lines using the `access-class` command to restrict terminal logins strictly to designated administrator IP addresses.

```bash
enable
configure terminal

! 1. Define ACL permitting only the Admin PC (192.168.1.10)
access-list 50 permit host 192.168.1.10

! 2. Bind the access-list to the VTY terminal lines
line vty 0 4
 access-class 50 in   # Prevents login attempts from any other internal IP
exit
end
write memory
```

### B. Auditing VTY Terminal Sessions via SPAN Port Mirroring
Configure Switch SPAN mirroring on the access port connected to the administrator's PC (e.g. `fa0/5`) to mirror and clone all Port 22/23 session packets directly to an auditing machine or IDS (connected to `fa0/24`) for traffic logging and command auditing.

```bash
enable
configure terminal

! Clone all inbound/outbound packets on Admin PC port (Fa0/5) to logger port (Fa0/24)
monitor session 1 source interface fa0/5 both
monitor session 1 destination interface fa0/24
exit
end
write memory
```

> [!TIP]
> **🔍 Why Do We Use Port Mirroring (SPAN) for Remote Administration?**
> * **Administrative Command Auditing:** Clones and logs raw VTY traffic on Ports 22 & 23 to capture exact commands executed by system administrators. Essential for compliance frameworks (e.g. PCI-DSS, HIPAA) requiring rigorous change control audits.
> * **Security Threat Detection:** Mirrors management switchports directly to an Intrusion Detection System (IDS) to instantly flag brute-force attempts, SSH credential stuffing, or lateral movement.
> * **Connection Diagnostics:** Allows network engineers to diagnose slow SSH key negotiations, handshaking timeouts, or network packet drops without introducing latency or interrupting active sessions.

## 4. Router & Switch Classifications
Deploying and securing remote access profiles requires identifying active hardware classifications:
* **Domestic (Unmanaged) Switch:** Plug-and-play L2 switch. Lacks a configurable OS, does not have an IP address, and cannot be managed via Telnet/SSH.
* **Managed Switch:** Configurable enterprise switch. Managed remotely via a Switch Virtual Interface (SVI) IP address and secure VTY lines.
* **Edge / Border Router:** Placed at the WAN border to peer with external carrier networks (BGP) and route global WAN packets.
* **Core Router:** High-speed campus router that routes packets between different VLANs and internal subnets.

## 5. Router & Switch Provisioning Pipelines
Before SSH remote access becomes functional, brand-new devices must be provisioned using one of two central pipelines:
* **Zero Touch Provisioning (ZTP):** Automated software boot. A blank switch/router automatically pulls an IP address via DHCP and downloads its configuration profile and RSA crypto keys from a TFTP server.
* **Console Cable Provisioning (Manual Console):** Requires physical console port access. An administrator plugs an RJ45 rollover cable directly into the device's Console Port to manually bootstrap hostname, password, and SVI IP profiles.

## Connection Verification & Diagnostics
Use these commands on host command terminals to establish management sessions:

* **Telnet Access:** `telnet 192.168.1.50`
* **SSH Access:** `ssh -l admin 192.168.1.1`

---

# PHASE 12: Local Servers & 9A: Linux OS Boot Process

A local server resides inside your private network (LAN) or DMZ and hosts dedicated resources, storage, databases, or application services. Enterprise environments rely on specialized, distinct server types configured to handle specific protocols.

## Phase 12A: Linux OS Boot Process

Before server applications can listen on network ports, the underlying Linux Operating System must undergo a rigid, multi-stage booting process. Modern machines utilize the secure **UEFI** standard with **GPT** partitioning, whereas older legacy systems rely on **BIOS** and **MBR** sectors.

### 1. Firmware: UEFI vs. Legacy BIOS

*   **Legacy BIOS (Basic Input/Output System):** Stored on a physical ROM chip on the motherboard. When powered on, it runs a POST (Power-On Self-Test), reads the very first sector (512 bytes) of the bootable drive, and hands control straight to the bootloader. It is slow, runs in 16-bit real mode, and cannot boot from drives larger than 2 TB.
*   **UEFI (Unified Extensible Firmware Interface):** Modern BIOS replacement. Runs in 32-bit or 64-bit mode. UEFI features a graphic user interface, supports secure boot signatures (preventing boot-time malware), and reads boot files directly from a dedicated FAT32 **EFI System Partition (ESP)** on the disk.

### 2. Partition Formats: MBR vs. GPT

*   **MBR (Master Boot Record):** Legacy partitioning format. Limits drive sizes to a maximum of **2 TB** and supports a maximum of only **4 primary partitions**. The bootloader code is crammed into the very first 446 bytes of the drive, leaving it highly vulnerable to corruption.
*   **GUID Partition Table (GPT):** Modern partition standard. Supports drives up to **9.4 Zettabytes** and up to **128 primary partitions**. It uses globally unique identifiers (GUIDs) and stores backup partition tables at the end of the disk for redundancy.

### 3. Step-by-Step Linux OS Boot Sequence

```text
 [ Stage 1: BIOS/UEFI POST ]
            │
            ▼
 [ Stage 2: GRUB2 Bootloader ] <--- Loaded from MBR or EFI Partition
            │
            ▼
 [ Stage 3: Kernel & Initramfs ] <--- Mounted temporary RAM disk
            │
            ▼
 [ Stage 4: Systemd (PID 1) ] <--- Launches all local server daemons
```

1.  **Stage 1: Hardware Init & POST (Power-On Self-Test)**
    Power flows to CPU → motherboard firmware (BIOS/UEFI) initializes basic hardware (RAM, disk controllers) and executes the **POST** to verify the machine's health.
2.  **Stage 2: GRUB Bootloader Hand-off**
    Firmware locates the boot device. Legacy BIOS reads the **MBR sector**; UEFI mounts the **EFI partition** and executes the **GRUB2 (Grand Unified Bootloader)** binary (`grubx64.efi`). GRUB reads its configuration file (`/boot/grub/grub.cfg`) and displays the operating system selection menu.
3.  **Stage 3: Kernel & Initramfs Loading**
    GRUB loads the compressed **Linux Kernel** (`vmlinuz`) and the **Initial RAM Disk** (`initramfs`/`initrd`) into system RAM. The kernel mounts `initramfs` (a temporary micro-file system containing basic device drivers) so it can locate and mount the actual physical root file system (`/`).
4.  **Stage 4: Systemd Initialization (PID 1)**
    The kernel unmounts the temporary `initramfs`, mounts the primary root disk `/`, and executes the very first operating system process: **`systemd` (Process ID 1)**. Systemd reads target configurations and starts up all local network daemons (Nginx, SSHD, PostgreSQL) in parallel, presenting the user with the final login terminal!

## Phase 12B: Server Provisioning & Application Deployment

Once the Linux OS is booted, administrators provision the server by installing dependencies, placing application files, setting up reverse proxies (like **Nginx** or **Envoy**), and wrapping the application in a **systemd service** daemon.

### 1. Server OS Selection: Linux vs. Windows
*   **Why Linux is Preferred:** While Windows Server runs enterprise Active Directory, **Linux (Ubuntu Server, Rocky Linux, RHEL)** is the global gold standard for application servers. Linux is open-source, features zero GUI resource bloat (running purely on shell, saving massive RAM and CPU overhead), offers modular SSH remote security, and scales instantly in containerized microservices.

### 2. Web Servers & Reverse Proxies: Nginx vs. Envoy Routes
Before a web app is exposed to the network, we place a web server or reverse proxy in front of it to manage incoming ports and routes:
*   **Nginx:** A high-performance, event-driven HTTP web server and reverse proxy. It is extremely popular, easy to configure, highly documented, and best for hosting static HTML sites and routing standard ports.
*   **Envoy Proxy:** A modern, cloud-native Layer 7 service proxy designed for microservices and service meshes. It supports advanced dynamic routing, the modern gRPC protocol, and provides real-time traffic statistics.

### 3. Application Placement Directories
The Filesystem Hierarchy Standard (FHS) specifies where app files should be placed:
*   **`/var/www/html`:** The traditional default path for hosting static website assets (HTML, CSS, JavaScript) served directly by Nginx or Apache.
*   **`/srv/`:** The standard path for site-specific data and running daemon applications (like Node.js Express, Python Flask, or Go backend binaries).

### 4. Why Application Dependencies are Needed
Code relies on environment runtimes and third-party libraries. Runtimes must be installed, and package dependencies must be downloaded:
*   **Example (Node.js):** Running `npm install` parses the `package.json` file and downloads packages into a `node_modules` folder.
*   **Example (Python):** Running `pip install -r requirements.txt` downloads library packages into the local system.
*   **Why:** Runtimes need these packages to compile external libraries, map routes, and bind system variables. Without these dependencies, the application will crash instantly with "Module Not Found" errors.

### 5. Running the Application: tmux (Testing) vs. systemd Service (Production)

To run a server-side application in the background so it continues executing after you close your SSH terminal, administrators use two primary approaches:

#### A. Sandbox & Testing Phase: using `tmux`
**tmux** (Terminal Multiplexer) lets you spawn persistent shell windows that continue running in the background even if you lose your SSH connection. This is excellent for staging and quick troubleshooting.

```bash
# 1. Create a new persistent background session
tmux new -s my_app_test

# 2. Inside the tmux session, install dependencies and run the app
npm install
node server.js

# 3. Detach from the session safely (leaving the app running)
# Press: Ctrl + B, then press D

# 4. Re-attach to the session later to view logs
tmux attach -t my_app_test
```

#### B. Production Deployment Phase: using a `systemd` Service Daemon
Running an app inside a tmux session is fragile for production. If the server reboots or the app crashes, it will not auto-start. We configure a **systemd service** file in `/etc/systemd/system/my_app.service` to turn the app into a robust system daemon:

```ini
[Unit]
Description=Corporate Node.js Production Application
After=network.target

[Service]
# Start command pointing to node executable and app script path in /srv/
ExecStart=/usr/bin/node /srv/my_app/server.js
Restart=always
User=www-data
Environment=NODE_ENV=production
WorkingDirectory=/srv/my_app

[Install]
WantedBy=multi-user.target
```

**Activating the System Daemon:**

```bash
# Reload systemd to parse the new service file
sudo systemctl daemon-reload

# Start the application and enable it to auto-start on server boot
sudo systemctl enable --now my_app

# Check the real-time status and logs of the daemon
sudo systemctl status my_app
```

## Phase 12C: Nginx Reverse Proxy & Database Server Connection Management

To route a public domain name (e.g., `app.company.com`) to your running backend application and securely link it to a database server, you must write custom configurations for **Nginx Server Blocks** and **PostgreSQL Access Lists**.

### 1. Nginx Reverse Proxy Server Block (`/etc/nginx/sites-available/app.conf`)

Instead of forcing clients to access the app using a raw port (like `http://49.204.10.5:3000`), Nginx acts as a **Reverse Proxy**. It listens on standard HTTP Port 80 for your specific domain, intercepts the request, and forwards it to the local app daemon.

```nginx
# Nginx Server Block routing app.company.com ➔ localhost:3000
server {
    listen 80;
    server_name app.company.com;

    location / {
        proxy_pass http://127.0.0.1:3000;   # Redirects incoming requests to node runtime
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        
        # Forward client headers to the backend app
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

**Link the site and reload Nginx:**
```bash
sudo ln -s /etc/nginx/sites-available/app.conf /etc/nginx/sites-enabled/
sudo systemctl reload nginx
```

### 2. PostgreSQL Database Connection Configurations

By default, databases reject remote connections and only listen on `localhost` (127.0.0.1). To connect your backend app server to a separate database server, you must edit two core PostgreSQL configurations:

#### Config A: `/etc/postgresql/15/main/postgresql.conf`
Allow the database to bind and listen on all network interfaces:

```ini
# Allow the database to bind & listen on all network interfaces
listen_addresses = '*'   # (Default was 'localhost')
port = 5432
max_connections = 100
```

#### Config B: `/etc/postgresql/15/main/pg_hba.conf`
Limit access strictly to your Application Server subnet using secure SCRAM password exchange:

```text
# TYPE  DATABASE        USER            ADDRESS                 METHOD
host    production_db   app_user        192.168.10.0/24         scram-sha-256
host    all             all             127.0.0.1/32            scram-sha-256
```

**Restart the Database Daemon:**
```bash
sudo systemctl restart postgresql
```

## Phase 12D: Hardware-Optimized Database Server Deployment (DB-SERVER01)

For high-performance enterprise deployments (e.g., 8 Core CPU, 32 GB RAM, SSD RAID 10), hardware must be provisioned before the database service is tuned.

#### Step 1: RAID 10 Provisioning Script (`setup_raid_mysql.sh`)
This script bundles four 1 TB SSDs into a high-speed, redundant RAID 10 array, formats it with XFS, and migrates the MySQL data directory to the new array:

```bash
#!/usr/bin/env bash
# Target OS: Ubuntu Server 24.04 | Run as root

# 1. Install RAID and Database utilities
apt-get update && apt-get install -y mdadm xfsprogs mysql-server

# 2. Create RAID 10 Array across 4 SSDs
mdadm --create --verbose /dev/md0 --level=10 --raid-devices=4 /dev/sdb /dev/sdc /dev/sdd /dev/sde

# 3. Format Array with XFS
mkfs.xfs /dev/md0

# 4. Stop MySQL, Migrate Data, and Mount
systemctl stop mysql
mkdir -p /mnt/mysql_tmp
mv /var/lib/mysql/* /mnt/mysql_tmp/

mount /dev/md0 /var/lib/mysql
mv /mnt/mysql_tmp/* /var/lib/mysql/
rm -rf /mnt/mysql_tmp

# 5. Persist Mount and Permissions
echo "/dev/md0 /var/lib/mysql xfs defaults,noatime 0 0" >> /etc/fstab
chown -R mysql:mysql /var/lib/mysql
chmod 750 /var/lib/mysql

# 6. Save RAID Configuration
mdadm --detail --scan >> /etc/mdadm/mdadm.conf
update-initramfs -u
```

#### Step 2: Optimized MySQL Configuration (`/etc/mysql/mysql.conf.d/mysqld.cnf`)
Tune the database engine to utilize the 32 GB RAM and parallel CPU cores efficiently:

```ini
[mysqld]
# Bind to specific network interface
bind-address     = 192.168.1.10
port             = 3306

# InnoDB Storage Engine Optimization (Tuned for 32GB RAM)
innodb_buffer_pool_size        = 24G     # Allocate 75% of RAM
innodb_buffer_pool_instances  = 24
innodb_log_file_size           = 2G
innodb_flush_log_at_trx_commit = 1       # Maximum ACID safety

# SSD RAID 10 I/O Optimization
innodb_flush_method            = O_DIRECT
innodb_io_capacity             = 2000
innodb_io_capacity_max         = 4000
innodb_read_io_threads         = 8       # Match 8 Core CPU
innodb_write_io_threads        = 8
```

**Apply Configurations & Restart:**
```bash
sudo systemctl daemon-reload
sudo systemctl enable mysql
sudo systemctl restart mysql
```

---

# PHASE 19: Router Table & WAN Routing Algorithms

## Phase 19A: Port Forwarding & Site-to-Site VPN Tunneling

This phase covers how to expose internal services through the WAN and how to securely connect entire company branch networks across the public Internet.

### 1. Port Forwarding (Destination NAT / dNAT)
* **What it is:** A technique used to expose a local, private application (like a Web Server or DVR on `192.168.1.50`) to the public internet by mapping a port on the Edge Router's public IP address to the private IP.
* **Where it is used:** Exposing public-facing web applications, game servers, or IoT devices that reside behind a strict corporate firewall.
* **How it works:** When a client accesses the router's public WAN IP on a specific port (e.g., `203.0.113.5:80`), the router intercepts the packet, rewrites the destination IP in the packet header to the private server (`192.168.1.50:80`), and forwards it inward.
* **Common Types:**
  * **Static Port Forwarding:** Permanently maps an external port to an internal IP and port.
  * **Port Triggering:** Temporarily opens an inbound port only after a LAN device initiates outbound traffic on a related port.
  * **DMZ Host:** Forwards *all* unhandled inbound ports to a single internal IP, fully exposing it to the WAN.

### 2. Site-to-Site VPN (Virtual Private Network)
* **What it is:** A persistent, secure, and encrypted tunnel established directly between two edge routers (e.g., Headquarters and a Remote Branch office).
* **Where it is used:** Connecting two separate company LANs securely over the unencrypted public Internet, making them function seamlessly as one large, continuous private network.
* **How it works (IPsec):** The sending router encrypts all outgoing LAN traffic using **IPsec (Internet Protocol Security)** before encapsulating it and routing it across the WAN. The receiving router decrypts the payload and delivers it to the internal destination LAN. It prevents ISPs and attackers from reading company data.
* **Common VPN Protocols:**
  * **IPsec:** The enterprise standard for Site-to-Site hardware tunnels.
  * **WireGuard:** A modern, extremely fast, and lightweight VPN protocol built into the Linux kernel.
  * **OpenVPN:** A highly secure, open-source SSL/TLS-based protocol often used for Client-to-Site.
  * **L2TP/IPsec:** Combines Layer 2 Tunneling Protocol (which has no encryption) with IPsec encryption.

### 3. Alternative Tunneling Options
* **GRE (Generic Routing Encapsulation):** An unencrypted Cisco tunneling protocol used to encapsulate and transport multicast routing protocols (like OSPF/EIGRP) over the WAN. Because it lacks encryption, it is usually wrapped inside IPsec (referred to as **GRE over IPsec**).
* **SSL / TLS VPN (Client-to-Site):** Designed for individual remote workers (telecommuters). Instead of connecting entire office buildings, a single user connects to the corporate network via a secure web portal or client application (e.g., Cisco AnyConnect, OpenVPN, WireGuard).

---

### 4. How Tunneling Works: Step-by-Step Flow

#### A. Port Forwarding: How a Public Request Reaches Your Internal Server

```
Internet Client                Edge Router (Public IP: 203.0.113.5)           Internal Server
─────────────                  ─────────────────────────────────────           ───────────────
[Browser]           ─────►     [WAN: 203.0.113.5:80]                          [192.168.1.50:80]
                               
Step 1: Client sends packet to 203.0.113.5 port 80
Step 2: Router checks Port Forwarding table:
        Rule: External 80 → Internal 192.168.1.50:80
Step 3: Router rewrites Destination IP in packet header:
        BEFORE: DST=203.0.113.5:80   →   AFTER: DST=192.168.1.50:80
Step 4: Router forwards packet inward to internal server
Step 5: Server responds → Router rewrites SRC back to 203.0.113.5:80 (NAT)
Step 6: Response returns to the client on the Internet
```

**Key Ports Used by Common Services (must be forwarded on router):**

| Service    | Protocol | Port |
|------------|----------|------|
| HTTP       | TCP      | 80   |
| HTTPS      | TCP      | 443  |
| SSH        | TCP      | 22   |
| MySQL      | TCP      | 3306 |
| PostgreSQL | TCP      | 5432 |
| RDP        | TCP      | 3389 |
| DNS        | UDP      | 53   |

---

#### B. Site-to-Site VPN: How Two Company Networks Connect Over the WAN

```
HQ LAN (192.168.1.0/24)        Internet (WAN)          Branch LAN (10.10.1.0/24)
────────────────────────        ──────────────          ─────────────────────────
[PC: 192.168.1.10]             
        │                                                       
        ▼                                                       
[HQ Edge Router]  ══════════ Encrypted IPsec Tunnel ══════════ [Branch Edge Router]
  WAN: 1.2.3.4                                                    WAN: 5.6.7.8
        │                                                               │
        │  Step 1: PC sends packet to 10.10.1.20 (branch server)       │
        │  Step 2: HQ Router sees destination is in VPN tunnel range    │
        │  Step 3: Router ENCRYPTS + ENCAPSULATES the entire packet     │
        │          Original packet becomes the DATA payload of a new    │
        │          outer packet addressed to Branch WAN IP (5.6.7.8)    │
        │  Step 4: Encrypted packet travels across the public Internet  │
        │  Step 5: Branch Router receives, DECRYPTS, delivers to server ▼
                                                             [Server: 10.10.1.20]
```

**VPN Ports (must NOT be blocked by firewall):**

| VPN Protocol | Protocol | Port      |
|--------------|----------|-----------|
| IPsec IKEv2  | UDP      | 500, 4500 |
| OpenVPN      | UDP/TCP  | 1194      |
| WireGuard    | UDP      | 51820     |
| L2TP         | UDP      | 1701      |
| SSL VPN      | TCP      | 443       |

---

#### C. Software Firewall-to-Firewall Tunneling

Instead of using dedicated hardware routers, companies run VPN tunnels between **software firewalls** installed on servers or VMs. Both ends run a firewall OS that handles encryption, routing, and access control.

**Common Software Firewall VPN Platforms:**

| Software        | Type          | VPN Support               | Used By              |
|-----------------|---------------|---------------------------|----------------------|
| **pfSense**     | Open-Source   | IPsec, OpenVPN, WireGuard | SMBs, Home Labs      |
| **OPNsense**    | Open-Source   | IPsec, OpenVPN, WireGuard | SMBs, Enterprise     |
| **FortiGate**   | Commercial    | IPsec, SSL VPN, ADVPN     | Large Enterprise     |
| **Cisco ASA**   | Commercial    | IPsec, AnyConnect SSL VPN | Enterprise, ISP      |
| **Palo Alto**   | Commercial    | IPsec, GlobalProtect VPN  | Enterprise, Finance  |
| **StrongSwan**  | Open-Source   | IPsec IKEv2               | Linux Servers        |

**How Firewall-to-Firewall Tunneling Works:**

```
Office A (192.168.1.0/24)               Office B (10.0.0.0/24)
────────────────────────                ──────────────────────
[PC]
  │
  ▼
[pfSense/FortiGate]  ══ IPsec/OpenVPN Tunnel ══  [pfSense/FortiGate]
  Software Firewall                                   Software Firewall
  (VM or Dedicated Server)                            (VM or Dedicated Server)
  WAN: 203.0.113.1                                    WAN: 198.51.100.1
                                                             │
                                                           [Server]

Both firewalls negotiate the tunnel using IKE (Internet Key Exchange):
  Phase 1 — Authenticate each other (Pre-Shared Key or Certificates)
  Phase 2 — Negotiate encryption algorithm (AES-256) + lifetime
  Tunnel UP — All traffic between subnets encrypted automatically
```

**pfSense IPsec Tunnel Configuration (key settings):**
```
IKE Version    : IKEv2
Authentication : Pre-Shared Key (PSK) or X.509 Certificates
Encryption     : AES-256-GCM
Hash           : SHA-256
DH Group       : 14 (2048-bit) or higher
Local Subnet   : 192.168.1.0/24
Remote Gateway : 198.51.100.1
Remote Subnet  : 10.0.0.0/24
```

---

### D. Full IPsec Software Firewall Configuration (Site-to-Site)

#### Topology
```
Office A                              Office B
192.168.1.0/24                        10.0.0.0/24
[pfSense / StrongSwan]                [pfSense / StrongSwan]
WAN IP: 203.0.113.1    ══IPsec══    WAN IP: 198.51.100.1
```

> Yes — software firewalls use **IPsec** as the tunneling protocol.  
> Both sides must have **identical** Phase 1 and Phase 2 settings, and matching PSK or certificates.

---

#### Option 1: pfSense GUI Configuration (Both Sides)

**Phase 1 — IKE (Authentication & Key Exchange)**
```
VPN > IPsec > Tunnels > Add P1

Key Exchange Version : IKEv2
Interface            : WAN
Remote Gateway       : 198.51.100.1       ← (Office B WAN IP, set on Office A)
Authentication Method: Mutual PSK
My Identifier        : My IP Address
Peer Identifier      : Peer IP Address
Pre-Shared Key       : MyStr0ngS3cr3tKey!  ← same on both sides
Encryption Algorithm : AES-256-GCM
Hash Algorithm       : SHA-256
DH Key Group         : 14 (2048-bit)
Lifetime             : 28800 (seconds)
```

**Phase 2 — IPsec SA (Encrypt Traffic)**
```
VPN > IPsec > Tunnels > Add P2

Mode               : Tunnel IPv4
Local Network      : 192.168.1.0/24      ← Office A LAN
Remote Network     : 10.0.0.0/24         ← Office B LAN
Protocol           : ESP
Encryption Algo    : AES-256-GCM
Hash Algo          : SHA-256
PFS Key Group      : 14
Lifetime           : 3600 (seconds)
```

**Firewall Rule (Allow VPN Traffic):**
```
Firewall > Rules > IPsec

Action   : Pass
Protocol : Any
Source   : 10.0.0.0/24     ← Allow traffic from Office B subnet
Dest     : 192.168.1.0/24  ← To Office A subnet
```

---

#### Option 2: StrongSwan (Linux CLI) Configuration

**Office A — `/etc/ipsec.conf`**
```
conn office-a-to-b
    authby          = psk
    left            = 203.0.113.1          # Office A WAN IP
    leftsubnet      = 192.168.1.0/24       # Office A LAN
    right           = 198.51.100.1         # Office B WAN IP
    rightsubnet     = 10.0.0.0/24          # Office B LAN
    ike             = aes256gcm16-sha256-modp2048!
    esp             = aes256gcm16-sha256!
    keyexchange     = ikev2
    auto            = start
```

**Office A — `/etc/ipsec.secrets`**
```
203.0.113.1 198.51.100.1 : PSK "MyStr0ngS3cr3tKey!"
```

**Office B — `/etc/ipsec.conf`**
```
conn office-b-to-a
    authby          = psk
    left            = 198.51.100.1         # Office B WAN IP
    leftsubnet      = 10.0.0.0/24          # Office B LAN
    right           = 203.0.113.1          # Office A WAN IP
    rightsubnet     = 192.168.1.0/24       # Office A LAN
    ike             = aes256gcm16-sha256-modp2048!
    esp             = aes256gcm16-sha256!
    keyexchange     = ikev2
    auto            = start
```

**Office B — `/etc/ipsec.secrets`**
```
198.51.100.1 203.0.113.1 : PSK "MyStr0ngS3cr3tKey!"
```

**Start & Verify Tunnel:**
```bash
sudo ipsec restart
sudo ipsec statusall          # Check tunnel status
sudo ipsec up office-a-to-b  # Manually bring up tunnel
ping 10.0.0.1                 # Test connectivity to Office B LAN
```

---

#### Required Firewall Ports (Must Be Open on Both Sides)
| Protocol | Port      | Purpose                        |
|----------|-----------|--------------------------------|
| UDP      | 500       | IKE Phase 1 negotiation        |
| UDP      | 4500      | NAT-Traversal (if behind NAT)  |
| ESP (50) | —         | Encrypted IPsec data packets   |

---

### E. Other Tunneling Types

| Type | Protocol | Port | Used For | Encrypted |
|------|----------|------|----------|-----------|
| **SSH Tunneling** | TCP | 22 | Dev/admin port forwarding over SSH | ✅ Yes |
| **PPTP** | TCP | 1723 | Legacy VPN (obsolete, broken encryption) | ⚠️ Weak |
| **DMVPN** | IPsec/GRE | 500/4500 | Cisco hub-and-spoke multi-site VPN | ✅ Yes |
| **MPLS VPN** | MPLS | — | ISP-managed enterprise WAN (Layer 3) | ✅ Provider |
| **VXLAN** | UDP | 4789 | Data center VM overlay tunneling | ❌ No |
| **SD-WAN** | Various | Various | Software-defined WAN tunnel orchestration | ✅ Yes |
| **Cloudflare Tunnel** | QUIC/TCP | 443/7844 | Expose private apps without port forwarding | ✅ Yes |
| **ngrok** | TCP | 443 | Developer reverse tunnel to localhost | ✅ Yes |
| **Tailscale** | WireGuard | 41641 | Zero-config mesh VPN (peer-to-peer) | ✅ Yes |
| **ZeroTier** | UDP | 9993 | Virtual SDN mesh overlay network | ✅ Yes |

#### SSH Tunneling (Local Port Forward)
```bash
# Forward local port 8080 to a remote internal service
ssh -L 8080:192.168.1.50:80 user@jumphost.example.com

# Access the internal web server via:
http://localhost:8080
```

#### DMVPN (Cisco Hub-and-Spoke)
```
Hub Router (203.0.113.1)
      │
      ├─── Spoke A (Branch 1) ── 10.1.0.0/24
      ├─── Spoke B (Branch 2) ── 10.2.0.0/24
      └─── Spoke C (Branch 3) ── 10.3.0.0/24

All spokes register with hub via NHRP (Next Hop Resolution Protocol)
Spokes can then build dynamic direct tunnels to each other
```

#### Cloudflare Tunnel (Zero-Trust, No Port Forwarding Needed)
```bash
# Install cloudflared on your server
curl -L https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64 -o cloudflared
chmod +x cloudflared

# Authenticate and create a tunnel
cloudflared tunnel login
cloudflared tunnel create my-app

# Route your app (no public IP or port forwarding required)
cloudflared tunnel route dns my-app app.yourdomain.com
cloudflared tunnel run my-app
```

#### Additional Tunneling Types

| Type | Protocol | Port | Used For | Encrypted |
|------|----------|------|----------|-----------|
| **SSTP** | TCP | 443 | Microsoft SSL-based VPN (works through firewalls) | ✅ Yes |
| **IKEv2/IPsec** | UDP | 500/4500 | Mobile VPN — reconnects automatically after network change | ✅ Yes |
| **SoftEther VPN** | TCP/UDP | 443/1194 | Multi-protocol VPN server (supports many clients) | ✅ Yes |
| **Stunnel** | TCP | Any | Wraps plain TCP services inside TLS encryption | ✅ Yes |
| **frp (Fast Reverse Proxy)** | TCP/UDP | Custom | Self-hosted ngrok alternative — expose local services | ✅ Yes |
| **Chisel** | TCP | Any | TCP/UDP tunnel over HTTP (useful in restricted environments) | ✅ Yes |
| **IPIP Tunnel** | IP Proto 4 | — | Simple IP-in-IP encapsulation, no encryption (Linux) | ❌ No |
| **SIT Tunnel** | IP Proto 41 | — | Simple Internet Transition — IPv6 over IPv4 networks | ❌ No |
| **Tor** | TCP | 9001/9050 | Onion routing — anonymous multi-hop encrypted tunnel | ✅ Yes |
| **HAProxy TCP** | TCP | Custom | TCP-level reverse proxy tunnel for load balancing | ❌ No |

**SSTP (Windows Server)**
```powershell
# Enable SSTP on Windows Server (Routing and Remote Access)
Install-WindowsFeature -Name DirectAccess-VPN -IncludeManagementTools

# Client connects on TCP 443 — works through most corporate firewalls
```

**SoftEther VPN Server (Linux)**
```bash
# Download and install SoftEther
wget https://www.softether-download.com/files/softether/...
tar xzf softether-vpnserver-*.tar.gz
cd vpnserver && make

# SoftEther supports: L2TP/IPsec, OpenVPN, SSTP, EtherIP, L2TPv3, IPsec
```

**IPIP Tunnel (Linux — simple encapsulation)**
```bash
# Office A — create IPIP tunnel interface
ip tunnel add tun0 mode ipip remote 198.51.100.1 local 203.0.113.1
ip link set tun0 up
ip addr add 10.99.0.1/30 dev tun0
ip route add 10.0.0.0/24 dev tun0

# Office B — mirror config
ip tunnel add tun0 mode ipip remote 203.0.113.1 local 198.51.100.1
ip link set tun0 up
ip addr add 10.99.0.2/30 dev tun0
ip route add 192.168.1.0/24 dev tun0
```

**frp (Self-Hosted Reverse Proxy)**
```ini
# frp Server config (frps.ini) — runs on public server
[common]
bind_port = 7000

# frp Client config (frpc.ini) — runs on internal server
[common]
server_addr = 203.0.113.1
server_port = 7000

[my-web]
type = tcp
local_ip = 127.0.0.1
local_port = 80
remote_port = 8080
# Public access: 203.0.113.1:8080 → internal :80
```
