// Networking MCQ bank (50) for the Vodafone Idea online assessment. Source: "Networking for the OA"
// notes (Units 1 to 8), from Forouzan 4e. In every q(...) call the CORRECT option is listed first;
// the app shuffles the options on screen, so position in this file means nothing.
window.QUIZ_NET = (() => {
  const sections = [
    { id: "n1", part: "A", title: "OSI, TCP/IP, devices and delays", src: "Notes Unit 1" },
    { id: "n2", part: "A", title: "Data link: errors, ARQ, access, Ethernet, VLAN", src: "Notes Unit 2" },
    { id: "n3", part: "B", title: "IPv4 classes, special addresses, NAT, headers, IPv6", src: "Notes Unit 3" },
    { id: "n4", part: "B", title: "Subnetting and CIDR numericals", src: "Notes Unit 4" },
    { id: "n5", part: "B", title: "ARP, ICMP, DHCP and routing protocols", src: "Notes Unit 5" },
    { id: "n6", part: "C", title: "UDP, TCP, flow and congestion control", src: "Notes Unit 6" },
    { id: "n7", part: "C", title: "DNS, HTTP, mail, FTP, SNMP and ports", src: "Notes Unit 7" },
    { id: "n8", part: "C", title: "Cryptography, IPsec, TLS, firewalls", src: "Notes Unit 8" },
  ];
  const questions = [];
  const q = (s, ref, stem, o, why) =>
    questions.push({ n: questions.length + 1, s, q: stem, o, a: 0, why, ref });

  /* ===================== N1 · Unit 1 ===================== */
  q("n1", "Unit 1 · OSI layers",
    "Which OSI layer is responsible for encryption, compression and translation of data formats?",
    ["Presentation", "Session", "Application", "Transport"],
    "Translation, encryption and compression are the three presentation-layer duties in Forouzan's list.");
  q("n1", "Unit 1 · OSI layers",
    "Dialog control and the insertion of checkpoints into a long data transfer are functions of the",
    ["session layer", "transport layer", "presentation layer", "data link layer"],
    "The session layer is the network dialog controller: dialog control and synchronisation.");
  q("n1", "Unit 1 · OSI layers",
    "Process-to-process (end-to-end) delivery of a whole message is the responsibility of the",
    ["transport layer", "network layer", "data link layer", "session layer"],
    "Data link = hop to hop, network = host to host, transport = process to process.");
  q("n1", "Unit 1 · Devices",
    "A router has 3 interfaces, each connected to a 24-port switch with PCs. How many broadcast domains are there?",
    ["3", "1", "24", "72"],
    "Each router interface is a separate broadcast domain. Switches split collision domains, not broadcast domains.");
  q("n1", "Unit 1 · Devices",
    "Which device separates collision domains but keeps all its ports in one broadcast domain?",
    ["Layer 2 switch", "Hub", "Repeater", "Router"],
    "A switch gives each port its own collision domain; broadcasts still flood all ports (of the VLAN). A router splits both.");
  q("n2", "Unit 2 · Error detection",
    "To correct up to 2 bit errors in every codeword, the minimum Hamming distance must be",
    ["5", "3", "4", "2"],
    "Correct t errors: dmin = 2t + 1 = 5. (Detecting s errors needs only s + 1.)");
  q("n2", "Unit 2 · CRC",
    "Dataword 1001 is sent with CRC using the divisor 1011. What is the transmitted codeword?",
    ["1001110", "1001011", "1001101", "1001000"],
    "Append 3 zeros and divide 1001000 by 1011 in modulo-2: remainder 110. Codeword 1001 110 (Forouzan's example).");
  q("n2", "Unit 2 · ARQ",
    "With 4-bit sequence numbers, the maximum send window for Go-Back-N and for Selective Repeat is",
    ["15 and 8", "16 and 8", "15 and 15", "8 and 4"],
    "GBN ≤ 2^m − 1 = 15; SR ≤ 2^(m−1) = 8.");
  q("n2", "Unit 2 · ARQ",
    "A 1 Mbps link has a 20 ms round-trip time and carries 1000-bit frames. Link utilisation with Stop-and-Wait is",
    ["5%", "50%", "10%", "2%"],
    "Bandwidth-delay = 10^6 × 0.02 = 20,000 bits; one 1000-bit frame per round trip: 1000 / 20,000 = 5%.");
  q("n2", "Unit 2 · Multiple access",
    "The maximum throughput of slotted ALOHA is about",
    ["36.8% at G = 1", "18.4% at G = 0.5", "36.8% at G = 0.5", "50% at G = 1"],
    "Slotted: S = G e^(−G), max 1/e = 0.368 at G = 1. Pure ALOHA peaks at 18.4% at G = 1/2.");
  q("n2", "Unit 2 · Ethernet",
    "The minimum and maximum Ethernet (802.3) frame sizes, excluding preamble and SFD, are",
    ["64 and 1518 bytes", "46 and 1500 bytes", "64 and 1500 bytes", "72 and 1526 bytes"],
    "Data field 46 to 1500 bytes; with 18 bytes of header and CRC the frame is 64 to 1518 bytes.");
  q("n2", "Unit 2 · VLAN",
    "An IEEE 802.1Q tag is 4 bytes long. How many bits identify the VLAN?",
    ["12", "16", "10", "8"],
    "12-bit VLAN ID: 4096 values, 4094 usable (0 and 4095 reserved).");

  /* ===================== N3 · Unit 3 ===================== */
  q("n3", "Unit 3 · Classes",
    "The address 191.255.10.1 belongs to which class?",
    ["Class B", "Class A", "Class C", "Class D"],
    "First byte 128 to 191 is class B.");
  q("n3", "Unit 3 · Special addresses",
    "Which of these is NOT a private (RFC 1918) address?",
    ["172.32.1.1", "172.20.5.5", "10.200.1.1", "192.168.100.1"],
    "Private: 10/8, 172.16/12 (172.16.0.0 to 172.31.255.255), 192.168/16. 172.32.x.x is public.");
  q("n3", "Unit 3 · Special addresses",
    "A Windows PC shows the address 169.254.33.7. The most likely reason is",
    ["it did not get a reply from a DHCP server", "it is a loopback address", "it is behind carrier-grade NAT", "it is a multicast group member"],
    "169.254.0.0/16 is link-local (APIPA), self-assigned when DHCP fails. CGNAT uses 100.64.0.0/10.");
  q("n3", "Unit 3 · IPv4 header",
    "An IPv4 datagram has HLEN = 5 and total length = 0x0028. How many bytes of data does it carry?",
    ["20", "40", "28", "35"],
    "Header = 5 × 4 = 20 bytes; total = 0x28 = 40 bytes; data = 40 − 20 = 20 bytes.");
  q("n3", "Unit 3 · Fragmentation",
    "A fragment carries data bytes 2960 to 4439 of the original datagram. Its fragment offset field is",
    ["370", "2960", "185", "555"],
    "The offset counts 8-byte units: 2960 / 8 = 370.");
  q("n3", "Unit 3 · NAT",
    "Many hosts on a private network share one public IP address at the same time. The router is doing",
    ["NAT with port translation (PAT / NAPT)", "static one-to-one NAT", "proxy ARP", "IP tunnelling"],
    "Using port numbers as well as addresses lets one global address serve many private hosts at once.");
  q("n3", "Unit 3 · IPv6",
    "Which statement about IPv6 is FALSE?",
    ["Routers fragment packets that exceed the next link's MTU", "The base header is fixed at 40 bytes",
     "There is no header checksum", "There are no broadcast addresses"],
    "In IPv6 only the source fragments (using path-MTU discovery); routers never fragment.");
  q("n3", "Unit 3 · IPv6",
    "Which is the correct abbreviation of 2001:0DB8:0000:0000:0000:FF00:0042:8329?",
    ["2001:db8::ff00:42:8329", "2001:db8::ff00::42:8329", "2001:db8:0:ff00:42:8329", "21:db8::ff:42:8329"],
    "Drop leading zeros in each group and replace one run of zero groups with :: (once only).");

  /* ===================== N4 · Unit 4 ===================== */
  q("n4", "Unit 4 · Subnetting",
    "What is the network address of 172.16.45.200/20?",
    ["172.16.32.0", "172.16.45.0", "172.16.40.0", "172.16.0.0"],
    "/20: 3rd octet mask 240, block 16; 45 rounds down to 32. Network 172.16.32.0, broadcast 172.16.47.255.");
  q("n4", "Unit 4 · Subnetting",
    "What is the broadcast address of 130.45.67.89/18?",
    ["130.45.127.255", "130.45.67.255", "130.45.63.255", "130.45.255.255"],
    "/18: 3rd octet mask 192, block 64; 67 → 64. Next network 130.45.128.0, so broadcast 130.45.127.255.");
  q("n4", "Unit 4 · Subnetting",
    "For 200.1.1.77/27, the usable host range is",
    ["200.1.1.65 to 200.1.1.94", "200.1.1.64 to 200.1.1.95", "200.1.1.65 to 200.1.1.126", "200.1.1.77 to 200.1.1.94"],
    "Block 32; 77 → 64; broadcast 95. Hosts .65 to .94 (30 hosts).");
  q("n4", "Unit 4 · Subnetting",
    "What is the smallest subnet mask that gives at least 500 usable hosts?",
    ["255.255.254.0", "255.255.255.0", "255.255.252.0", "255.255.255.128"],
    "2^9 − 2 = 510 ≥ 500, so 9 host bits: /23 = 255.255.254.0.");
  q("n4", "Unit 4 · Subnetting",
    "A class B network 172.20.0.0 must be divided into at least 60 subnets. How many usable hosts does each subnet have?",
    ["1022", "1024", "510", "2046"],
    "Borrow 6 bits (2^6 = 64 ≥ 60): /22 leaves 10 host bits, 2^10 − 2 = 1022.");
  q("n4", "Unit 4 · Subnetting",
    "Which two hosts are on the same subnet?",
    ["192.168.1.130/25 and 192.168.1.200/25", "192.168.1.100/25 and 192.168.1.130/25",
     "10.1.1.10/30 and 10.1.1.14/30", "172.16.31.5/20 and 172.16.32.5/20"],
    "/25 splits at .128, so .130 and .200 are both in .128 to .255. /30 blocks of 4: .8 to .11 vs .12 to .15. /20 in 3rd octet: 16 to 31 vs 32 to 47.");
  q("n4", "Unit 4 · CIDR",
    "Which single route summarises 192.168.0.0/24, 192.168.1.0/24, 192.168.2.0/24 and 192.168.3.0/24?",
    ["192.168.0.0/22", "192.168.0.0/23", "192.168.0.0/16", "192.168.0.0/21"],
    "Four contiguous /24s starting at a multiple of 4: one /22.");
  q("n4", "Unit 4 · CIDR",
    "One address of a block is 205.16.37.39/28. What is the first address of the block?",
    ["205.16.37.32", "205.16.37.0", "205.16.37.16", "205.16.37.39"],
    "Block of 16: 39 rounds down to 32. Last address 205.16.37.47 (Forouzan's example).");
  q("n4", "Unit 4 · Subnetting",
    "The mask 255.255.255.240 is applied to a class C network. How many subnets and how many usable hosts per subnet?",
    ["16 subnets, 14 hosts", "14 subnets, 16 hosts", "16 subnets, 16 hosts", "8 subnets, 30 hosts"],
    "/28 borrows 4 bits: 2^4 = 16 subnets; 4 host bits: 2^4 − 2 = 14 hosts.");

  /* ===================== N5 · Unit 5 ===================== */
  q("n5", "Unit 5 · ARP",
    "Which statement about ARP is correct?",
    ["The request is broadcast and the reply is unicast", "Both request and reply are broadcast",
     "ARP messages are carried inside IP datagrams", "ARP maps a MAC address to an IP address"],
    "ARP maps IP to MAC. The request is broadcast to all hosts on the LAN; only the target replies, by unicast. ARP goes straight into a frame (type 0x0806).");
  q("n5", "Unit 5 · ARP",
    "A host wants to send a packet to a host on a different network. Whose MAC address does it ARP for?",
    ["The default gateway (router)", "The destination host", "The DNS server", "The DHCP server"],
    "For indirect delivery the frame goes to the next hop, the default router, so the host resolves the router's IP address.");
  q("n5", "Unit 5 · ICMP",
    "The traceroute program discovers routers along a path by using ICMP",
    ["time-exceeded messages", "redirect messages", "source-quench messages", "parameter-problem messages"],
    "Probes are sent with TTL 1, 2, 3, …; each router that drops a probe returns time exceeded (type 11).");
  q("n5", "Unit 5 · ICMP",
    "The ping command uses which ICMP message types?",
    ["Echo request (8) and echo reply (0)", "Echo request (0) and echo reply (8)",
     "Destination unreachable (3) and redirect (5)", "Timestamp request (13) and reply (14)"],
    "Echo request = type 8, echo reply = type 0.");
  q("n5", "Unit 5 · DHCP",
    "What is the correct order of the four DHCP messages when a client gets an address?",
    ["Discover, Offer, Request, Acknowledgment", "Request, Offer, Discover, Acknowledgment",
     "Discover, Request, Offer, Acknowledgment", "Offer, Discover, Request, Acknowledgment"],
    "DORA, over UDP: server port 67, client port 68.");
  q("n5", "Unit 5 · Routing",
    "In RIP, a hop count of 16 means",
    ["the destination is unreachable (infinity)", "the maximum valid route length", "the route is preferred", "the update interval in seconds"],
    "RIP's valid metric is 1 to 15 hops; 16 is infinity. Updates go every 30 s over UDP 520.");
  q("n5", "Unit 5 · Routing",
    "Which routing protocol is a link-state protocol that uses Dijkstra's algorithm and divides an AS into areas?",
    ["OSPF", "RIP", "BGP", "EIGRP"],
    "OSPF: link state, Dijkstra, areas with area 0 as the backbone, carried directly in IP (protocol 89). BGP is path vector between ASes.");

  /* ===================== N6 · Unit 6 ===================== */
  q("n6", "Unit 6 · UDP vs TCP",
    "The UDP header is",
    ["8 bytes, fixed", "20 bytes, fixed", "20 to 60 bytes", "12 bytes, fixed"],
    "Source port, destination port, length, checksum: 4 × 2 bytes. TCP's header is 20 to 60 bytes.");
  q("n6", "Unit 6 · UDP vs TCP",
    "Which application normally runs over UDP rather than TCP?",
    ["DNS query", "HTTP/1.1 web page", "SMTP mail transfer", "SSH session"],
    "DNS queries use UDP 53 (TCP for zone transfers). HTTP/1.1, SMTP and SSH use TCP.");
  q("n6", "Unit 6 · TCP numbering",
    "A 5000-byte file is sent in five 1000-byte TCP segments. The first byte is numbered 10,001. What is the sequence number of the fourth segment?",
    ["13,001", "13,000", "14,001", "10,004"],
    "TCP numbers bytes: 10,001, 11,001, 12,001, 13,001, 14,001.");
  q("n6", "Unit 6 · TCP connection",
    "During the three-way handshake the client sends SYN with seq = 8000. The server's SYN + ACK carries",
    ["ack = 8001", "ack = 8000", "seq = 8001", "ack = 9000"],
    "A SYN consumes one sequence number, so the server acknowledges 8001. The server picks its own random seq.");
  q("n6", "Unit 6 · Congestion control",
    "TCP Reno has cwnd = 20 MSS when a retransmission timeout occurs. The new ssthresh and cwnd are",
    ["10 and 1", "10 and 10", "20 and 1", "10 and 11"],
    "Timeout: ssthresh = cwnd/2 = 10, cwnd = 1 MSS, then slow start. Three duplicate ACKs would set cwnd = ssthresh = 10.");
  q("n6", "Unit 6 · Throughput",
    "Without window scaling, TCP's window is at most 65,535 bytes. On a path with a 100 ms RTT, the maximum throughput is about",
    ["5.2 Mbps", "655 kbps", "52 Mbps", "65.5 Mbps"],
    "W / RTT = 65,535 × 8 / 0.1 ≈ 5.24 Mbps, however fast the link is.");

  /* ===================== N7 · Unit 7 ===================== */
  q("n7", "Unit 7 · Ports",
    "Which pairing of protocol and port is WRONG?",
    ["SNMP trap: TCP 161", "FTP control: TCP 21", "DHCP server: UDP 67", "BGP: TCP 179"],
    "SNMP uses UDP: 161 for agent requests, 162 for traps.");
  q("n7", "Unit 7 · DNS",
    "Which DNS resource record names the mail server of a domain?",
    ["MX", "CNAME", "PTR", "NS"],
    "MX = mail exchanger. CNAME = alias, PTR = reverse lookup, NS = authoritative name server.");
  q("n7", "Unit 7 · E-mail",
    "Which protocol keeps mail on the server and lets several devices see the same folders?",
    ["IMAP", "POP3", "SMTP", "MIME"],
    "IMAP (143) keeps mail on the server. POP3 (110) normally downloads and deletes. SMTP pushes mail; MIME is a format extension.");
  q("n7", "Unit 7 · HTTP",
    "An HTTP response with status code 403 means",
    ["forbidden: the server refuses the request", "the resource was not found", "an internal server error", "the resource moved permanently"],
    "403 forbidden; 404 not found; 500 internal server error; 301 moved permanently.");

  /* ===================== N8 · Unit 8 ===================== */
  q("n8", "Unit 8 · Keys",
    "100 people each need to communicate privately with every other. How many keys are needed with symmetric-key and with public-key cryptography?",
    ["4950 and 200", "9900 and 100", "4950 and 100", "200 and 4950"],
    "Symmetric: n(n − 1)/2 = 4950 shared keys. Asymmetric: one pair per person, 2n = 200 keys.");
  q("n8", "Unit 8 · Signatures",
    "To create a digital signature, the sender uses",
    ["its own private key", "its own public key", "the receiver's public key", "the receiver's private key"],
    "Sign with your private key; anyone verifies with your public key. For confidentiality you would encrypt with the receiver's public key.");
  q("n8", "Unit 8 · IPsec",
    "Which IPsec protocol provides confidentiality (encryption) as well as authentication?",
    ["ESP", "AH", "IKE", "SPI"],
    "ESP (protocol 50) encrypts; AH (protocol 51) authenticates only. IKE sets up the SAs; the SPI identifies an SA.");
  q("n8", "Unit 8 · IPsec",
    "In IPsec tunnel mode,",
    ["the whole original IP packet is protected and a new IP header is added",
     "only the payload is protected and the original header is kept",
     "no encryption is possible",
     "the packet is sent without any IP header"],
    "Tunnel mode wraps the entire packet, as in gateway-to-gateway VPNs. Transport mode protects only the payload.");

  // counts
  sections.forEach((s) => { s.count = questions.filter((x) => x.s === s.id).length; });
  return { sections, questions };
})();
