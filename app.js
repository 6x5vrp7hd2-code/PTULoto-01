/* Controllink by Powertec, shared script, Version 12.
   Every page loads this file. It draws the header, menu and footer, then builds the page
   named in <body data-page="...">. Records are initial example records for testing and must be
   replaced with verified site records before operational use.

   Lock colours: HV safety locks BLUE (H-nnn) · LV safety locks YELLOW (L-nnn)
                 Lockout box locks RED (LB01 to LB50, same number as the box)
                 CP personal locks GREEN (CP01 to CP50) */

/* ---------- Drawings ---------- */
const DRAWINGS = {
  hvring:{title:'HV ring main · UMS01, UMS02 and colo UPMs',kind:'HV network',sys:'HV',img:'hv-ring.svg',w:2560,h:2080,r:0.0098,view:2400},
  hvxfm:{title:'HV XFM02 network · UMS03 and UMS11 to UMS14',kind:'HV network',sys:'HV',img:'hv-xfm02.svg',w:2600,h:1500,r:0.0092,view:2500},
  lvt4:{title:'LV distribution · Tier IV data hall',kind:'LV single line diagram',sys:'LV',img:'sld-lv-tier4.jpg',w:1368,h:478,r:0.0138,view:1750},
  lvhyper:{title:'LV distribution · 2N UPS and STS',kind:'LV single line diagram',sys:'LV',img:'sld-lv-hyper.jpg',w:965,h:775,r:0.0196,view:1250},
  layout:{title:'Data centre layout',kind:'LV site layout',sys:'LV',img:'dwg-layout.jpg',w:1075,h:879,r:0.0175,view:1300},
  campus:{title:'AC powered data centre',kind:'LV site layout',sys:'LV',img:'dwg-campus.jpg',w:1290,h:784,r:0.0165,view:1400},
  room:{title:'Data centre electrical room',kind:'LV room layout',sys:'LV',img:'dwg-room.jpg',w:2210,h:1230,r:0.0125,view:1800}
};

/* ---------- Dedicated safety locks ----------
   Columns: lock id, number in the circle, drawing, system, item of plant, point of isolation, x, y, detail.
   HV detail: g (UMS or UPM), ums, sw (panel or switch), swname, colo, cell, upm, kind (Isolation or Earth switch). */
const LOCKS = [["H-001", 1, "hvring", "HV", "UMS01", "VCB01 MCB1 incomer · circuit breaker isolation", 230, 143, {"g": "UMS", "ums": "UMS01", "sw": "VCB01", "swname": "MCB1 incomer", "kind": "Isolation"}], ["H-002", 2, "hvring", "HV", "UMS01", "VCB01 MCB1 incomer · earth switch", 324, 198, {"g": "UMS", "ums": "UMS01", "sw": "VCB01", "swname": "MCB1 incomer", "kind": "Earth switch"}], ["H-003", 3, "hvring", "HV", "UMS01", "VCB02 MCB2 incomer · circuit breaker isolation", 230, 273, {"g": "UMS", "ums": "UMS01", "sw": "VCB02", "swname": "MCB2 incomer", "kind": "Isolation"}], ["H-004", 4, "hvring", "HV", "UMS01", "VCB02 MCB2 incomer · earth switch", 324, 328, {"g": "UMS", "ums": "UMS01", "sw": "VCB02", "swname": "MCB2 incomer", "kind": "Earth switch"}], ["H-005", 5, "hvring", "HV", "UMS01", "VCB03 FCB Colo 1 ring, side A · circuit breaker isolation", 230, 443, {"g": "UMS", "ums": "UMS01", "sw": "VCB03", "swname": "FCB Colo 1 ring, side A", "kind": "Isolation"}], ["H-006", 6, "hvring", "HV", "UMS01", "VCB03 FCB Colo 1 ring, side A · earth switch", 324, 498, {"g": "UMS", "ums": "UMS01", "sw": "VCB03", "swname": "FCB Colo 1 ring, side A", "kind": "Earth switch"}], ["H-007", 7, "hvring", "HV", "UMS01", "VCB04 FCB Colo 2 ring, side A · circuit breaker isolation", 230, 713, {"g": "UMS", "ums": "UMS01", "sw": "VCB04", "swname": "FCB Colo 2 ring, side A", "kind": "Isolation"}], ["H-008", 8, "hvring", "HV", "UMS01", "VCB04 FCB Colo 2 ring, side A · earth switch", 324, 768, {"g": "UMS", "ums": "UMS01", "sw": "VCB04", "swname": "FCB Colo 2 ring, side A", "kind": "Earth switch"}], ["H-009", 9, "hvring", "HV", "UMS01", "VCB05 FCB Colo 3 ring, side A · circuit breaker isolation", 230, 983, {"g": "UMS", "ums": "UMS01", "sw": "VCB05", "swname": "FCB Colo 3 ring, side A", "kind": "Isolation"}], ["H-010", 10, "hvring", "HV", "UMS01", "VCB05 FCB Colo 3 ring, side A · earth switch", 324, 1038, {"g": "UMS", "ums": "UMS01", "sw": "VCB05", "swname": "FCB Colo 3 ring, side A", "kind": "Earth switch"}], ["H-011", 11, "hvring", "HV", "UMS01", "VCB06 FCB Colo 4 ring, side A · circuit breaker isolation", 230, 1253, {"g": "UMS", "ums": "UMS01", "sw": "VCB06", "swname": "FCB Colo 4 ring, side A", "kind": "Isolation"}], ["H-012", 12, "hvring", "HV", "UMS01", "VCB06 FCB Colo 4 ring, side A · earth switch", 324, 1308, {"g": "UMS", "ums": "UMS01", "sw": "VCB06", "swname": "FCB Colo 4 ring, side A", "kind": "Earth switch"}], ["H-013", 13, "hvring", "HV", "UMS01", "VCB07 FCB Colo 5 ring, side A · circuit breaker isolation", 230, 1523, {"g": "UMS", "ums": "UMS01", "sw": "VCB07", "swname": "FCB Colo 5 ring, side A", "kind": "Isolation"}], ["H-014", 14, "hvring", "HV", "UMS01", "VCB07 FCB Colo 5 ring, side A · earth switch", 324, 1578, {"g": "UMS", "ums": "UMS01", "sw": "VCB07", "swname": "FCB Colo 5 ring, side A", "kind": "Earth switch"}], ["H-015", 15, "hvring", "HV", "UMS01", "VCB08 Bus section · circuit breaker isolation", 230, 1713, {"g": "UMS", "ums": "UMS01", "sw": "VCB08", "swname": "Bus section", "kind": "Isolation"}], ["H-016", 16, "hvring", "HV", "UMS01", "VCB09 Spare · circuit breaker isolation", 230, 1833, {"g": "UMS", "ums": "UMS01", "sw": "VCB09", "swname": "Spare", "kind": "Isolation"}], ["H-017", 17, "hvring", "HV", "UMS01", "VCB09 Spare · earth switch", 324, 1888, {"g": "UMS", "ums": "UMS01", "sw": "VCB09", "swname": "Spare", "kind": "Earth switch"}], ["H-018", 18, "hvring", "HV", "UMS01", "VCB10 Spare · circuit breaker isolation", 230, 1953, {"g": "UMS", "ums": "UMS01", "sw": "VCB10", "swname": "Spare", "kind": "Isolation"}], ["H-019", 19, "hvring", "HV", "UMS01", "VCB10 Spare · earth switch", 324, 2008, {"g": "UMS", "ums": "UMS01", "sw": "VCB10", "swname": "Spare", "kind": "Earth switch"}], ["H-020", 20, "hvring", "HV", "UMS02", "VCB01 MCB1 incomer · circuit breaker isolation", 2170, 143, {"g": "UMS", "ums": "UMS02", "sw": "VCB01", "swname": "MCB1 incomer", "kind": "Isolation"}], ["H-021", 21, "hvring", "HV", "UMS02", "VCB01 MCB1 incomer · earth switch", 2076, 198, {"g": "UMS", "ums": "UMS02", "sw": "VCB01", "swname": "MCB1 incomer", "kind": "Earth switch"}], ["H-022", 22, "hvring", "HV", "UMS02", "VCB02 MCB2 incomer · circuit breaker isolation", 2170, 273, {"g": "UMS", "ums": "UMS02", "sw": "VCB02", "swname": "MCB2 incomer", "kind": "Isolation"}], ["H-023", 23, "hvring", "HV", "UMS02", "VCB02 MCB2 incomer · earth switch", 2076, 328, {"g": "UMS", "ums": "UMS02", "sw": "VCB02", "swname": "MCB2 incomer", "kind": "Earth switch"}], ["H-024", 24, "hvring", "HV", "UMS02", "VCB03 FCB Colo 1 ring, side B · circuit breaker isolation", 2170, 443, {"g": "UMS", "ums": "UMS02", "sw": "VCB03", "swname": "FCB Colo 1 ring, side B", "kind": "Isolation"}], ["H-025", 25, "hvring", "HV", "UMS02", "VCB03 FCB Colo 1 ring, side B · earth switch", 2076, 498, {"g": "UMS", "ums": "UMS02", "sw": "VCB03", "swname": "FCB Colo 1 ring, side B", "kind": "Earth switch"}], ["H-026", 26, "hvring", "HV", "UMS02", "VCB04 FCB Colo 2 ring, side B · circuit breaker isolation", 2170, 713, {"g": "UMS", "ums": "UMS02", "sw": "VCB04", "swname": "FCB Colo 2 ring, side B", "kind": "Isolation"}], ["H-027", 27, "hvring", "HV", "UMS02", "VCB04 FCB Colo 2 ring, side B · earth switch", 2076, 768, {"g": "UMS", "ums": "UMS02", "sw": "VCB04", "swname": "FCB Colo 2 ring, side B", "kind": "Earth switch"}], ["H-028", 28, "hvring", "HV", "UMS02", "VCB05 FCB Colo 3 ring, side B · circuit breaker isolation", 2170, 983, {"g": "UMS", "ums": "UMS02", "sw": "VCB05", "swname": "FCB Colo 3 ring, side B", "kind": "Isolation"}], ["H-029", 29, "hvring", "HV", "UMS02", "VCB05 FCB Colo 3 ring, side B · earth switch", 2076, 1038, {"g": "UMS", "ums": "UMS02", "sw": "VCB05", "swname": "FCB Colo 3 ring, side B", "kind": "Earth switch"}], ["H-030", 30, "hvring", "HV", "UMS02", "VCB06 FCB Colo 4 ring, side B · circuit breaker isolation", 2170, 1253, {"g": "UMS", "ums": "UMS02", "sw": "VCB06", "swname": "FCB Colo 4 ring, side B", "kind": "Isolation"}], ["H-031", 31, "hvring", "HV", "UMS02", "VCB06 FCB Colo 4 ring, side B · earth switch", 2076, 1308, {"g": "UMS", "ums": "UMS02", "sw": "VCB06", "swname": "FCB Colo 4 ring, side B", "kind": "Earth switch"}], ["H-032", 32, "hvring", "HV", "UMS02", "VCB07 FCB Colo 5 ring, side B · circuit breaker isolation", 2170, 1523, {"g": "UMS", "ums": "UMS02", "sw": "VCB07", "swname": "FCB Colo 5 ring, side B", "kind": "Isolation"}], ["H-033", 33, "hvring", "HV", "UMS02", "VCB07 FCB Colo 5 ring, side B · earth switch", 2076, 1578, {"g": "UMS", "ums": "UMS02", "sw": "VCB07", "swname": "FCB Colo 5 ring, side B", "kind": "Earth switch"}], ["H-034", 34, "hvring", "HV", "UMS02", "VCB08 FCB to UMS03 · circuit breaker isolation", 2170, 1713, {"g": "UMS", "ums": "UMS02", "sw": "VCB08", "swname": "FCB to UMS03", "kind": "Isolation"}], ["H-035", 35, "hvring", "HV", "UMS02", "VCB08 FCB to UMS03 · earth switch", 2076, 1768, {"g": "UMS", "ums": "UMS02", "sw": "VCB08", "swname": "FCB to UMS03", "kind": "Earth switch"}], ["H-036", 36, "hvring", "HV", "UMS02", "VCB09 FCB loop feeder to UMS11-14 · circuit breaker isolation", 2170, 1833, {"g": "UMS", "ums": "UMS02", "sw": "VCB09", "swname": "FCB loop feeder to UMS11-14", "kind": "Isolation"}], ["H-037", 37, "hvring", "HV", "UMS02", "VCB09 FCB loop feeder to UMS11-14 · earth switch", 2076, 1888, {"g": "UMS", "ums": "UMS02", "sw": "VCB09", "swname": "FCB loop feeder to UMS11-14", "kind": "Earth switch"}], ["H-038", 38, "hvring", "HV", "UMS02", "VCB10 Bus section · circuit breaker isolation", 2170, 1953, {"g": "UMS", "ums": "UMS02", "sw": "VCB10", "swname": "Bus section", "kind": "Isolation"}], ["H-039", 39, "hvxfm", "HV", "UMS03", "VCB01 Incomer from UMS02 · circuit breaker isolation", 974, 275, {"g": "UMS", "ums": "UMS03", "sw": "VCB01", "swname": "Incomer from UMS02", "kind": "Isolation"}], ["H-040", 40, "hvxfm", "HV", "UMS03", "VCB01 Incomer from UMS02 · earth switch", 1050, 261, {"g": "UMS", "ums": "UMS03", "sw": "VCB01", "swname": "Incomer from UMS02", "kind": "Earth switch"}], ["H-041", 41, "hvxfm", "HV", "UMS03", "VCB02 FCB to UMS11 · circuit breaker isolation", 1084, 385, {"g": "UMS", "ums": "UMS03", "sw": "VCB02", "swname": "FCB to UMS11", "kind": "Isolation"}], ["H-042", 42, "hvxfm", "HV", "UMS03", "VCB02 FCB to UMS11 · earth switch", 1160, 425, {"g": "UMS", "ums": "UMS03", "sw": "VCB02", "swname": "FCB to UMS11", "kind": "Earth switch"}], ["H-043", 43, "hvxfm", "HV", "UMS03", "VCB03 FCB to UMS12 · circuit breaker isolation", 1194, 385, {"g": "UMS", "ums": "UMS03", "sw": "VCB03", "swname": "FCB to UMS12", "kind": "Isolation"}], ["H-044", 44, "hvxfm", "HV", "UMS03", "VCB03 FCB to UMS12 · earth switch", 1270, 425, {"g": "UMS", "ums": "UMS03", "sw": "VCB03", "swname": "FCB to UMS12", "kind": "Earth switch"}], ["H-045", 45, "hvxfm", "HV", "UMS03", "VCB04 FCB to UMS13 · circuit breaker isolation", 1304, 385, {"g": "UMS", "ums": "UMS03", "sw": "VCB04", "swname": "FCB to UMS13", "kind": "Isolation"}], ["H-046", 46, "hvxfm", "HV", "UMS03", "VCB04 FCB to UMS13 · earth switch", 1380, 425, {"g": "UMS", "ums": "UMS03", "sw": "VCB04", "swname": "FCB to UMS13", "kind": "Earth switch"}], ["H-047", 47, "hvxfm", "HV", "UMS03", "VCB05 FCB to UMS14 · circuit breaker isolation", 1414, 385, {"g": "UMS", "ums": "UMS03", "sw": "VCB05", "swname": "FCB to UMS14", "kind": "Isolation"}], ["H-048", 48, "hvxfm", "HV", "UMS03", "VCB05 FCB to UMS14 · earth switch", 1490, 425, {"g": "UMS", "ums": "UMS03", "sw": "VCB05", "swname": "FCB to UMS14", "kind": "Earth switch"}], ["H-049", 49, "hvxfm", "HV", "UMS03", "VCB06 FCB spare · circuit breaker isolation", 1524, 385, {"g": "UMS", "ums": "UMS03", "sw": "VCB06", "swname": "FCB spare", "kind": "Isolation"}], ["H-050", 50, "hvxfm", "HV", "UMS03", "VCB06 FCB spare · earth switch", 1600, 425, {"g": "UMS", "ums": "UMS03", "sw": "VCB06", "swname": "FCB spare", "kind": "Earth switch"}], ["H-051", 51, "hvxfm", "HV", "UMS11", "VCB01 Incomer from UMS03 · circuit breaker isolation", 128, 780, {"g": "UMS", "ums": "UMS11", "sw": "VCB01", "swname": "Incomer from UMS03", "kind": "Isolation"}], ["H-052", 52, "hvxfm", "HV", "UMS11", "VCB01 Incomer from UMS03 · earth switch", 190, 822, {"g": "UMS", "ums": "UMS11", "sw": "VCB01", "swname": "Incomer from UMS03", "kind": "Earth switch"}], ["H-053", 53, "hvxfm", "HV", "UMS11", "VCB02 Loop in · circuit breaker isolation", 196, 780, {"g": "UMS", "ums": "UMS11", "sw": "VCB02", "swname": "Loop in", "kind": "Isolation"}], ["H-054", 54, "hvxfm", "HV", "UMS11", "VCB02 Loop in · earth switch", 258, 822, {"g": "UMS", "ums": "UMS11", "sw": "VCB02", "swname": "Loop in", "kind": "Earth switch"}], ["H-055", 55, "hvxfm", "HV", "UMS11", "VCB03 Loop out to UMS12 · circuit breaker isolation", 264, 780, {"g": "UMS", "ums": "UMS11", "sw": "VCB03", "swname": "Loop out to UMS12", "kind": "Isolation"}], ["H-056", 56, "hvxfm", "HV", "UMS11", "VCB03 Loop out to UMS12 · earth switch", 326, 822, {"g": "UMS", "ums": "UMS11", "sw": "VCB03", "swname": "Loop out to UMS12", "kind": "Earth switch"}], ["H-057", 57, "hvxfm", "HV", "UMS11", "VCB04 FCB Colo 1 cell 1 XFM02 · circuit breaker isolation", 332, 940, {"g": "UMS", "ums": "UMS11", "sw": "VCB04", "swname": "FCB Colo 1 cell 1 XFM02", "kind": "Isolation"}], ["H-058", 58, "hvxfm", "HV", "UMS11", "VCB04 FCB Colo 1 cell 1 XFM02 · earth switch", 376, 1012, {"g": "UMS", "ums": "UMS11", "sw": "VCB04", "swname": "FCB Colo 1 cell 1 XFM02", "kind": "Earth switch"}], ["H-059", 59, "hvxfm", "HV", "UMS11", "VCB05 FCB Colo 2 cell 1 XFM02 · circuit breaker isolation", 400, 940, {"g": "UMS", "ums": "UMS11", "sw": "VCB05", "swname": "FCB Colo 2 cell 1 XFM02", "kind": "Isolation"}], ["H-060", 60, "hvxfm", "HV", "UMS11", "VCB05 FCB Colo 2 cell 1 XFM02 · earth switch", 444, 1012, {"g": "UMS", "ums": "UMS11", "sw": "VCB05", "swname": "FCB Colo 2 cell 1 XFM02", "kind": "Earth switch"}], ["H-061", 61, "hvxfm", "HV", "UMS11", "VCB06 FCB Colo 3 cell 1 XFM02 · circuit breaker isolation", 468, 940, {"g": "UMS", "ums": "UMS11", "sw": "VCB06", "swname": "FCB Colo 3 cell 1 XFM02", "kind": "Isolation"}], ["H-062", 62, "hvxfm", "HV", "UMS11", "VCB06 FCB Colo 3 cell 1 XFM02 · earth switch", 512, 1012, {"g": "UMS", "ums": "UMS11", "sw": "VCB06", "swname": "FCB Colo 3 cell 1 XFM02", "kind": "Earth switch"}], ["H-063", 63, "hvxfm", "HV", "UMS11", "VCB07 FCB Colo 4 cell 1 XFM02 · circuit breaker isolation", 536, 940, {"g": "UMS", "ums": "UMS11", "sw": "VCB07", "swname": "FCB Colo 4 cell 1 XFM02", "kind": "Isolation"}], ["H-064", 64, "hvxfm", "HV", "UMS11", "VCB07 FCB Colo 4 cell 1 XFM02 · earth switch", 580, 1012, {"g": "UMS", "ums": "UMS11", "sw": "VCB07", "swname": "FCB Colo 4 cell 1 XFM02", "kind": "Earth switch"}], ["H-065", 65, "hvxfm", "HV", "UMS11", "VCB08 FCB Colo 5 cell 1 XFM02 · circuit breaker isolation", 604, 940, {"g": "UMS", "ums": "UMS11", "sw": "VCB08", "swname": "FCB Colo 5 cell 1 XFM02", "kind": "Isolation"}], ["H-066", 66, "hvxfm", "HV", "UMS11", "VCB08 FCB Colo 5 cell 1 XFM02 · earth switch", 648, 1012, {"g": "UMS", "ums": "UMS11", "sw": "VCB08", "swname": "FCB Colo 5 cell 1 XFM02", "kind": "Earth switch"}], ["H-067", 67, "hvxfm", "HV", "UMS12", "VCB01 Incomer from UMS03 · circuit breaker isolation", 748, 780, {"g": "UMS", "ums": "UMS12", "sw": "VCB01", "swname": "Incomer from UMS03", "kind": "Isolation"}], ["H-068", 68, "hvxfm", "HV", "UMS12", "VCB01 Incomer from UMS03 · earth switch", 810, 822, {"g": "UMS", "ums": "UMS12", "sw": "VCB01", "swname": "Incomer from UMS03", "kind": "Earth switch"}], ["H-069", 69, "hvxfm", "HV", "UMS12", "VCB02 Loop in · circuit breaker isolation", 816, 780, {"g": "UMS", "ums": "UMS12", "sw": "VCB02", "swname": "Loop in", "kind": "Isolation"}], ["H-070", 70, "hvxfm", "HV", "UMS12", "VCB02 Loop in · earth switch", 878, 822, {"g": "UMS", "ums": "UMS12", "sw": "VCB02", "swname": "Loop in", "kind": "Earth switch"}], ["H-071", 71, "hvxfm", "HV", "UMS12", "VCB03 Loop out to UMS13 · circuit breaker isolation", 884, 780, {"g": "UMS", "ums": "UMS12", "sw": "VCB03", "swname": "Loop out to UMS13", "kind": "Isolation"}], ["H-072", 72, "hvxfm", "HV", "UMS12", "VCB03 Loop out to UMS13 · earth switch", 946, 822, {"g": "UMS", "ums": "UMS12", "sw": "VCB03", "swname": "Loop out to UMS13", "kind": "Earth switch"}], ["H-073", 73, "hvxfm", "HV", "UMS12", "VCB04 FCB Colo 1 cell 2 XFM02 · circuit breaker isolation", 952, 940, {"g": "UMS", "ums": "UMS12", "sw": "VCB04", "swname": "FCB Colo 1 cell 2 XFM02", "kind": "Isolation"}], ["H-074", 74, "hvxfm", "HV", "UMS12", "VCB04 FCB Colo 1 cell 2 XFM02 · earth switch", 996, 1012, {"g": "UMS", "ums": "UMS12", "sw": "VCB04", "swname": "FCB Colo 1 cell 2 XFM02", "kind": "Earth switch"}], ["H-075", 75, "hvxfm", "HV", "UMS12", "VCB05 FCB Colo 2 cell 2 XFM02 · circuit breaker isolation", 1020, 940, {"g": "UMS", "ums": "UMS12", "sw": "VCB05", "swname": "FCB Colo 2 cell 2 XFM02", "kind": "Isolation"}], ["H-076", 76, "hvxfm", "HV", "UMS12", "VCB05 FCB Colo 2 cell 2 XFM02 · earth switch", 1064, 1012, {"g": "UMS", "ums": "UMS12", "sw": "VCB05", "swname": "FCB Colo 2 cell 2 XFM02", "kind": "Earth switch"}], ["H-077", 77, "hvxfm", "HV", "UMS12", "VCB06 FCB Colo 3 cell 2 XFM02 · circuit breaker isolation", 1088, 940, {"g": "UMS", "ums": "UMS12", "sw": "VCB06", "swname": "FCB Colo 3 cell 2 XFM02", "kind": "Isolation"}], ["H-078", 78, "hvxfm", "HV", "UMS12", "VCB06 FCB Colo 3 cell 2 XFM02 · earth switch", 1132, 1012, {"g": "UMS", "ums": "UMS12", "sw": "VCB06", "swname": "FCB Colo 3 cell 2 XFM02", "kind": "Earth switch"}], ["H-079", 79, "hvxfm", "HV", "UMS12", "VCB07 FCB Colo 4 cell 2 XFM02 · circuit breaker isolation", 1156, 940, {"g": "UMS", "ums": "UMS12", "sw": "VCB07", "swname": "FCB Colo 4 cell 2 XFM02", "kind": "Isolation"}], ["H-080", 80, "hvxfm", "HV", "UMS12", "VCB07 FCB Colo 4 cell 2 XFM02 · earth switch", 1200, 1012, {"g": "UMS", "ums": "UMS12", "sw": "VCB07", "swname": "FCB Colo 4 cell 2 XFM02", "kind": "Earth switch"}], ["H-081", 81, "hvxfm", "HV", "UMS12", "VCB08 FCB Colo 5 cell 2 XFM02 · circuit breaker isolation", 1224, 940, {"g": "UMS", "ums": "UMS12", "sw": "VCB08", "swname": "FCB Colo 5 cell 2 XFM02", "kind": "Isolation"}], ["H-082", 82, "hvxfm", "HV", "UMS12", "VCB08 FCB Colo 5 cell 2 XFM02 · earth switch", 1268, 1012, {"g": "UMS", "ums": "UMS12", "sw": "VCB08", "swname": "FCB Colo 5 cell 2 XFM02", "kind": "Earth switch"}], ["H-083", 83, "hvxfm", "HV", "UMS13", "VCB01 Incomer from UMS03 · circuit breaker isolation", 1368, 780, {"g": "UMS", "ums": "UMS13", "sw": "VCB01", "swname": "Incomer from UMS03", "kind": "Isolation"}], ["H-084", 84, "hvxfm", "HV", "UMS13", "VCB01 Incomer from UMS03 · earth switch", 1430, 822, {"g": "UMS", "ums": "UMS13", "sw": "VCB01", "swname": "Incomer from UMS03", "kind": "Earth switch"}], ["H-085", 85, "hvxfm", "HV", "UMS13", "VCB02 Loop in · circuit breaker isolation", 1436, 780, {"g": "UMS", "ums": "UMS13", "sw": "VCB02", "swname": "Loop in", "kind": "Isolation"}], ["H-086", 86, "hvxfm", "HV", "UMS13", "VCB02 Loop in · earth switch", 1498, 822, {"g": "UMS", "ums": "UMS13", "sw": "VCB02", "swname": "Loop in", "kind": "Earth switch"}], ["H-087", 87, "hvxfm", "HV", "UMS13", "VCB03 Loop out to UMS14 · circuit breaker isolation", 1504, 780, {"g": "UMS", "ums": "UMS13", "sw": "VCB03", "swname": "Loop out to UMS14", "kind": "Isolation"}], ["H-088", 88, "hvxfm", "HV", "UMS13", "VCB03 Loop out to UMS14 · earth switch", 1566, 822, {"g": "UMS", "ums": "UMS13", "sw": "VCB03", "swname": "Loop out to UMS14", "kind": "Earth switch"}], ["H-089", 89, "hvxfm", "HV", "UMS13", "VCB04 FCB Colo 1 cell 3 XFM02 · circuit breaker isolation", 1572, 940, {"g": "UMS", "ums": "UMS13", "sw": "VCB04", "swname": "FCB Colo 1 cell 3 XFM02", "kind": "Isolation"}], ["H-090", 90, "hvxfm", "HV", "UMS13", "VCB04 FCB Colo 1 cell 3 XFM02 · earth switch", 1616, 1012, {"g": "UMS", "ums": "UMS13", "sw": "VCB04", "swname": "FCB Colo 1 cell 3 XFM02", "kind": "Earth switch"}], ["H-091", 91, "hvxfm", "HV", "UMS13", "VCB05 FCB Colo 2 cell 3 XFM02 · circuit breaker isolation", 1640, 940, {"g": "UMS", "ums": "UMS13", "sw": "VCB05", "swname": "FCB Colo 2 cell 3 XFM02", "kind": "Isolation"}], ["H-092", 92, "hvxfm", "HV", "UMS13", "VCB05 FCB Colo 2 cell 3 XFM02 · earth switch", 1684, 1012, {"g": "UMS", "ums": "UMS13", "sw": "VCB05", "swname": "FCB Colo 2 cell 3 XFM02", "kind": "Earth switch"}], ["H-093", 93, "hvxfm", "HV", "UMS13", "VCB06 FCB Colo 3 cell 3 XFM02 · circuit breaker isolation", 1708, 940, {"g": "UMS", "ums": "UMS13", "sw": "VCB06", "swname": "FCB Colo 3 cell 3 XFM02", "kind": "Isolation"}], ["H-094", 94, "hvxfm", "HV", "UMS13", "VCB06 FCB Colo 3 cell 3 XFM02 · earth switch", 1752, 1012, {"g": "UMS", "ums": "UMS13", "sw": "VCB06", "swname": "FCB Colo 3 cell 3 XFM02", "kind": "Earth switch"}], ["H-095", 95, "hvxfm", "HV", "UMS13", "VCB07 FCB Colo 4 cell 3 XFM02 · circuit breaker isolation", 1776, 940, {"g": "UMS", "ums": "UMS13", "sw": "VCB07", "swname": "FCB Colo 4 cell 3 XFM02", "kind": "Isolation"}], ["H-096", 96, "hvxfm", "HV", "UMS13", "VCB07 FCB Colo 4 cell 3 XFM02 · earth switch", 1820, 1012, {"g": "UMS", "ums": "UMS13", "sw": "VCB07", "swname": "FCB Colo 4 cell 3 XFM02", "kind": "Earth switch"}], ["H-097", 97, "hvxfm", "HV", "UMS13", "VCB08 FCB Colo 5 cell 3 XFM02 · circuit breaker isolation", 1844, 940, {"g": "UMS", "ums": "UMS13", "sw": "VCB08", "swname": "FCB Colo 5 cell 3 XFM02", "kind": "Isolation"}], ["H-098", 98, "hvxfm", "HV", "UMS13", "VCB08 FCB Colo 5 cell 3 XFM02 · earth switch", 1888, 1012, {"g": "UMS", "ums": "UMS13", "sw": "VCB08", "swname": "FCB Colo 5 cell 3 XFM02", "kind": "Earth switch"}], ["H-099", 99, "hvxfm", "HV", "UMS14", "VCB01 Incomer from UMS03 · circuit breaker isolation", 1988, 780, {"g": "UMS", "ums": "UMS14", "sw": "VCB01", "swname": "Incomer from UMS03", "kind": "Isolation"}], ["H-100", 100, "hvxfm", "HV", "UMS14", "VCB01 Incomer from UMS03 · earth switch", 2050, 822, {"g": "UMS", "ums": "UMS14", "sw": "VCB01", "swname": "Incomer from UMS03", "kind": "Earth switch"}], ["H-101", 101, "hvxfm", "HV", "UMS14", "VCB02 Loop in · circuit breaker isolation", 2056, 780, {"g": "UMS", "ums": "UMS14", "sw": "VCB02", "swname": "Loop in", "kind": "Isolation"}], ["H-102", 102, "hvxfm", "HV", "UMS14", "VCB02 Loop in · earth switch", 2118, 822, {"g": "UMS", "ums": "UMS14", "sw": "VCB02", "swname": "Loop in", "kind": "Earth switch"}], ["H-103", 103, "hvxfm", "HV", "UMS14", "VCB03 FCB Colo 1 cell 4 XFM02 · circuit breaker isolation", 2124, 940, {"g": "UMS", "ums": "UMS14", "sw": "VCB03", "swname": "FCB Colo 1 cell 4 XFM02", "kind": "Isolation"}], ["H-104", 104, "hvxfm", "HV", "UMS14", "VCB03 FCB Colo 1 cell 4 XFM02 · earth switch", 2168, 1012, {"g": "UMS", "ums": "UMS14", "sw": "VCB03", "swname": "FCB Colo 1 cell 4 XFM02", "kind": "Earth switch"}], ["H-105", 105, "hvxfm", "HV", "UMS14", "VCB04 FCB Colo 2 cell 4 XFM02 · circuit breaker isolation", 2192, 940, {"g": "UMS", "ums": "UMS14", "sw": "VCB04", "swname": "FCB Colo 2 cell 4 XFM02", "kind": "Isolation"}], ["H-106", 106, "hvxfm", "HV", "UMS14", "VCB04 FCB Colo 2 cell 4 XFM02 · earth switch", 2236, 1012, {"g": "UMS", "ums": "UMS14", "sw": "VCB04", "swname": "FCB Colo 2 cell 4 XFM02", "kind": "Earth switch"}], ["H-107", 107, "hvxfm", "HV", "UMS14", "VCB05 FCB Colo 3 cell 4 XFM02 · circuit breaker isolation", 2260, 940, {"g": "UMS", "ums": "UMS14", "sw": "VCB05", "swname": "FCB Colo 3 cell 4 XFM02", "kind": "Isolation"}], ["H-108", 108, "hvxfm", "HV", "UMS14", "VCB05 FCB Colo 3 cell 4 XFM02 · earth switch", 2304, 1012, {"g": "UMS", "ums": "UMS14", "sw": "VCB05", "swname": "FCB Colo 3 cell 4 XFM02", "kind": "Earth switch"}], ["H-109", 109, "hvxfm", "HV", "UMS14", "VCB06 FCB Colo 4 cell 4 XFM02 · circuit breaker isolation", 2328, 940, {"g": "UMS", "ums": "UMS14", "sw": "VCB06", "swname": "FCB Colo 4 cell 4 XFM02", "kind": "Isolation"}], ["H-110", 110, "hvxfm", "HV", "UMS14", "VCB06 FCB Colo 4 cell 4 XFM02 · earth switch", 2372, 1012, {"g": "UMS", "ums": "UMS14", "sw": "VCB06", "swname": "FCB Colo 4 cell 4 XFM02", "kind": "Earth switch"}], ["H-111", 111, "hvxfm", "HV", "UMS14", "VCB07 FCB Colo 5 cell 4 XFM02 · circuit breaker isolation", 2396, 940, {"g": "UMS", "ums": "UMS14", "sw": "VCB07", "swname": "FCB Colo 5 cell 4 XFM02", "kind": "Isolation"}], ["H-112", 112, "hvxfm", "HV", "UMS14", "VCB07 FCB Colo 5 cell 4 XFM02 · earth switch", 2440, 1012, {"g": "UMS", "ums": "UMS14", "sw": "VCB07", "swname": "FCB Colo 5 cell 4 XFM02", "kind": "Earth switch"}], ["H-113", 113, "hvring", "HV", "Colo 1 · Cell 1 UPM", "MCS1 vacuum ring switch · isolation", 533, 442, {"g": "UPM", "colo": 1, "cell": "Cell 1", "upm": "C1-1", "sw": "MCS1", "kind": "Isolation"}], ["H-114", 114, "hvring", "HV", "Colo 1 · Cell 1 UPM", "MCS1 vacuum ring switch · earth switch", 558, 522, {"g": "UPM", "colo": 1, "cell": "Cell 1", "upm": "C1-1", "sw": "MCS1", "kind": "Earth switch"}], ["H-115", 115, "hvring", "HV", "Colo 1 · Cell 1 UPM", "MCS2 vacuum ring switch · isolation", 699, 442, {"g": "UPM", "colo": 1, "cell": "Cell 1", "upm": "C1-1", "sw": "MCS2", "kind": "Isolation"}], ["H-116", 116, "hvring", "HV", "Colo 1 · Cell 1 UPM", "MCS2 vacuum ring switch · earth switch", 724, 522, {"g": "UPM", "colo": 1, "cell": "Cell 1", "upm": "C1-1", "sw": "MCS2", "kind": "Earth switch"}], ["H-117", 117, "hvring", "HV", "Colo 1 · Cell 1 UPM", "VCB to own XFM01 · circuit breaker isolation", 586, 545, {"g": "UPM", "colo": 1, "cell": "Cell 1", "upm": "C1-1", "sw": "VCB", "kind": "Isolation"}], ["H-118", 118, "hvring", "HV", "Colo 1 · Cell 1 UPM", "VCB to own XFM01 · earth switch", 696, 566, {"g": "UPM", "colo": 1, "cell": "Cell 1", "upm": "C1-1", "sw": "VCB", "kind": "Earth switch"}], ["H-119", 119, "hvring", "HV", "Colo 1 · Cell 2 UPM", "MCS1 vacuum ring switch · isolation", 825, 442, {"g": "UPM", "colo": 1, "cell": "Cell 2", "upm": "C1-2", "sw": "MCS1", "kind": "Isolation"}], ["H-120", 120, "hvring", "HV", "Colo 1 · Cell 2 UPM", "MCS1 vacuum ring switch · earth switch", 850, 522, {"g": "UPM", "colo": 1, "cell": "Cell 2", "upm": "C1-2", "sw": "MCS1", "kind": "Earth switch"}], ["H-121", 121, "hvring", "HV", "Colo 1 · Cell 2 UPM", "MCS2 vacuum ring switch · isolation", 991, 442, {"g": "UPM", "colo": 1, "cell": "Cell 2", "upm": "C1-2", "sw": "MCS2", "kind": "Isolation"}], ["H-122", 122, "hvring", "HV", "Colo 1 · Cell 2 UPM", "MCS2 vacuum ring switch · earth switch", 1016, 522, {"g": "UPM", "colo": 1, "cell": "Cell 2", "upm": "C1-2", "sw": "MCS2", "kind": "Earth switch"}], ["H-123", 123, "hvring", "HV", "Colo 1 · Cell 2 UPM", "VCB to own XFM01 · circuit breaker isolation", 878, 545, {"g": "UPM", "colo": 1, "cell": "Cell 2", "upm": "C1-2", "sw": "VCB", "kind": "Isolation"}], ["H-124", 124, "hvring", "HV", "Colo 1 · Cell 2 UPM", "VCB to own XFM01 · earth switch", 988, 566, {"g": "UPM", "colo": 1, "cell": "Cell 2", "upm": "C1-2", "sw": "VCB", "kind": "Earth switch"}], ["H-125", 125, "hvring", "HV", "Colo 1 · Cell 3 UPM", "MCS1 vacuum ring switch · isolation", 1117, 442, {"g": "UPM", "colo": 1, "cell": "Cell 3", "upm": "C1-3", "sw": "MCS1", "kind": "Isolation"}], ["H-126", 126, "hvring", "HV", "Colo 1 · Cell 3 UPM", "MCS1 vacuum ring switch · earth switch", 1142, 522, {"g": "UPM", "colo": 1, "cell": "Cell 3", "upm": "C1-3", "sw": "MCS1", "kind": "Earth switch"}], ["H-127", 127, "hvring", "HV", "Colo 1 · Cell 3 UPM", "MCS2 vacuum ring switch · isolation", 1283, 442, {"g": "UPM", "colo": 1, "cell": "Cell 3", "upm": "C1-3", "sw": "MCS2", "kind": "Isolation"}], ["H-128", 128, "hvring", "HV", "Colo 1 · Cell 3 UPM", "MCS2 vacuum ring switch · earth switch", 1308, 522, {"g": "UPM", "colo": 1, "cell": "Cell 3", "upm": "C1-3", "sw": "MCS2", "kind": "Earth switch"}], ["H-129", 129, "hvring", "HV", "Colo 1 · Cell 3 UPM", "VCB to own XFM01 · circuit breaker isolation", 1170, 545, {"g": "UPM", "colo": 1, "cell": "Cell 3", "upm": "C1-3", "sw": "VCB", "kind": "Isolation"}], ["H-130", 130, "hvring", "HV", "Colo 1 · Cell 3 UPM", "VCB to own XFM01 · earth switch", 1280, 566, {"g": "UPM", "colo": 1, "cell": "Cell 3", "upm": "C1-3", "sw": "VCB", "kind": "Earth switch"}], ["H-131", 131, "hvring", "HV", "Colo 1 · Cell 4 UPM", "MCS1 vacuum ring switch · isolation", 1409, 442, {"g": "UPM", "colo": 1, "cell": "Cell 4", "upm": "C1-4", "sw": "MCS1", "kind": "Isolation"}], ["H-132", 132, "hvring", "HV", "Colo 1 · Cell 4 UPM", "MCS1 vacuum ring switch · earth switch", 1434, 522, {"g": "UPM", "colo": 1, "cell": "Cell 4", "upm": "C1-4", "sw": "MCS1", "kind": "Earth switch"}], ["H-133", 133, "hvring", "HV", "Colo 1 · Cell 4 UPM", "MCS2 vacuum ring switch · isolation", 1575, 442, {"g": "UPM", "colo": 1, "cell": "Cell 4", "upm": "C1-4", "sw": "MCS2", "kind": "Isolation"}], ["H-134", 134, "hvring", "HV", "Colo 1 · Cell 4 UPM", "MCS2 vacuum ring switch · earth switch", 1600, 522, {"g": "UPM", "colo": 1, "cell": "Cell 4", "upm": "C1-4", "sw": "MCS2", "kind": "Earth switch"}], ["H-135", 135, "hvring", "HV", "Colo 1 · Cell 4 UPM", "VCB to own XFM01 · circuit breaker isolation", 1462, 545, {"g": "UPM", "colo": 1, "cell": "Cell 4", "upm": "C1-4", "sw": "VCB", "kind": "Isolation"}], ["H-136", 136, "hvring", "HV", "Colo 1 · Cell 4 UPM", "VCB to own XFM01 · earth switch", 1572, 566, {"g": "UPM", "colo": 1, "cell": "Cell 4", "upm": "C1-4", "sw": "VCB", "kind": "Earth switch"}], ["H-137", 137, "hvring", "HV", "Colo 1 · Admin UPM", "MCS1 vacuum ring switch · isolation", 1701, 442, {"g": "UPM", "colo": 1, "cell": "Admin", "upm": "C1-ADM", "sw": "MCS1", "kind": "Isolation"}], ["H-138", 138, "hvring", "HV", "Colo 1 · Admin UPM", "MCS1 vacuum ring switch · earth switch", 1726, 522, {"g": "UPM", "colo": 1, "cell": "Admin", "upm": "C1-ADM", "sw": "MCS1", "kind": "Earth switch"}], ["H-139", 139, "hvring", "HV", "Colo 1 · Admin UPM", "MCS2 vacuum ring switch · isolation", 1867, 442, {"g": "UPM", "colo": 1, "cell": "Admin", "upm": "C1-ADM", "sw": "MCS2", "kind": "Isolation"}], ["H-140", 140, "hvring", "HV", "Colo 1 · Admin UPM", "MCS2 vacuum ring switch · earth switch", 1892, 522, {"g": "UPM", "colo": 1, "cell": "Admin", "upm": "C1-ADM", "sw": "MCS2", "kind": "Earth switch"}], ["H-141", 141, "hvring", "HV", "Colo 1 · Admin UPM", "VCB to own XFM01 · circuit breaker isolation", 1754, 545, {"g": "UPM", "colo": 1, "cell": "Admin", "upm": "C1-ADM", "sw": "VCB", "kind": "Isolation"}], ["H-142", 142, "hvring", "HV", "Colo 1 · Admin UPM", "VCB to own XFM01 · earth switch", 1864, 566, {"g": "UPM", "colo": 1, "cell": "Admin", "upm": "C1-ADM", "sw": "VCB", "kind": "Earth switch"}], ["H-143", 143, "hvring", "HV", "Colo 2 · Cell 1 UPM", "MCS1 vacuum ring switch · isolation", 679, 712, {"g": "UPM", "colo": 2, "cell": "Cell 1", "upm": "C2-1", "sw": "MCS1", "kind": "Isolation"}], ["H-144", 144, "hvring", "HV", "Colo 2 · Cell 1 UPM", "MCS1 vacuum ring switch · earth switch", 704, 792, {"g": "UPM", "colo": 2, "cell": "Cell 1", "upm": "C2-1", "sw": "MCS1", "kind": "Earth switch"}], ["H-145", 145, "hvring", "HV", "Colo 2 · Cell 1 UPM", "MCS2 vacuum ring switch · isolation", 845, 712, {"g": "UPM", "colo": 2, "cell": "Cell 1", "upm": "C2-1", "sw": "MCS2", "kind": "Isolation"}], ["H-146", 146, "hvring", "HV", "Colo 2 · Cell 1 UPM", "MCS2 vacuum ring switch · earth switch", 870, 792, {"g": "UPM", "colo": 2, "cell": "Cell 1", "upm": "C2-1", "sw": "MCS2", "kind": "Earth switch"}], ["H-147", 147, "hvring", "HV", "Colo 2 · Cell 1 UPM", "VCB to own XFM01 · circuit breaker isolation", 732, 815, {"g": "UPM", "colo": 2, "cell": "Cell 1", "upm": "C2-1", "sw": "VCB", "kind": "Isolation"}], ["H-148", 148, "hvring", "HV", "Colo 2 · Cell 1 UPM", "VCB to own XFM01 · earth switch", 842, 836, {"g": "UPM", "colo": 2, "cell": "Cell 1", "upm": "C2-1", "sw": "VCB", "kind": "Earth switch"}], ["H-149", 149, "hvring", "HV", "Colo 2 · Cell 2 UPM", "MCS1 vacuum ring switch · isolation", 971, 712, {"g": "UPM", "colo": 2, "cell": "Cell 2", "upm": "C2-2", "sw": "MCS1", "kind": "Isolation"}], ["H-150", 150, "hvring", "HV", "Colo 2 · Cell 2 UPM", "MCS1 vacuum ring switch · earth switch", 996, 792, {"g": "UPM", "colo": 2, "cell": "Cell 2", "upm": "C2-2", "sw": "MCS1", "kind": "Earth switch"}], ["H-151", 151, "hvring", "HV", "Colo 2 · Cell 2 UPM", "MCS2 vacuum ring switch · isolation", 1137, 712, {"g": "UPM", "colo": 2, "cell": "Cell 2", "upm": "C2-2", "sw": "MCS2", "kind": "Isolation"}], ["H-152", 152, "hvring", "HV", "Colo 2 · Cell 2 UPM", "MCS2 vacuum ring switch · earth switch", 1162, 792, {"g": "UPM", "colo": 2, "cell": "Cell 2", "upm": "C2-2", "sw": "MCS2", "kind": "Earth switch"}], ["H-153", 153, "hvring", "HV", "Colo 2 · Cell 2 UPM", "VCB to own XFM01 · circuit breaker isolation", 1024, 815, {"g": "UPM", "colo": 2, "cell": "Cell 2", "upm": "C2-2", "sw": "VCB", "kind": "Isolation"}], ["H-154", 154, "hvring", "HV", "Colo 2 · Cell 2 UPM", "VCB to own XFM01 · earth switch", 1134, 836, {"g": "UPM", "colo": 2, "cell": "Cell 2", "upm": "C2-2", "sw": "VCB", "kind": "Earth switch"}], ["H-155", 155, "hvring", "HV", "Colo 2 · Cell 3 UPM", "MCS1 vacuum ring switch · isolation", 1263, 712, {"g": "UPM", "colo": 2, "cell": "Cell 3", "upm": "C2-3", "sw": "MCS1", "kind": "Isolation"}], ["H-156", 156, "hvring", "HV", "Colo 2 · Cell 3 UPM", "MCS1 vacuum ring switch · earth switch", 1288, 792, {"g": "UPM", "colo": 2, "cell": "Cell 3", "upm": "C2-3", "sw": "MCS1", "kind": "Earth switch"}], ["H-157", 157, "hvring", "HV", "Colo 2 · Cell 3 UPM", "MCS2 vacuum ring switch · isolation", 1429, 712, {"g": "UPM", "colo": 2, "cell": "Cell 3", "upm": "C2-3", "sw": "MCS2", "kind": "Isolation"}], ["H-158", 158, "hvring", "HV", "Colo 2 · Cell 3 UPM", "MCS2 vacuum ring switch · earth switch", 1454, 792, {"g": "UPM", "colo": 2, "cell": "Cell 3", "upm": "C2-3", "sw": "MCS2", "kind": "Earth switch"}], ["H-159", 159, "hvring", "HV", "Colo 2 · Cell 3 UPM", "VCB to own XFM01 · circuit breaker isolation", 1316, 815, {"g": "UPM", "colo": 2, "cell": "Cell 3", "upm": "C2-3", "sw": "VCB", "kind": "Isolation"}], ["H-160", 160, "hvring", "HV", "Colo 2 · Cell 3 UPM", "VCB to own XFM01 · earth switch", 1426, 836, {"g": "UPM", "colo": 2, "cell": "Cell 3", "upm": "C2-3", "sw": "VCB", "kind": "Earth switch"}], ["H-161", 161, "hvring", "HV", "Colo 2 · Cell 4 UPM", "MCS1 vacuum ring switch · isolation", 1555, 712, {"g": "UPM", "colo": 2, "cell": "Cell 4", "upm": "C2-4", "sw": "MCS1", "kind": "Isolation"}], ["H-162", 162, "hvring", "HV", "Colo 2 · Cell 4 UPM", "MCS1 vacuum ring switch · earth switch", 1580, 792, {"g": "UPM", "colo": 2, "cell": "Cell 4", "upm": "C2-4", "sw": "MCS1", "kind": "Earth switch"}], ["H-163", 163, "hvring", "HV", "Colo 2 · Cell 4 UPM", "MCS2 vacuum ring switch · isolation", 1721, 712, {"g": "UPM", "colo": 2, "cell": "Cell 4", "upm": "C2-4", "sw": "MCS2", "kind": "Isolation"}], ["H-164", 164, "hvring", "HV", "Colo 2 · Cell 4 UPM", "MCS2 vacuum ring switch · earth switch", 1746, 792, {"g": "UPM", "colo": 2, "cell": "Cell 4", "upm": "C2-4", "sw": "MCS2", "kind": "Earth switch"}], ["H-165", 165, "hvring", "HV", "Colo 2 · Cell 4 UPM", "VCB to own XFM01 · circuit breaker isolation", 1608, 815, {"g": "UPM", "colo": 2, "cell": "Cell 4", "upm": "C2-4", "sw": "VCB", "kind": "Isolation"}], ["H-166", 166, "hvring", "HV", "Colo 2 · Cell 4 UPM", "VCB to own XFM01 · earth switch", 1718, 836, {"g": "UPM", "colo": 2, "cell": "Cell 4", "upm": "C2-4", "sw": "VCB", "kind": "Earth switch"}], ["H-167", 167, "hvring", "HV", "Colo 3 · Cell 1 UPM", "MCS1 vacuum ring switch · isolation", 679, 982, {"g": "UPM", "colo": 3, "cell": "Cell 1", "upm": "C3-1", "sw": "MCS1", "kind": "Isolation"}], ["H-168", 168, "hvring", "HV", "Colo 3 · Cell 1 UPM", "MCS1 vacuum ring switch · earth switch", 704, 1062, {"g": "UPM", "colo": 3, "cell": "Cell 1", "upm": "C3-1", "sw": "MCS1", "kind": "Earth switch"}], ["H-169", 169, "hvring", "HV", "Colo 3 · Cell 1 UPM", "MCS2 vacuum ring switch · isolation", 845, 982, {"g": "UPM", "colo": 3, "cell": "Cell 1", "upm": "C3-1", "sw": "MCS2", "kind": "Isolation"}], ["H-170", 170, "hvring", "HV", "Colo 3 · Cell 1 UPM", "MCS2 vacuum ring switch · earth switch", 870, 1062, {"g": "UPM", "colo": 3, "cell": "Cell 1", "upm": "C3-1", "sw": "MCS2", "kind": "Earth switch"}], ["H-171", 171, "hvring", "HV", "Colo 3 · Cell 1 UPM", "VCB to own XFM01 · circuit breaker isolation", 732, 1085, {"g": "UPM", "colo": 3, "cell": "Cell 1", "upm": "C3-1", "sw": "VCB", "kind": "Isolation"}], ["H-172", 172, "hvring", "HV", "Colo 3 · Cell 1 UPM", "VCB to own XFM01 · earth switch", 842, 1106, {"g": "UPM", "colo": 3, "cell": "Cell 1", "upm": "C3-1", "sw": "VCB", "kind": "Earth switch"}], ["H-173", 173, "hvring", "HV", "Colo 3 · Cell 2 UPM", "MCS1 vacuum ring switch · isolation", 971, 982, {"g": "UPM", "colo": 3, "cell": "Cell 2", "upm": "C3-2", "sw": "MCS1", "kind": "Isolation"}], ["H-174", 174, "hvring", "HV", "Colo 3 · Cell 2 UPM", "MCS1 vacuum ring switch · earth switch", 996, 1062, {"g": "UPM", "colo": 3, "cell": "Cell 2", "upm": "C3-2", "sw": "MCS1", "kind": "Earth switch"}], ["H-175", 175, "hvring", "HV", "Colo 3 · Cell 2 UPM", "MCS2 vacuum ring switch · isolation", 1137, 982, {"g": "UPM", "colo": 3, "cell": "Cell 2", "upm": "C3-2", "sw": "MCS2", "kind": "Isolation"}], ["H-176", 176, "hvring", "HV", "Colo 3 · Cell 2 UPM", "MCS2 vacuum ring switch · earth switch", 1162, 1062, {"g": "UPM", "colo": 3, "cell": "Cell 2", "upm": "C3-2", "sw": "MCS2", "kind": "Earth switch"}], ["H-177", 177, "hvring", "HV", "Colo 3 · Cell 2 UPM", "VCB to own XFM01 · circuit breaker isolation", 1024, 1085, {"g": "UPM", "colo": 3, "cell": "Cell 2", "upm": "C3-2", "sw": "VCB", "kind": "Isolation"}], ["H-178", 178, "hvring", "HV", "Colo 3 · Cell 2 UPM", "VCB to own XFM01 · earth switch", 1134, 1106, {"g": "UPM", "colo": 3, "cell": "Cell 2", "upm": "C3-2", "sw": "VCB", "kind": "Earth switch"}], ["H-179", 179, "hvring", "HV", "Colo 3 · Cell 3 UPM", "MCS1 vacuum ring switch · isolation", 1263, 982, {"g": "UPM", "colo": 3, "cell": "Cell 3", "upm": "C3-3", "sw": "MCS1", "kind": "Isolation"}], ["H-180", 180, "hvring", "HV", "Colo 3 · Cell 3 UPM", "MCS1 vacuum ring switch · earth switch", 1288, 1062, {"g": "UPM", "colo": 3, "cell": "Cell 3", "upm": "C3-3", "sw": "MCS1", "kind": "Earth switch"}], ["H-181", 181, "hvring", "HV", "Colo 3 · Cell 3 UPM", "MCS2 vacuum ring switch · isolation", 1429, 982, {"g": "UPM", "colo": 3, "cell": "Cell 3", "upm": "C3-3", "sw": "MCS2", "kind": "Isolation"}], ["H-182", 182, "hvring", "HV", "Colo 3 · Cell 3 UPM", "MCS2 vacuum ring switch · earth switch", 1454, 1062, {"g": "UPM", "colo": 3, "cell": "Cell 3", "upm": "C3-3", "sw": "MCS2", "kind": "Earth switch"}], ["H-183", 183, "hvring", "HV", "Colo 3 · Cell 3 UPM", "VCB to own XFM01 · circuit breaker isolation", 1316, 1085, {"g": "UPM", "colo": 3, "cell": "Cell 3", "upm": "C3-3", "sw": "VCB", "kind": "Isolation"}], ["H-184", 184, "hvring", "HV", "Colo 3 · Cell 3 UPM", "VCB to own XFM01 · earth switch", 1426, 1106, {"g": "UPM", "colo": 3, "cell": "Cell 3", "upm": "C3-3", "sw": "VCB", "kind": "Earth switch"}], ["H-185", 185, "hvring", "HV", "Colo 3 · Cell 4 UPM", "MCS1 vacuum ring switch · isolation", 1555, 982, {"g": "UPM", "colo": 3, "cell": "Cell 4", "upm": "C3-4", "sw": "MCS1", "kind": "Isolation"}], ["H-186", 186, "hvring", "HV", "Colo 3 · Cell 4 UPM", "MCS1 vacuum ring switch · earth switch", 1580, 1062, {"g": "UPM", "colo": 3, "cell": "Cell 4", "upm": "C3-4", "sw": "MCS1", "kind": "Earth switch"}], ["H-187", 187, "hvring", "HV", "Colo 3 · Cell 4 UPM", "MCS2 vacuum ring switch · isolation", 1721, 982, {"g": "UPM", "colo": 3, "cell": "Cell 4", "upm": "C3-4", "sw": "MCS2", "kind": "Isolation"}], ["H-188", 188, "hvring", "HV", "Colo 3 · Cell 4 UPM", "MCS2 vacuum ring switch · earth switch", 1746, 1062, {"g": "UPM", "colo": 3, "cell": "Cell 4", "upm": "C3-4", "sw": "MCS2", "kind": "Earth switch"}], ["H-189", 189, "hvring", "HV", "Colo 3 · Cell 4 UPM", "VCB to own XFM01 · circuit breaker isolation", 1608, 1085, {"g": "UPM", "colo": 3, "cell": "Cell 4", "upm": "C3-4", "sw": "VCB", "kind": "Isolation"}], ["H-190", 190, "hvring", "HV", "Colo 3 · Cell 4 UPM", "VCB to own XFM01 · earth switch", 1718, 1106, {"g": "UPM", "colo": 3, "cell": "Cell 4", "upm": "C3-4", "sw": "VCB", "kind": "Earth switch"}], ["H-191", 191, "hvring", "HV", "Colo 4 · Cell 1 UPM", "MCS1 vacuum ring switch · isolation", 679, 1252, {"g": "UPM", "colo": 4, "cell": "Cell 1", "upm": "C4-1", "sw": "MCS1", "kind": "Isolation"}], ["H-192", 192, "hvring", "HV", "Colo 4 · Cell 1 UPM", "MCS1 vacuum ring switch · earth switch", 704, 1332, {"g": "UPM", "colo": 4, "cell": "Cell 1", "upm": "C4-1", "sw": "MCS1", "kind": "Earth switch"}], ["H-193", 193, "hvring", "HV", "Colo 4 · Cell 1 UPM", "MCS2 vacuum ring switch · isolation", 845, 1252, {"g": "UPM", "colo": 4, "cell": "Cell 1", "upm": "C4-1", "sw": "MCS2", "kind": "Isolation"}], ["H-194", 194, "hvring", "HV", "Colo 4 · Cell 1 UPM", "MCS2 vacuum ring switch · earth switch", 870, 1332, {"g": "UPM", "colo": 4, "cell": "Cell 1", "upm": "C4-1", "sw": "MCS2", "kind": "Earth switch"}], ["H-195", 195, "hvring", "HV", "Colo 4 · Cell 1 UPM", "VCB to own XFM01 · circuit breaker isolation", 732, 1355, {"g": "UPM", "colo": 4, "cell": "Cell 1", "upm": "C4-1", "sw": "VCB", "kind": "Isolation"}], ["H-196", 196, "hvring", "HV", "Colo 4 · Cell 1 UPM", "VCB to own XFM01 · earth switch", 842, 1376, {"g": "UPM", "colo": 4, "cell": "Cell 1", "upm": "C4-1", "sw": "VCB", "kind": "Earth switch"}], ["H-197", 197, "hvring", "HV", "Colo 4 · Cell 2 UPM", "MCS1 vacuum ring switch · isolation", 971, 1252, {"g": "UPM", "colo": 4, "cell": "Cell 2", "upm": "C4-2", "sw": "MCS1", "kind": "Isolation"}], ["H-198", 198, "hvring", "HV", "Colo 4 · Cell 2 UPM", "MCS1 vacuum ring switch · earth switch", 996, 1332, {"g": "UPM", "colo": 4, "cell": "Cell 2", "upm": "C4-2", "sw": "MCS1", "kind": "Earth switch"}], ["H-199", 199, "hvring", "HV", "Colo 4 · Cell 2 UPM", "MCS2 vacuum ring switch · isolation", 1137, 1252, {"g": "UPM", "colo": 4, "cell": "Cell 2", "upm": "C4-2", "sw": "MCS2", "kind": "Isolation"}], ["H-200", 200, "hvring", "HV", "Colo 4 · Cell 2 UPM", "MCS2 vacuum ring switch · earth switch", 1162, 1332, {"g": "UPM", "colo": 4, "cell": "Cell 2", "upm": "C4-2", "sw": "MCS2", "kind": "Earth switch"}], ["H-201", 201, "hvring", "HV", "Colo 4 · Cell 2 UPM", "VCB to own XFM01 · circuit breaker isolation", 1024, 1355, {"g": "UPM", "colo": 4, "cell": "Cell 2", "upm": "C4-2", "sw": "VCB", "kind": "Isolation"}], ["H-202", 202, "hvring", "HV", "Colo 4 · Cell 2 UPM", "VCB to own XFM01 · earth switch", 1134, 1376, {"g": "UPM", "colo": 4, "cell": "Cell 2", "upm": "C4-2", "sw": "VCB", "kind": "Earth switch"}], ["H-203", 203, "hvring", "HV", "Colo 4 · Cell 3 UPM", "MCS1 vacuum ring switch · isolation", 1263, 1252, {"g": "UPM", "colo": 4, "cell": "Cell 3", "upm": "C4-3", "sw": "MCS1", "kind": "Isolation"}], ["H-204", 204, "hvring", "HV", "Colo 4 · Cell 3 UPM", "MCS1 vacuum ring switch · earth switch", 1288, 1332, {"g": "UPM", "colo": 4, "cell": "Cell 3", "upm": "C4-3", "sw": "MCS1", "kind": "Earth switch"}], ["H-205", 205, "hvring", "HV", "Colo 4 · Cell 3 UPM", "MCS2 vacuum ring switch · isolation", 1429, 1252, {"g": "UPM", "colo": 4, "cell": "Cell 3", "upm": "C4-3", "sw": "MCS2", "kind": "Isolation"}], ["H-206", 206, "hvring", "HV", "Colo 4 · Cell 3 UPM", "MCS2 vacuum ring switch · earth switch", 1454, 1332, {"g": "UPM", "colo": 4, "cell": "Cell 3", "upm": "C4-3", "sw": "MCS2", "kind": "Earth switch"}], ["H-207", 207, "hvring", "HV", "Colo 4 · Cell 3 UPM", "VCB to own XFM01 · circuit breaker isolation", 1316, 1355, {"g": "UPM", "colo": 4, "cell": "Cell 3", "upm": "C4-3", "sw": "VCB", "kind": "Isolation"}], ["H-208", 208, "hvring", "HV", "Colo 4 · Cell 3 UPM", "VCB to own XFM01 · earth switch", 1426, 1376, {"g": "UPM", "colo": 4, "cell": "Cell 3", "upm": "C4-3", "sw": "VCB", "kind": "Earth switch"}], ["H-209", 209, "hvring", "HV", "Colo 4 · Cell 4 UPM", "MCS1 vacuum ring switch · isolation", 1555, 1252, {"g": "UPM", "colo": 4, "cell": "Cell 4", "upm": "C4-4", "sw": "MCS1", "kind": "Isolation"}], ["H-210", 210, "hvring", "HV", "Colo 4 · Cell 4 UPM", "MCS1 vacuum ring switch · earth switch", 1580, 1332, {"g": "UPM", "colo": 4, "cell": "Cell 4", "upm": "C4-4", "sw": "MCS1", "kind": "Earth switch"}], ["H-211", 211, "hvring", "HV", "Colo 4 · Cell 4 UPM", "MCS2 vacuum ring switch · isolation", 1721, 1252, {"g": "UPM", "colo": 4, "cell": "Cell 4", "upm": "C4-4", "sw": "MCS2", "kind": "Isolation"}], ["H-212", 212, "hvring", "HV", "Colo 4 · Cell 4 UPM", "MCS2 vacuum ring switch · earth switch", 1746, 1332, {"g": "UPM", "colo": 4, "cell": "Cell 4", "upm": "C4-4", "sw": "MCS2", "kind": "Earth switch"}], ["H-213", 213, "hvring", "HV", "Colo 4 · Cell 4 UPM", "VCB to own XFM01 · circuit breaker isolation", 1608, 1355, {"g": "UPM", "colo": 4, "cell": "Cell 4", "upm": "C4-4", "sw": "VCB", "kind": "Isolation"}], ["H-214", 214, "hvring", "HV", "Colo 4 · Cell 4 UPM", "VCB to own XFM01 · earth switch", 1718, 1376, {"g": "UPM", "colo": 4, "cell": "Cell 4", "upm": "C4-4", "sw": "VCB", "kind": "Earth switch"}], ["H-215", 215, "hvring", "HV", "Colo 5 · Cell 1 UPM", "MCS1 vacuum ring switch · isolation", 679, 1522, {"g": "UPM", "colo": 5, "cell": "Cell 1", "upm": "C5-1", "sw": "MCS1", "kind": "Isolation"}], ["H-216", 216, "hvring", "HV", "Colo 5 · Cell 1 UPM", "MCS1 vacuum ring switch · earth switch", 704, 1602, {"g": "UPM", "colo": 5, "cell": "Cell 1", "upm": "C5-1", "sw": "MCS1", "kind": "Earth switch"}], ["H-217", 217, "hvring", "HV", "Colo 5 · Cell 1 UPM", "MCS2 vacuum ring switch · isolation", 845, 1522, {"g": "UPM", "colo": 5, "cell": "Cell 1", "upm": "C5-1", "sw": "MCS2", "kind": "Isolation"}], ["H-218", 218, "hvring", "HV", "Colo 5 · Cell 1 UPM", "MCS2 vacuum ring switch · earth switch", 870, 1602, {"g": "UPM", "colo": 5, "cell": "Cell 1", "upm": "C5-1", "sw": "MCS2", "kind": "Earth switch"}], ["H-219", 219, "hvring", "HV", "Colo 5 · Cell 1 UPM", "VCB to own XFM01 · circuit breaker isolation", 732, 1625, {"g": "UPM", "colo": 5, "cell": "Cell 1", "upm": "C5-1", "sw": "VCB", "kind": "Isolation"}], ["H-220", 220, "hvring", "HV", "Colo 5 · Cell 1 UPM", "VCB to own XFM01 · earth switch", 842, 1646, {"g": "UPM", "colo": 5, "cell": "Cell 1", "upm": "C5-1", "sw": "VCB", "kind": "Earth switch"}], ["H-221", 221, "hvring", "HV", "Colo 5 · Cell 2 UPM", "MCS1 vacuum ring switch · isolation", 971, 1522, {"g": "UPM", "colo": 5, "cell": "Cell 2", "upm": "C5-2", "sw": "MCS1", "kind": "Isolation"}], ["H-222", 222, "hvring", "HV", "Colo 5 · Cell 2 UPM", "MCS1 vacuum ring switch · earth switch", 996, 1602, {"g": "UPM", "colo": 5, "cell": "Cell 2", "upm": "C5-2", "sw": "MCS1", "kind": "Earth switch"}], ["H-223", 223, "hvring", "HV", "Colo 5 · Cell 2 UPM", "MCS2 vacuum ring switch · isolation", 1137, 1522, {"g": "UPM", "colo": 5, "cell": "Cell 2", "upm": "C5-2", "sw": "MCS2", "kind": "Isolation"}], ["H-224", 224, "hvring", "HV", "Colo 5 · Cell 2 UPM", "MCS2 vacuum ring switch · earth switch", 1162, 1602, {"g": "UPM", "colo": 5, "cell": "Cell 2", "upm": "C5-2", "sw": "MCS2", "kind": "Earth switch"}], ["H-225", 225, "hvring", "HV", "Colo 5 · Cell 2 UPM", "VCB to own XFM01 · circuit breaker isolation", 1024, 1625, {"g": "UPM", "colo": 5, "cell": "Cell 2", "upm": "C5-2", "sw": "VCB", "kind": "Isolation"}], ["H-226", 226, "hvring", "HV", "Colo 5 · Cell 2 UPM", "VCB to own XFM01 · earth switch", 1134, 1646, {"g": "UPM", "colo": 5, "cell": "Cell 2", "upm": "C5-2", "sw": "VCB", "kind": "Earth switch"}], ["H-227", 227, "hvring", "HV", "Colo 5 · Cell 3 UPM", "MCS1 vacuum ring switch · isolation", 1263, 1522, {"g": "UPM", "colo": 5, "cell": "Cell 3", "upm": "C5-3", "sw": "MCS1", "kind": "Isolation"}], ["H-228", 228, "hvring", "HV", "Colo 5 · Cell 3 UPM", "MCS1 vacuum ring switch · earth switch", 1288, 1602, {"g": "UPM", "colo": 5, "cell": "Cell 3", "upm": "C5-3", "sw": "MCS1", "kind": "Earth switch"}], ["H-229", 229, "hvring", "HV", "Colo 5 · Cell 3 UPM", "MCS2 vacuum ring switch · isolation", 1429, 1522, {"g": "UPM", "colo": 5, "cell": "Cell 3", "upm": "C5-3", "sw": "MCS2", "kind": "Isolation"}], ["H-230", 230, "hvring", "HV", "Colo 5 · Cell 3 UPM", "MCS2 vacuum ring switch · earth switch", 1454, 1602, {"g": "UPM", "colo": 5, "cell": "Cell 3", "upm": "C5-3", "sw": "MCS2", "kind": "Earth switch"}], ["H-231", 231, "hvring", "HV", "Colo 5 · Cell 3 UPM", "VCB to own XFM01 · circuit breaker isolation", 1316, 1625, {"g": "UPM", "colo": 5, "cell": "Cell 3", "upm": "C5-3", "sw": "VCB", "kind": "Isolation"}], ["H-232", 232, "hvring", "HV", "Colo 5 · Cell 3 UPM", "VCB to own XFM01 · earth switch", 1426, 1646, {"g": "UPM", "colo": 5, "cell": "Cell 3", "upm": "C5-3", "sw": "VCB", "kind": "Earth switch"}], ["H-233", 233, "hvring", "HV", "Colo 5 · Cell 4 UPM", "MCS1 vacuum ring switch · isolation", 1555, 1522, {"g": "UPM", "colo": 5, "cell": "Cell 4", "upm": "C5-4", "sw": "MCS1", "kind": "Isolation"}], ["H-234", 234, "hvring", "HV", "Colo 5 · Cell 4 UPM", "MCS1 vacuum ring switch · earth switch", 1580, 1602, {"g": "UPM", "colo": 5, "cell": "Cell 4", "upm": "C5-4", "sw": "MCS1", "kind": "Earth switch"}], ["H-235", 235, "hvring", "HV", "Colo 5 · Cell 4 UPM", "MCS2 vacuum ring switch · isolation", 1721, 1522, {"g": "UPM", "colo": 5, "cell": "Cell 4", "upm": "C5-4", "sw": "MCS2", "kind": "Isolation"}], ["H-236", 236, "hvring", "HV", "Colo 5 · Cell 4 UPM", "MCS2 vacuum ring switch · earth switch", 1746, 1602, {"g": "UPM", "colo": 5, "cell": "Cell 4", "upm": "C5-4", "sw": "MCS2", "kind": "Earth switch"}], ["H-237", 237, "hvring", "HV", "Colo 5 · Cell 4 UPM", "VCB to own XFM01 · circuit breaker isolation", 1608, 1625, {"g": "UPM", "colo": 5, "cell": "Cell 4", "upm": "C5-4", "sw": "VCB", "kind": "Isolation"}], ["H-238", 238, "hvring", "HV", "Colo 5 · Cell 4 UPM", "VCB to own XFM01 · earth switch", 1718, 1646, {"g": "UPM", "colo": 5, "cell": "Cell 4", "upm": "C5-4", "sw": "VCB", "kind": "Earth switch"}], ["L-001", 1, "lvt4", "LV", "ATS bank A", "ATS-A1", 368, 24, {"g": "LV", "dw": "lvt4"}], ["L-002", 2, "lvt4", "LV", "ATS bank A", "ATS-A2", 430, 24, {"g": "LV", "dw": "lvt4"}], ["L-003", 3, "lvt4", "LV", "ATS bank A", "ATS-A3", 494, 24, {"g": "LV", "dw": "lvt4"}], ["L-004", 4, "lvt4", "LV", "ATS bank A", "ATS-A4", 558, 24, {"g": "LV", "dw": "lvt4"}], ["L-005", 5, "lvt4", "LV", "ATS bank A", "ATS-A5", 620, 24, {"g": "LV", "dw": "lvt4"}], ["L-006", 6, "lvt4", "LV", "ATS bank B", "ATS-B1", 838, 24, {"g": "LV", "dw": "lvt4"}], ["L-007", 7, "lvt4", "LV", "ATS bank B", "ATS-B2", 901, 24, {"g": "LV", "dw": "lvt4"}], ["L-008", 8, "lvt4", "LV", "ATS bank B", "ATS-B3", 965, 24, {"g": "LV", "dw": "lvt4"}], ["L-009", 9, "lvt4", "LV", "ATS bank B", "ATS-B4", 1029, 24, {"g": "LV", "dw": "lvt4"}], ["L-010", 10, "lvt4", "LV", "ATS bank B", "ATS-B5", 1087, 24, {"g": "LV", "dw": "lvt4"}], ["L-011", 11, "lvt4", "LV", "LV Main Distribution A", "Incomer 1", 456, 98, {"g": "LV", "dw": "lvt4"}], ["L-012", 12, "lvt4", "LV", "LV Main Distribution A", "Incomer 2", 510, 98, {"g": "LV", "dw": "lvt4"}], ["L-013", 13, "lvt4", "LV", "LV Main Distribution B", "Incomer 1", 918, 98, {"g": "LV", "dw": "lvt4"}], ["L-014", 14, "lvt4", "LV", "LV Main Distribution B", "Incomer 2", 971, 98, {"g": "LV", "dw": "lvt4"}], ["L-015", 15, "lvt4", "LV", "LV tie breaker", "Tie isolator, A side", 667, 178, {"g": "LV", "dw": "lvt4"}], ["L-016", 16, "lvt4", "LV", "LV tie breaker", "Tie breaker", 704, 182, {"g": "LV", "dw": "lvt4"}], ["L-017", 17, "lvt4", "LV", "LV tie breaker", "Tie isolator, B side", 758, 178, {"g": "LV", "dw": "lvt4"}], ["L-018", 18, "lvt4", "LV", "LV Main Distribution A", "Outgoing to RPP A1", 362, 204, {"g": "LV", "dw": "lvt4"}], ["L-019", 19, "lvt4", "LV", "LV Main Distribution A", "Outgoing to RPP A2", 457, 204, {"g": "LV", "dw": "lvt4"}], ["L-020", 20, "lvt4", "LV", "LV Main Distribution A", "Outgoing to RPP A3", 547, 204, {"g": "LV", "dw": "lvt4"}], ["L-021", 21, "lvt4", "LV", "LV Main Distribution A", "Outgoing to RPP A4", 631, 204, {"g": "LV", "dw": "lvt4"}], ["L-022", 22, "lvt4", "LV", "LV Main Distribution B", "Outgoing to RPP B1", 828, 204, {"g": "LV", "dw": "lvt4"}], ["L-023", 23, "lvt4", "LV", "LV Main Distribution B", "Outgoing to RPP B2", 931, 204, {"g": "LV", "dw": "lvt4"}], ["L-024", 24, "lvt4", "LV", "LV Main Distribution B", "Outgoing to RPP B3", 1006, 204, {"g": "LV", "dw": "lvt4"}], ["L-025", 25, "lvt4", "LV", "LV Main Distribution B", "Outgoing to RPP B4", 1069, 204, {"g": "LV", "dw": "lvt4"}], ["L-026", 26, "lvt4", "LV", "RPPs, A side", "RPP A1 way 1", 325, 288, {"g": "LV", "dw": "lvt4"}], ["L-027", 27, "lvt4", "LV", "RPPs, A side", "RPP A1 way 2", 352, 288, {"g": "LV", "dw": "lvt4"}], ["L-028", 28, "lvt4", "LV", "RPPs, A side", "RPP A1 way 3", 382, 288, {"g": "LV", "dw": "lvt4"}], ["L-029", 29, "lvt4", "LV", "RPPs, A side", "RPP A2 way 1", 429, 288, {"g": "LV", "dw": "lvt4"}], ["L-030", 30, "lvt4", "LV", "RPPs, A side", "RPP A2 way 2", 457, 288, {"g": "LV", "dw": "lvt4"}], ["L-031", 31, "lvt4", "LV", "RPPs, A side", "RPP A2 way 3", 486, 288, {"g": "LV", "dw": "lvt4"}], ["L-032", 32, "lvt4", "LV", "RPPs, A side", "RPP A3 way 1", 527, 288, {"g": "LV", "dw": "lvt4"}], ["L-033", 33, "lvt4", "LV", "RPPs, A side", "RPP A3 way 2", 556, 288, {"g": "LV", "dw": "lvt4"}], ["L-034", 34, "lvt4", "LV", "RPPs, A side", "RPP A4 way 1", 613, 288, {"g": "LV", "dw": "lvt4"}], ["L-035", 35, "lvt4", "LV", "RPPs, A side", "RPP A4 way 2", 639, 288, {"g": "LV", "dw": "lvt4"}], ["L-036", 36, "lvt4", "LV", "RPPs, A side", "RPP A4 way 3", 669, 288, {"g": "LV", "dw": "lvt4"}], ["L-037", 37, "lvt4", "LV", "RPPs, B side", "RPP B1 way 1", 795, 288, {"g": "LV", "dw": "lvt4"}], ["L-038", 38, "lvt4", "LV", "RPPs, B side", "RPP B1 way 2", 824, 288, {"g": "LV", "dw": "lvt4"}], ["L-039", 39, "lvt4", "LV", "RPPs, B side", "RPP B1 way 3", 853, 288, {"g": "LV", "dw": "lvt4"}], ["L-040", 40, "lvt4", "LV", "RPPs, B side", "RPP B2 way 1", 906, 288, {"g": "LV", "dw": "lvt4"}], ["L-041", 41, "lvt4", "LV", "RPPs, B side", "RPP B2 way 2", 933, 288, {"g": "LV", "dw": "lvt4"}], ["L-042", 42, "lvt4", "LV", "RPPs, B side", "RPP B2 way 3", 962, 288, {"g": "LV", "dw": "lvt4"}], ["L-043", 43, "lvt4", "LV", "RPPs, B side", "RPP B3 way 1", 993, 288, {"g": "LV", "dw": "lvt4"}], ["L-044", 44, "lvt4", "LV", "RPPs, B side", "RPP B3 way 2", 1019, 288, {"g": "LV", "dw": "lvt4"}], ["L-045", 45, "lvt4", "LV", "RPPs, B side", "RPP B4 way 1", 1063, 288, {"g": "LV", "dw": "lvt4"}], ["L-046", 46, "lvt4", "LV", "RPPs, B side", "RPP B4 way 2", 1092, 288, {"g": "LV", "dw": "lvt4"}], ["L-047", 47, "lvt4", "LV", "RPPs, B side", "RPP B4 way 3", 1121, 288, {"g": "LV", "dw": "lvt4"}], ["L-048", 48, "lvt4", "LV", "Row PDUs, A side", "Row PDU A1 feed to IT load", 346, 371, {"g": "LV", "dw": "lvt4"}], ["L-049", 49, "lvt4", "LV", "Row PDUs, A side", "Row PDU A2 feed to IT load", 440, 371, {"g": "LV", "dw": "lvt4"}], ["L-050", 50, "lvt4", "LV", "Row PDUs, A side", "Row PDU A3 feed to IT load", 528, 371, {"g": "LV", "dw": "lvt4"}], ["L-051", 51, "lvt4", "LV", "Row PDUs, A side", "Row PDU A4 feed to IT load", 639, 371, {"g": "LV", "dw": "lvt4"}], ["L-052", 52, "lvt4", "LV", "Row PDUs, B side", "Row PDU B1 feed to IT load", 822, 371, {"g": "LV", "dw": "lvt4"}], ["L-053", 53, "lvt4", "LV", "Row PDUs, B side", "Row PDU B2 feed to IT load", 906, 371, {"g": "LV", "dw": "lvt4"}], ["L-054", 54, "lvt4", "LV", "Row PDUs, B side", "Row PDU B3 feed to IT load", 979, 371, {"g": "LV", "dw": "lvt4"}], ["L-055", 55, "lvt4", "LV", "Row PDUs, B side", "Row PDU B4 feed to IT load", 1084, 371, {"g": "LV", "dw": "lvt4"}], ["L-056", 56, "lvhyper", "LV", "400 V LV SWBD A", "Incomer 1", 287, 45, {"g": "LV", "dw": "lvhyper"}], ["L-057", 57, "lvhyper", "LV", "400 V LV SWBD A", "Incomer 2", 345, 45, {"g": "LV", "dw": "lvhyper"}], ["L-058", 58, "lvhyper", "LV", "400 V LV SWBD B", "Incomer 1", 652, 45, {"g": "LV", "dw": "lvhyper"}], ["L-059", 59, "lvhyper", "LV", "400 V LV SWBD B", "Incomer 2", 710, 45, {"g": "LV", "dw": "lvhyper"}], ["L-060", 60, "lvhyper", "LV", "400 V LV SWBD B", "Incomer 3", 917, 45, {"g": "LV", "dw": "lvhyper"}], ["L-061", 61, "lvhyper", "LV", "400 V bus tie", "Bus tie isolator, A side", 419, 62, {"g": "LV", "dw": "lvhyper"}], ["L-062", 62, "lvhyper", "LV", "400 V bus tie", "Bus tie circuit breaker", 541, 104, {"g": "LV", "dw": "lvhyper"}], ["L-063", 63, "lvhyper", "LV", "400 V bus tie", "Bus tie isolator, B side", 596, 62, {"g": "LV", "dw": "lvhyper"}], ["L-064", 64, "lvhyper", "LV", "400 V LV SWBD A", "Outgoing CB 1, UPS A feed", 95, 110, {"g": "LV", "dw": "lvhyper"}], ["L-065", 65, "lvhyper", "LV", "400 V LV SWBD A", "Outgoing CB 2, UPS A feed", 147, 110, {"g": "LV", "dw": "lvhyper"}], ["L-066", 66, "lvhyper", "LV", "400 V LV SWBD A", "Outgoing CB 3, UPS A feed", 205, 110, {"g": "LV", "dw": "lvhyper"}], ["L-067", 67, "lvhyper", "LV", "400 V LV SWBD A", "Outgoing CB 4, UPS A feed", 262, 110, {"g": "LV", "dw": "lvhyper"}], ["L-068", 68, "lvhyper", "LV", "400 V LV SWBD A", "Outgoing CB 5, UPS A feed", 319, 110, {"g": "LV", "dw": "lvhyper"}], ["L-069", 69, "lvhyper", "LV", "400 V LV SWBD A", "Outgoing CB 6, UPS A feed", 378, 110, {"g": "LV", "dw": "lvhyper"}], ["L-070", 70, "lvhyper", "LV", "400 V LV SWBD B", "Outgoing CB 1, UPS B feed", 617, 110, {"g": "LV", "dw": "lvhyper"}], ["L-071", 71, "lvhyper", "LV", "400 V LV SWBD B", "Outgoing CB 2, UPS B feed", 681, 110, {"g": "LV", "dw": "lvhyper"}], ["L-072", 72, "lvhyper", "LV", "400 V LV SWBD B", "Outgoing CB 3, UPS B feed", 742, 110, {"g": "LV", "dw": "lvhyper"}], ["L-073", 73, "lvhyper", "LV", "400 V LV SWBD B", "Outgoing CB 4, UPS B feed", 802, 110, {"g": "LV", "dw": "lvhyper"}], ["L-074", 74, "lvhyper", "LV", "400 V LV SWBD B", "Outgoing CB 5, UPS B feed", 860, 110, {"g": "LV", "dw": "lvhyper"}], ["L-075", 75, "lvhyper", "LV", "400 V LV SWBD B", "Outgoing CB 6, UPS B feed", 919, 110, {"g": "LV", "dw": "lvhyper"}], ["L-076", 76, "lvhyper", "LV", "UPS maintenance bypass", "Maintenance bypass isolator, A side", 481, 220, {"g": "LV", "dw": "lvhyper"}], ["L-077", 77, "lvhyper", "LV", "UPS maintenance bypass", "Maintenance bypass isolator, B side", 558, 220, {"g": "LV", "dw": "lvhyper"}], ["L-078", 78, "lvhyper", "LV", "Static transfer switches", "STS A", 131, 393, {"g": "LV", "dw": "lvhyper"}], ["L-079", 79, "lvhyper", "LV", "Static transfer switches", "STS A to B automatic bypass, A side", 418, 412, {"g": "LV", "dw": "lvhyper"}], ["L-080", 80, "lvhyper", "LV", "Static transfer switches", "STS A to B automatic bypass, B side", 614, 412, {"g": "LV", "dw": "lvhyper"}], ["L-081", 81, "lvhyper", "LV", "Static transfer switches", "STS B", 850, 393, {"g": "LV", "dw": "lvhyper"}], ["L-082", 82, "layout", "LV", "Main power distribution A (ATS)", "Utility incomer", 458, 240, {"g": "LV", "dw": "layout"}], ["L-083", 83, "layout", "LV", "Main power distribution A (ATS)", "Generator incomer / ATS", 490, 240, {"g": "LV", "dw": "layout"}], ["L-084", 84, "layout", "LV", "Main power distribution B (ATS)", "Utility incomer", 600, 240, {"g": "LV", "dw": "layout"}], ["L-085", 85, "layout", "LV", "Main power distribution B (ATS)", "Generator incomer / ATS", 632, 240, {"g": "LV", "dw": "layout"}], ["L-086", 86, "layout", "LV", "Diesel generators", "Generator A output breaker", 322, 238, {"g": "LV", "dw": "layout"}], ["L-087", 87, "layout", "LV", "Diesel generators", "Central generator output breaker", 565, 182, {"g": "LV", "dw": "layout"}], ["L-088", 88, "layout", "LV", "Diesel generators", "Generator B output breaker", 762, 238, {"g": "LV", "dw": "layout"}], ["L-089", 89, "layout", "LV", "UPS, A and B", "UPS A input isolator", 505, 300, {"g": "LV", "dw": "layout"}], ["L-090", 90, "layout", "LV", "UPS, A and B", "UPS B input isolator", 583, 300, {"g": "LV", "dw": "layout"}], ["L-091", 91, "layout", "LV", "UPS batteries, A and B", "Battery A DC isolator", 492, 352, {"g": "LV", "dw": "layout"}], ["L-092", 92, "layout", "LV", "UPS batteries, A and B", "Battery B DC isolator", 592, 352, {"g": "LV", "dw": "layout"}], ["L-093", 93, "layout", "LV", "Chillers and drycoolers", "Chiller A isolator", 304, 300, {"g": "LV", "dw": "layout"}], ["L-094", 94, "layout", "LV", "Chillers and drycoolers", "Chiller B isolator", 782, 300, {"g": "LV", "dw": "layout"}], ["L-095", 95, "layout", "LV", "Chillers and drycoolers", "Drycooler A isolator", 283, 362, {"g": "LV", "dw": "layout"}], ["L-096", 96, "layout", "LV", "Chillers and drycoolers", "Drycooler B isolator", 804, 362, {"g": "LV", "dw": "layout"}], ["L-097", 97, "layout", "LV", "Climate control units", "CCU A1 isolator", 405, 490, {"g": "LV", "dw": "layout"}], ["L-098", 98, "layout", "LV", "Climate control units", "CCU A2 isolator", 393, 565, {"g": "LV", "dw": "layout"}], ["L-099", 99, "layout", "LV", "Climate control units", "CCU A3 isolator", 378, 650, {"g": "LV", "dw": "layout"}], ["L-100", 100, "layout", "LV", "Climate control units", "CCU B1 isolator", 683, 490, {"g": "LV", "dw": "layout"}], ["L-101", 101, "layout", "LV", "Climate control units", "CCU B2 isolator", 692, 565, {"g": "LV", "dw": "layout"}], ["L-102", 102, "layout", "LV", "Climate control units", "CCU B3 isolator", 708, 650, {"g": "LV", "dw": "layout"}], ["L-103", 103, "layout", "LV", "Server hall feeds", "Server hall feed A", 518, 440, {"g": "LV", "dw": "layout"}], ["L-104", 104, "layout", "LV", "Server hall feeds", "Server hall feed B", 566, 440, {"g": "LV", "dw": "layout"}], ["L-105", 105, "campus", "LV", "Utility connection", "Utility connection panel 1", 345, 318, {"g": "LV", "dw": "campus"}], ["L-106", 106, "campus", "LV", "Utility connection", "Utility connection panel 2", 383, 333, {"g": "LV", "dw": "campus"}], ["L-107", 107, "campus", "LV", "Backup diesel generators (N+1)", "Generator 1 output breaker", 160, 402, {"g": "LV", "dw": "campus"}], ["L-108", 108, "campus", "LV", "Backup diesel generators (N+1)", "Generator 2 output breaker", 212, 428, {"g": "LV", "dw": "campus"}], ["L-109", 109, "campus", "LV", "Backup diesel generators (N+1)", "Generator 3 output breaker", 282, 458, {"g": "LV", "dw": "campus"}], ["L-110", 110, "campus", "LV", "Backup diesel generators (N+1)", "Generator 4 output breaker", 350, 490, {"g": "LV", "dw": "campus"}], ["L-111", 111, "campus", "LV", "Backup diesel generators (N+1)", "Generator 5 output breaker", 470, 520, {"g": "LV", "dw": "campus"}], ["L-112", 112, "campus", "LV", "Generator ATS", "ATS", 430, 442, {"g": "LV", "dw": "campus"}], ["L-113", 113, "campus", "LV", "Electrical room switchgear", "LV switchboard 1", 455, 318, {"g": "LV", "dw": "campus"}], ["L-114", 114, "campus", "LV", "Electrical room switchgear", "LV switchboard 2", 535, 268, {"g": "LV", "dw": "campus"}], ["L-115", 115, "campus", "LV", "Electrical room switchgear", "LV switchboard 3", 600, 232, {"g": "LV", "dw": "campus"}], ["L-116", 116, "campus", "LV", "Electrical room switchgear", "LV switchboard 4", 660, 210, {"g": "LV", "dw": "campus"}], ["L-117", 117, "campus", "LV", "Megawatt UPS systems", "UPS 1 input isolator", 590, 330, {"g": "LV", "dw": "campus"}], ["L-118", 118, "campus", "LV", "Megawatt UPS systems", "UPS 2 input isolator", 712, 262, {"g": "LV", "dw": "campus"}], ["L-119", 119, "campus", "LV", "Megawatt UPS systems", "UPS battery DC isolator", 520, 360, {"g": "LV", "dw": "campus"}], ["L-120", 120, "campus", "LV", "Server hall PDUs", "PDU 1", 690, 400, {"g": "LV", "dw": "campus"}], ["L-121", 121, "campus", "LV", "Server hall PDUs", "PDU 2", 760, 340, {"g": "LV", "dw": "campus"}], ["L-122", 122, "campus", "LV", "Cooling plant", "Chiller isolator", 800, 150, {"g": "LV", "dw": "campus"}], ["L-123", 123, "campus", "LV", "Cooling plant", "Cooling tower isolator", 1050, 150, {"g": "LV", "dw": "campus"}], ["L-124", 124, "campus", "LV", "Cooling plant", "Chilled water pump panel", 790, 212, {"g": "LV", "dw": "campus"}], ["L-125", 125, "room", "LV", "Incoming utility power and main switchgear", "Main switchgear outgoing CB", 700, 625, {"g": "LV", "dw": "room"}], ["L-126", 126, "room", "LV", "ATS and generator connection", "ATS", 438, 605, {"g": "LV", "dw": "room"}], ["L-127", 127, "room", "LV", "ATS and generator connection", "Generator connection panel", 560, 650, {"g": "LV", "dw": "room"}], ["L-128", 128, "room", "LV", "UPS system cabinets", "Wall isolator", 732, 450, {"g": "LV", "dw": "room"}], ["L-129", 129, "room", "LV", "UPS system cabinets", "UPS input isolator", 820, 455, {"g": "LV", "dw": "room"}], ["L-130", 130, "room", "LV", "UPS system cabinets", "UPS output isolator", 1010, 435, {"g": "LV", "dw": "room"}], ["L-131", 131, "room", "LV", "Static transfer switch", "STS", 1100, 400, {"g": "LV", "dw": "room"}], ["L-132", 132, "room", "LV", "Battery bank", "Battery DC isolator", 840, 840, {"g": "LV", "dw": "room"}], ["L-133", 133, "room", "LV", "Remote power panels", "RPP 1", 1325, 420, {"g": "LV", "dw": "room"}], ["L-134", 134, "room", "LV", "Remote power panels", "RPP 2", 1422, 445, {"g": "LV", "dw": "room"}], ["L-135", 135, "room", "LV", "Power distribution units", "PDU 1", 1582, 520, {"g": "LV", "dw": "room"}], ["L-136", 136, "room", "LV", "Power distribution units", "PDU 2", 1692, 570, {"g": "LV", "dw": "room"}], ["L-137", 137, "room", "LV", "Dedicated cooling", "Cooling unit 1 isolator", 1265, 960, {"g": "LV", "dw": "room"}], ["L-138", 138, "room", "LV", "Dedicated cooling", "Cooling unit 2 isolator", 1480, 850, {"g": "LV", "dw": "room"}]];


/* ---------- People ----------
   AP register: the real site AP list replaces these placeholder rows. Every field shown on the
   AP pages and in the issuing AP menu comes from here. */
const AP_LIST = [
  {id:'AP01',name:'AP01 (placeholder)',role:'SAP',lead:true,auth:'HV and LV',voltage:'HV to 22 kV · LV',company:'To be confirmed',phone:'',email:'',id06:'',authBy:'Site Authorising Engineer',authDate:'',expiry:'',status:'Active',notes:'Replace with the site AP list'},
  {id:'AP02',name:'AP02 (placeholder)',role:'AP',loa:true,auth:'HV and LV',voltage:'HV to 22 kV · LV',company:'To be confirmed',phone:'',email:'',id06:'',authBy:'AP01',authDate:'',expiry:'',status:'Active',notes:'Replace with the site AP list'},
  {id:'AP03',name:'AP03 (placeholder)',role:'AP',auth:'LV',voltage:'LV',company:'To be confirmed',phone:'',email:'',id06:'',authBy:'AP01',authDate:'',expiry:'',status:'Active',notes:'Replace with the site AP list'},
  {id:'AP04',name:'AP04 (placeholder)',role:'AP',auth:'LV',voltage:'LV',company:'To be confirmed',phone:'',email:'',id06:'',authBy:'AP01',authDate:'',expiry:'',status:'Active',notes:'Replace with the site AP list'}
];
/* CP register: CP1 to CP50, each issued a GREEN personal lock CP01 to CP50 */
const CP_LIST = Array.from({length:50}, (_, i) => {
  const n = i + 1, id = `CP${String(n).padStart(2,'0')}`;
  return {id, name:`CP${n}`, company:'To be confirmed', phone:'', email:'', id06:'', scope:'To be confirmed', trained:'', authBy:'', expiry:'', status:'Active'};
});

function stamp(d = new Date()){ const p = n => String(n).padStart(2,'0'); return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`; }
/* ---------- Safety documents (initial example records) ----------
   Lockout box status, key status and personal lock positions are all worked out from these
   documents, so issuing and cancelling always keep every register in step. */
const DOCS = {
  hvptw: [
    {id:'HVPTW-2026-0002',status:'Pending issue',sys:'HV',work:'XFM02 maintenance, Colo 3 Cell 1',loc:'Colo 3 · Cell 1',ap:'AP02',cp:'',plocks:[],keys:['H-061','H-062'],box:'',loa:'',issued:'',expiry:''},
    {id:'HVPTW-2026-0001',status:'Live',sys:'HV',work:'XFM01 maintenance, Colo 2 Cell 3',loc:'Colo 2 · Cell 3',ap:'AP01',cp:'CP07',plocks:['CP07','CP08'],keys:['H-159','H-160'],box:'LB01',loa:'',issued:'2026-10-27 07:30',expiry:'2026-10-28 18:00'},
    {id:'HVPTW-2026-0000',status:'Cancelled',sys:'HV',work:'Cable termination inspection, Colo 3 ring side A',loc:'UMS01',ap:'AP02',cp:'CP04',plocks:['CP04'],keys:['H-009','H-010'],box:'LB04',loa:'',issued:'2026-10-24 07:30',expiry:'2026-10-24 17:00',cancelledBy:'AP02',cancelledAt:'2026-10-24 16:45'}
  ],
  lvptw: [
    {id:'LVPTW-2026-0002',status:'Live',sys:'LV',work:'UPS module replacement',loc:'Data centre electrical room',ap:'AP04',cp:'CP20',plocks:['CP20'],keys:['L-129','L-130','L-132'],box:'LB05',loa:'',issued:'2026-10-27 13:05',expiry:'2026-10-28 18:00'},
    {id:'LVPTW-2026-0001',status:'Live',sys:'LV',work:'Replace protection relay, LV Main Distribution B incomers',loc:'LV switchroom B',ap:'AP03',cp:'CP12',plocks:['CP12','CP13'],keys:['L-013','L-014','L-017'],box:'LB02',loa:'LOA-2026-0045',issued:'2026-10-27 07:10',expiry:'2026-10-28 18:00'}
  ],
  sft: [
    {id:'SFT-2026-0001',status:'Live',sys:'LV',work:'Insulation resistance test, cable RPP B2 to Row PDU B2',test:'Insulation resistance, 1000 V DC',loc:'Data hall 2',ap:'AP03',cp:'CP21',plocks:['CP21'],keys:['L-041','L-053'],box:'LB03',issued:'2026-10-27 09:20',expiry:'2026-10-28 16:00'}
  ],
  loa: [
    {id:'LOA-2026-0047',status:'Live',area:'Colo 2 · Cell 3',reason:'Live equipment next to the work area',ap:'AP02',holder:'CP32',bounds:'Barrier and signage at the boundary; no entry beyond',issued:stamp(new Date(Date.now()-864e5)),expiry:stamp(new Date(Date.now()+864e5)),ptw:''},
    {id:'LOA-2026-0046',status:'Live',area:'Battery room B',reason:'Visual inspection, no contact',ap:'AP04',holder:'CP31',bounds:'Inspection walkway only; panel and rack doors stay shut',issued:'2026-10-27 10:00',expiry:'2026-10-27 14:00',ptw:''},
    {id:'LOA-2026-0045',status:'Live',area:'LV switchroom B, bays 1 to 4',reason:'Live equipment next to the work area',ap:'AP03',holder:'CP30',bounds:'Barrier and signage at the boundary; no entry beyond',issued:'2026-10-27 07:15',expiry:'2026-10-28 18:00',ptw:'LVPTW-2026-0001'}
  ]
};
const LOGS = {
  'LOA-2026-0047':[['07:15','LOA issued to CP32 by AP02']],
  'HVPTW-2026-0001':[['07:05','Switching programme checked against the HV ring main drawing by AP01'],['07:12','Keys H-159, H-160 drawn; tags hung on hooks C1-159, C1-160'],['07:24','UPM C2-3 VCB opened and racked out, earth switch closed, locks applied'],['07:30','Keys placed in LB01, box locked with red box lock LB01. HV PTW issued to CP7 as green personal locks CP07, CP08 were fitted'],['07:32','LB01 returned to Cabinet 3, red box lock key stored in Cabinet 4 by AP01']],
  'HVPTW-2026-0002':[['10:30','Keys H-061, H-062 drawn by AP02; status With AP'],['10:32','HV switching in progress']],
  'HVPTW-2026-0000':[['24 Oct 07:30','HV PTW issued, keys in LB04'],['24 Oct 16:45','Cancelled by AP02. Personal locks removed, keys returned to hooks, LB04 returned to bay']],
  'LVPTW-2026-0001':[['07:02','Switching programme checked against the LV drawing by AP03'],['07:05','Keys L-013, L-014, L-017 drawn; tags hung on hooks'],['07:10','Keys placed in LB02, box locked with red box lock LB02. LV PTW issued to CP12 as green personal locks CP12, CP13 were fitted'],['07:14','LB02 returned to Cabinet 3, red box lock key stored in Cabinet 4 by AP03']],
  'LVPTW-2026-0002':[['12:55','Keys L-129, L-130, L-132 drawn by AP04'],['13:05','Keys placed in LB05, box locked with red box lock LB05. LV PTW issued to CP20 as green personal lock CP20 was fitted'],['13:07','LB05 returned to Cabinet 3, red box lock key stored in Cabinet 4 by AP04']],
  'SFT-2026-0001':[['09:10','Keys L-041, L-053 drawn by AP03'],['09:20','Keys in LB03, box locked with red box lock LB03. SFT issued to CP21 as green personal lock CP21 was fitted'],['09:22','LB03 returned to Cabinet 3, red box lock key stored in Cabinet 4 by AP03']],
  'LOA-2026-0045':[['07:15','Barrier placed at the boundary; LOA issued to CP30 by AP03']],
  'LOA-2026-0046':[['10:00','LOA issued to CP31 by AP04']]
};
const OUT_OF_SERVICE = {'L-047':'Hasp damaged, replacement ordered'};
const LB_OUT_OF_SERVICE = {'LB50':'Hinge damaged, withdrawn'};

/* ---------- Registers built from the records ---------- */
/* ---------- Imported drawings (saved on this device) ----------
   Drawings imported on the Import a drawing page, with their lock numbers, are added to the
   drawings and the key tracker here, before the registers are built. */
const IMPORT_KEY = 'ctl-drawings-v16';
function loadImported(){ try { return JSON.parse(localStorage.getItem(IMPORT_KEY) || '[]'); } catch(_) { return []; } }
const IMPORTED = loadImported();
IMPORTED.forEach(d => {
  DRAWINGS[d.key] = {title:d.title, kind:'Imported drawing', sys:d.sys, img:d.img, w:d.w, h:d.h, r:d.r || 0.011, view:d.view || Math.max(1600, d.w), imported:true};
  d.locks.forEach(l => LOCKS.push([l.id, l.n, d.key, l.sys, l.board, l.point, l.x, l.y, {g:'IMP', kind:l.kind}]));
});
const DATA = {keys:[], info:[], hvptw:DOCS.hvptw, lvptw:DOCS.lvptw, sft:DOCS.sft, loa:DOCS.loa, cp:CP_LIST, ap:AP_LIST};
DATA.keys = LOCKS.map(([id,n,dw,sys,plant,label,x,y,meta]) => ({id,n,dw,sys,board:plant,point:label,x,y,meta:meta||{},
  hook:`${sys==='HV'?'C1':'C2'}-${String(n).padStart(3,'0')}`, status:'In cabinet', doc:'', box:'', sld:DRAWINGS[dw].title, cond:OUT_OF_SERVICE[id] || 'Good'}));
DATA.info = Array.from({length:50}, (_, i) => { const id = `LB${String(i+1).padStart(2,'0')}`; return {id, boxLock:id, bay:`C3-${String(i+1).padStart(2,'0')}`, status:'In cabinet', doc:'', keys:[], plocks:[], ap:'', issued:''}; });
const PLANTS = (() => { const m = new Map(); DATA.keys.forEach(k => { const key = `${k.dw}|${k.board}`; if(!m.has(key)) m.set(key,{key,dw:k.dw,sys:k.sys,name:k.board,ids:[],g:k.meta.g,colo:k.meta.colo}); m.get(key).ids.push(k.id); }); return [...m.values()]; })();
const DOC_SETS = ['hvptw','lvptw','sft','loa'];
const ISO_SETS = ['hvptw','lvptw','sft'];
const docSet = id => id.startsWith('HVPTW') ? 'hvptw' : id.startsWith('LVPTW') ? 'lvptw' : id.startsWith('SFT') ? 'sft' : 'loa';
const DOC_NAME = {hvptw:'HV PTW', lvptw:'LV PTW', sft:'SFT', loa:'LOA'};

/* Key, box and personal lock status always follow the documents.
   Live → keys in the lockout box, box locked, CP locks on the box. Pending issue → keys with the AP.
   Cancelled → keys back on their hooks, box back in its bay, CP locks free. */
function syncRegisters(){
  DATA.keys.forEach(k => { k.status = OUT_OF_SERVICE[k.id] ? 'Out of service' : 'In cabinet'; k.doc = ''; k.box = ''; });
  DATA.info.forEach(b => { b.status = LB_OUT_OF_SERVICE[b.id] ? 'Out of service' : 'In cabinet'; b.doc = ''; b.keys = []; b.plocks = []; b.ap = ''; b.issued = ''; });
  ISO_SETS.forEach(set => DATA[set].forEach(d => {
    const held = ['Live','Suspended','Cleared'].includes(d.status);
    if(!held && d.status !== 'Pending issue') return;
    (d.keys || []).forEach(id => { const k = DATA.keys.find(x => x.id === id); if(!k || k.status === 'Out of service') return; k.doc = d.id; k.box = d.box || ''; k.status = held ? 'In lockout box' : 'With AP'; });
    if(d.status === 'Pending issue' && d.box){ const b = DATA.info.find(x => x.id === d.box); if(b && b.status === 'In cabinet'){ b.status = 'Reserved'; b.doc = d.id; } }
    if(held && d.box){ const b = DATA.info.find(x => x.id === d.box); if(b){ b.status = 'In use'; b.doc = d.id; b.keys = [...(d.keys||[])]; b.plocks = [...(d.plocks||[])]; b.ap = d.ap; b.issued = d.issued; } }
  }));
}
/* Where is a green CP lock right now? One physical lock can only be on one box. */
const cpLockBoxes = id => DATA.info.filter(b => b.status === 'In use' && b.plocks.includes(id));


/* ---------- Saved activity (this device) ----------
   New documents and cancellations are stored as events and replayed over the records. */
const STORE = 'pt-events-v7';
function loadEvents(){ try { return JSON.parse(localStorage.getItem(STORE) || '[]'); } catch(_) { return []; } }
function saveEvents(ev){ try { localStorage.setItem(STORE, JSON.stringify(ev)); return true; } catch(_) { return false; } }
function addEvent(e){ const ev = loadEvents(); ev.push(e); return saveEvents(ev); }
const hhmm = s => String(s).slice(11);
function applyEvent(e){
  if(e.op === 'create'){
    const d = e.doc, set = docSet(d.id);
    if(DATA[set].some(x => x.id === d.id)) return;
    d.local = true; DATA[set].unshift(d);
    if(set === 'loa' && d.ptw){ const p = find(d.ptw); if(p) p.r.loa = d.id; }
    LOGS[d.id] = (LOGS[d.id] || []).concat(e.log || []);
  }
  if(e.op === 'update'){
    const hit = find(e.id); if(!hit) return;
    Object.assign(hit.r, e.set || {}); if(e.sig) hit.r.sigs = {...(hit.r.sigs || {}), ...e.sig};
    LOGS[e.id] = (LOGS[e.id] || []).concat((e.lines || []).map(t => [hhmm(e.at), t]));
  }
  if(e.op === 'cancel'){
    const hit = find(e.id); if(!hit || hit.r.status === 'Cancelled') return;
    const d = hit.r; d.status = 'Cancelled'; d.cancelledBy = e.by; d.cancelledAt = e.at;
    const ap = apById(e.by);
    LOGS[d.id] = (LOGS[d.id] || []).concat(e.lines ? e.lines.map(t => [hhmm(e.at), t]) : [[hhmm(e.at), `${d.id} cancelled by ${ap ? ap.name : e.by}`]]);
  }
}

/* ---------- Pages ---------- */
const ROOT = document.body.dataset.root || '';
const U = path => ROOT + path;
const PAGES = {
  keys:{file:'keys.html',title:'Key tracker',code:'H · L',blurb:'Every dedicated safety lock: blue HV locks and yellow LV locks, their numbered hooks, and where each key is now.',
    cols:[['doc','Document no.'],['id','Lock no.'],['sys','System'],['board','Plant'],['point','Point of isolation'],['status','Status'],['where','Key location']]},
  info:{file:'info.html',title:'Information tracker',code:'LB',blurb:'Lockout boxes LB01 to LB50, each locked with its own red box lock of the same number, and the keys and green CP locks on it.',
    cols:[['doc','Document no.'],['id','Box and red lock'],['status','Status'],['keysN','Keys inside'],['plocksN','Green CP locks'],['issued','Issued']]},
  hvptw:{file:'hvptw.html',title:'HV permit to work tracker',code:'HV PTW',blurb:'High voltage permits to work, with their blue HV locks and lockout boxes.',
    cols:[['id','HV PTW no.'],['status','Status'],['work','Work'],['loc','Location'],['cp','Competent person'],['box','Box']]},
  lvptw:{file:'lvptw.html',title:'LV permit to work tracker',code:'LV PTW',blurb:'Low voltage permits to work, with their yellow LV locks and lockout boxes.',
    cols:[['id','LV PTW no.'],['status','Status'],['work','Work'],['loc','Location'],['cp','Competent person'],['box','Box']]},
  sft:{file:'sft.html',title:'Sanction for test tracker',code:'SFT',blurb:'Sanctions for test, the test being carried out, and the isolation that secures it.',
    cols:[['id','Sanction no.'],['status','Status'],['sys','System'],['work','Work'],['cp','Competent person'],['box','Box']]},
  loa:{file:'loa.html',title:'Limitation of access tracker',code:'LOA',blurb:'Areas with restricted access, who holds the limitation, and its boundaries.',
    cols:[['id','LOA no.'],['status','Status'],['area','Area'],['holder','Holder'],['expiry','Expires']]},
  cp:{file:'cp.html',title:'CP register',code:'CP',blurb:'Competent persons CP1 to CP50, each issued a green personal lock CP01 to CP50.',
    cols:[['cpdoc','Document no.'],['id','Green lock'],['name','Name'],['company','Company'],['phone','Phone'],['onbox','Lock on box'],['status','Status']]},
  ap:{file:'ap.html',title:'AP register',code:'AP',blurb:'Authorised and senior authorised persons who issue and cancel safety documents.',
    cols:[['id','AP no.'],['name','Name'],['role','Role'],['auth','Authorised for'],['company','Company'],['phone','Phone'],['status','Status']]}
};
const NAV = [['index.html','Home','HOME','home'],['registers.html','Control centre','REG','registers'],['expired.html','Expired documents','ALERT','expired'],['new.html','New safety document','NEW','new'],
  ['keys.html','Key tracker','H · L','keys'],['info.html','Information tracker','LB','info'],['hvptw.html','HV permit to work','HV PTW','hvptw'],['lvptw.html','LV permit to work','LV PTW','lvptw'],
  ['sft.html','Sanction for test','SFT','sft'],['loa.html','Limitation of access','LOA','loa'],['ap.html','AP register','AP','ap'],['cp.html','CP register','CP','cp'],
  ['lv-schematic.html','Drawings','DWG','schematic'],['procedure.html','System procedure','STEPS','procedure']];

const GUIDE_NAV = [['guide.html','Overview','guide'],['guide-demo-video.html','Video 1 · Site set up demo','guide-demo-video'],['guide-app-video.html','Video 2 · App system & process','guide-app-video'],['guide-equipment-video.html','Video 3 · Equipment & live network','guide-equipment-video'],
  ['guide-purpose.html','Purpose','guide-purpose','Why the system exists'],['guide-setup.html','Site setup','guide-setup','Locks, boxes and numbered drawings'],
  ['guide-cabinet.html','Four cabinets','guide-cabinet','What each cabinet holds'],['guide-who-does-what.html','Who does what','guide-who-does-what','Roles and permissions'],
  ['guide-daily-programme.html','Daily programme','guide-daily-programme','The plan for the day'],['guide-document-requests.html','Document requests','guide-document-requests','Where every document starts'],
  ['guide-programme-checks.html','Programme checks','guide-programme-checks','How conflicts are found'],['guide-workflow.html','Document process','guide-workflow','From request to cancellation'],
  ['guide-clearance-deadlines.html','Clearance deadlines','guide-clearance-deadlines','Clearing documents before planned work'],['guide-a-day-on-site.html','A day on site','guide-a-day-on-site','One worked example'],
  ['guide-app.html','Application','guide-app','What each part of the app does'],['guide-drawings.html','Drawings','guide-drawings','Lock numbers on the SLD'],
  ['guide-assurance.html','Assurance','guide-assurance','Safety, security and deployment'],['guide-video.html','Video scripts','guide-video','Induction and client scripts']];
/* ---------- Icons ---------- */
const I = {
  burger:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 5l14 14M19 5L5 19"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
  chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 9l7 7 7-7"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  plan:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16v16H4z"/><path d="M12 4v16M4 12h8M16 8h0M16 16h0"/></svg>',
  key:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="20" cy="24" r="10"/><circle cx="20" cy="24" r="3"/><path d="M28 30l22 22M42 44l5-5M47 49l5-5"/></svg>',
  box:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="10" y="24" width="44" height="30"/><path d="M20 24v-6a12 12 0 0124 0v6"/><path d="M32 34v8"/><circle cx="32" cy="34" r="3"/></svg>',
  ptw:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M16 8h24l10 10v38H16z"/><path d="M40 8v10h10M23 30h20M23 38h20M23 46h12"/></svg>',
  sft:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="12" y="12" width="40" height="40" rx="4"/><path d="M20 40a14 14 0 0124 0"/><path d="M32 40l7-9"/><circle cx="32" cy="40" r="2"/></svg>',
  loa:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M8 52h48M14 52V22M50 52V22M14 26h36M14 36h36"/><path d="M20 26l6 10M30 26l6 10M40 26l6 10"/></svg>',
  sld:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M32 6v10"/><circle cx="32" cy="22" r="6"/><circle cx="32" cy="30" r="6"/><path d="M32 36v8M10 44h44M16 44v10M32 44v10M48 44v10"/></svg>',
  shield:'<svg viewBox="0 0 56 56" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M28 6l18 6v14c0 12-8 20-18 24-10-4-18-12-18-24V12z"/><path d="M20 28l6 6 10-12"/></svg>',
  tag:'<svg viewBox="0 0 56 56" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M8 8h20l20 20-20 20L8 28z"/><circle cx="18" cy="18" r="3"/></svg>',
  lock:'<svg viewBox="0 0 56 56" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="12" y="24" width="32" height="24"/><path d="M18 24v-6a10 10 0 0120 0v6M28 32v8"/></svg>',
  people:'<svg viewBox="0 0 56 56" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="20" cy="20" r="7"/><circle cx="38" cy="22" r="5"/><path d="M8 46c0-8 6-13 12-13s12 5 12 13M32 46c0-6 3-10 8-10s8 4 8 10"/></svg>'
};
const ICON_FOR = {keys:I.key, info:I.box, ptw:I.ptw, sft:I.sft, loa:I.loa, cp:I.people.replace('viewBox="0 0 56 56"','viewBox="0 0 56 56" width="64" height="64"')};


/* ---------- Helpers ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SETS = ['keys','info','hvptw','lvptw','sft','loa','cp','ap'];
function find(id){ id = String(id||'').toUpperCase(); for(const s of SETS){ const r = DATA[s].find(x => x.id.toUpperCase() === id); if(r) return {set:s, r}; } return null; }
const apById = id => DATA.ap.find(a => a.id === id);
const cpById = id => DATA.cp.find(c => c.id === id);
const recUrl = id => U(`record.html?id=${encodeURIComponent(id)}`);
function lockKind(id){ id = String(id||''); return /^H-\d/.test(id) ? 'hv' : /^L-\d/.test(id) ? 'lv' : /^LB\d/.test(id) ? 'lb' : /^CP\d/.test(id) ? 'cp' : ''; }
const pill = id => `<span class="lockpill ${lockKind(id)}">${esc(id)}</span>`;
const link = id => !id ? '' : find(id) ? `<a href="${recUrl(id)}" class="${lockKind(id) ? 'lockpill ' + lockKind(id) : 'mono'}">${esc(id)}</a>` : `<span class="mono">${esc(id)}</span>`;
const linkList = ids => ids && ids.length ? `<div class="links">${ids.map(link).join('')}</div>` : '<p>None</p>';
const apName = id => { const a = apById(id); return a ? `${a.name} · ${a.role}` : (id || ''); };
const apLink = id => { const a = apById(id); return a ? `<a class="plink" href="${recUrl(a.id)}">${esc(a.name)}</a> · ${esc(a.role)}` : esc(id || '—'); };
const cpLink = id => { const c = cpById(id); return c ? `<a class="plink" href="${recUrl(c.id)}">${esc(c.name)}</a> ${pill(c.id)}` : esc(id || 'Not yet issued'); };
function chipClass(s){
  if(['In date','In cabinet','Active','Accepted for planning','Approved','Completed','No conflict recorded','No documents recorded','Available for assessment','Override recorded'].includes(s)) return 's-good';
  if(['Quarantined','Expired','Out of service','Declined','Conflict','Overdue','Restricted'].includes(s)) return 's-crit';
  if(['Cleared','Reserved','Recommended','Document prepared'].includes(s)) return 's-warn';
  if(['Suspended','With AP','Pending issue','New','Under review','Information required','Review link','Not checked','Due soon','Planned isolation','Planned energisation','Reserved for commissioning','Overlap','Postponed','In progress','Planned'].includes(s)) return 's-warn';
  if(['Live','In use','In lockout box','On a box','Document issued','Under active safety document','POR','IR','Commissioning','Testing'].includes(s)) return 's-hot';
  return 's-idle';
}
const chip = s => `<span class="chip ${chipClass(s)}">${esc(s)}</span>`;
const sys = s => String(s || '').split(/\s*&\s*/).filter(Boolean).map(x => `<span class="sys ${x.toLowerCase()}">${x}</span>`).join(' ');
const fields = list => `<dl class="fields">${list.map(([k,v,w]) => `<div class="field${w?' wide':''}"><dt>${k}</dt><dd>${v || '—'}</dd></div>`).join('')}</dl>`;
const mono = v => v ? `<span class="mono">${esc(v)}</span>` : '';
const opts = (list, ph) => `<option value="">${ph}</option>` + list.map(o => Array.isArray(o) ? `<option value="${esc(o[1])}"${o[2] ? ' disabled' : ''}>${esc(o[0])}</option>` : `<option value="${esc(o)}">${esc(o)}</option>`).join('');
function logPanel(id){
  const L = id && LOGS[id];
  return `<div class="panel"><h3>Activity log</h3>${L ? `<ol class="log">${L.map(([t,m]) => `<li><time>${esc(t)}</time><span>${esc(m)}</span></li>`).join('')}</ol>` : '<p>No movements recorded.</p>'}</div>`;
}
const allDocs = () => DOC_SETS.flatMap(s => DATA[s]);
const recipientId = d => d.cp || d.holder || '';


/* Data centre photograph shown under the search on tracker and register pages */
const DC_CROP = {keys:'50% 35%', info:'20% 50%', hvptw:'80% 40%', lvptw:'35% 60%', sft:'65% 30%', loa:'10% 40%', cp:'90% 55%', ap:'45% 45%', staff:'70% 60%'};
const dcPhoto = key => `<figure class="photo-band dc-band"><img src="dc-hall.jpg" alt="Data hall with power distribution equipment" loading="lazy" style="object-position:${DC_CROP[key] || 'center'}"></figure>`;

/* ---------- Header, menu, footer ---------- */
function shell(page, heroHtml, mainHtml){
  const item = (href,label,key) => `<a class="menu-sub-link" href="${U(href)}"${key===page?' aria-current="page"':''}>${label}</a>`;
  const group = (label, links) => `<details class="menu-group"${links.some(x=>x[2]===page)?' open':''}><summary>${label}<span class="menu-chevron" aria-hidden="true">⌄</span></summary><div class="menu-subitems">${links.map(x=>item(...x)).join('')}</div></details>`;
  const primary = (href,label,key) => `<a class="menu-primary" href="${U(href)}"${key===page?' aria-current="page"':''}>${label}</a>`;
  const reqLinks = [['requests.html','Document requests','requests'],['isolation-requests.html','Isolation requests','irlist'],['energisation-requests.html','Energisation requests','erlist'],['request-new.html','New document request','requestnew'],['op-request-new.html?kind=IR','New isolation request','opnewIR'],['op-request-new.html?kind=ER','New energisation request','opnewER']];
  const nav = `${primary('registers.html','Control centre','registers')}
    ${group('Daily operational control', [['programme.html','Daily programme','programme'],['clearance.html','Clearance deadlines','clearance'],['equipment.html','Equipment availability','equipment'],['tools.html','Work equipment and QR stickers','tools'],['live-network.html','Live HV/LV network (demo)','live']])}
    ${group('Requests', reqLinks)}
    ${primary('expired.html','Expired documents','expired')}
    ${group('Safety documents', [...(STAFF ? [['new.html','New safety document','new']] : []),['hvptw.html','HV permit to work','hvptw'],['lvptw.html','LV permit to work','lvptw'],['sft.html','Sanction for test','sft'],['loa.html','Limitation of access','loa'],['precautions.html','Additional precautions','precautions']])}
    ${group('People', [['ap.html','AP register','ap'],['cp.html','CP register','cp'],['staff.html','Staff credentials (back office)','staff']])}
    ${group('Trackers', [['info.html','Information tracker','info'],['keys.html','Key tracker','keys']])}
    ${group('System resources', [['procedure.html','System procedure','procedure'],['lv-schematic.html','Drawings','schematic'],...(IS_SAP ? [['import.html','Import a drawing','import']] : []),['rules.html','Site safety rules','rules'],['firstaid.html','First aid: electric shock','firstaid']])}
    ${group('System process &amp; application', GUIDE_NAV.map(([h,l,k]) => [h,l,k]))}
    <a class="menu-primary menu-cyber" href="${U('security.html')}"${page==='security'?' aria-current="page"':''}>Cybersecurity &amp; information assurance</a>`;
  document.body.innerHTML = `
  <header class="site-head"><div class="wrap">
    ${page === 'home' ? '<span></span>' : `<a class="site-mark" href="${U('index.html')}" aria-label="Powertec home page"><img src="mark.png" alt="Powertec"></a>`}
    <button class="menu-btn" id="openMenu" aria-label="Open menu" aria-expanded="false" aria-controls="menu">${I.burger}</button>
  </div></header>
  <div class="menu" id="menu" hidden role="dialog" aria-label="Menu">
    <div class="top"><a class="site-mark" href="${U('index.html')}" aria-label="Powertec home page"><img src="mark.png" alt="Powertec"></a><button class="menu-btn" id="closeMenu" aria-label="Close menu">${I.close}</button></div>
    <nav aria-label="Main navigation">${nav}</nav>
    <p class="note">Controllink by Powertec</p>
  </div>
  ${heroHtml}
  <main>${page === 'home' ? '' : '<div class="wrap universal-back"><button type="button" class="back-nav" id="pageBack" aria-label="Go back to the previous page">← Back</button></div>'}${mainHtml}</main>
  <footer class="site-foot"><div class="wrap">
    <a class="foot-brand" href="${U('index.html')}" aria-label="Powertec home page"><img src="logo-stack.png" alt="Powertec"></a>
    <div class="foot-links">${`
      <div class="foot-col"><h3>Daily control</h3><a href="${U('programme.html')}">Daily programme</a><a href="${U('clearance.html')}">Clearance deadlines</a><a href="${U('equipment.html')}">Equipment availability</a><a href="${U('requests.html')}">Document requests</a><a href="${U('isolation-requests.html')}">Isolation requests</a><a href="${U('energisation-requests.html')}">Energisation requests</a></div>
      <div class="foot-col"><h3>Registers</h3><a href="${U('keys.html')}">Key tracker</a><a href="${U('info.html')}">Lockout boxes</a><a href="${U('ap.html')}">AP register</a><a href="${U('cp.html')}">CP register</a><a href="${U('staff.html')}">Staff credentials</a></div>
      <div class="foot-col"><h3>Safety documents</h3><a href="${U('hvptw.html')}">HV permit to work</a><a href="${U('lvptw.html')}">LV permit to work</a><a href="${U('sft.html')}">Sanction for test</a><a href="${U('loa.html')}">Limitation of access</a><a href="${U('precautions.html')}">Additional precautions</a></div>
      <div class="foot-col"><h3>Resources</h3><a href="${U('lv-schematic.html')}">Drawings</a><a href="${U('expired.html')}">Expired documents</a><a href="${U('procedure.html')}">Procedure</a><a href="${U('guide.html')}">System process &amp; application</a><a href="${U('guide-demo-video.html')}">Video 1 · Site set up</a><a href="${U('guide-app-video.html')}">Video 2 · App system &amp; process</a><a href="${U('guide-equipment-video.html')}">Video 3 · Equipment &amp; live network</a><a href="${U('rules.html')}">Site safety rules</a><a href="${U('firstaid.html')}">First aid</a><a href="${U('security.html')}">Cybersecurity &amp; information assurance</a></div>`}
    </div>
    <p class="foot-legal">© 2012 Powertec Utilities Ltd. Registered in England &amp; Wales, company no. 08197024. Controllink by Powertec, Version 16.2. Records require site verification before operational use.</p>
  </div></footer>${roleBar()}`;
  wireRoleBar();
  const back = document.getElementById('pageBack');
  if(back) back.addEventListener('click', () => {
    let sameSite = false;
    try { sameSite = Boolean(document.referrer && new URL(document.referrer).origin === location.origin); } catch(_){}
    if(sameSite && history.length > 1) history.back(); else location.href = U('index.html');
  });
  const menu = document.getElementById('menu'), open = document.getElementById('openMenu');
  const close = () => { menu.hidden = true; open.setAttribute('aria-expanded','false'); document.body.style.overflow=''; open.focus(); };
  open.addEventListener('click', () => { menu.hidden = false; open.setAttribute('aria-expanded','true'); document.body.style.overflow='hidden'; document.getElementById('closeMenu').focus(); });
  document.getElementById('closeMenu').addEventListener('click', close);
  document.addEventListener('keydown', e => { if(e.key==='Escape' && !menu.hidden) close(); });
}
const pageHero = (crumbs, eyebrow, title, lead, extra='') => `
  <section class="hero"><span class="orb" aria-hidden="true"></span><div class="wrap">
    <nav class="crumbs">${crumbs}</nav>
    <div class="kicker orange">${eyebrow}</div>
    <h1>${title}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
    ${extra}
  </div></section>`;
const crumbs = (...p) => [`<a href="${U('index.html')}">Home</a>`, ...p].join('<span>/</span>');

/* ---------- Expired documents ----------
   A Live document past its recorded expiry stays Live until it is formally cancelled. */
function expiryMillis(v){ const m = String(v||'').match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})$/); return m ? new Date(+m[1],+m[2]-1,+m[3],+m[4],+m[5]).getTime() : NaN; }
const expiredDocs = (now = Date.now()) => allDocs().filter(d => d.status === 'Live' && expiryMillis(d.expiry) <= now).sort((a,b) => expiryMillis(a.expiry) - expiryMillis(b.expiry));
function expiryAlert(){
  const n = expiredDocs().length;
  return `<a class="expiry-alert${n ? ' has-expired' : ''}" href="${U('expired.html')}" id="expiryAlert" aria-live="polite">
    <span class="expiry-alert-title">Expired documents</span><span class="expiry-alert-count" id="expiryAlertCount">${n}</span>
    <span class="expiry-alert-sub" id="expiryAlertSub">${n ? 'Action required: contact the document recipient' : 'No overdue live documents'}</span><span class="expiry-alert-arrow">View register →</span></a>`;
}
function refreshExpiryAlert(){
  const el = document.getElementById('expiryAlert'); if(!el) return;
  const n = expiredDocs().length; el.classList.toggle('has-expired', n > 0);
  document.getElementById('expiryAlertCount').textContent = n;
  document.getElementById('expiryAlertSub').textContent = n ? 'Action required: contact the document recipient' : 'No overdue live documents';
}
function expiredPage(){
  const hero = pageHero(crumbs('<span>Expired documents</span>'), 'Safety document monitoring', 'Expired documents', 'Live HV PTW, LV PTW, SFT and LOA records past their recorded expiry date and time. Contact the recipient and follow the site safety rules.');
  const main = `<section class="block"><div class="wrap">
    <div class="expiry-notice"><strong>Overdue does not mean cancelled.</strong> A document stays live until an AP formally cancels it. Expiry does not release an isolation or allow any lock to be removed.</div>
    <div class="expiry-register-head"><h2>Overdue live documents <span id="expiryTableCount"></span></h2><span id="expiryLastChecked"></span></div>
    <div class="tablebox expiry-table-wrap"><table class="expiry-table"><thead><tr><th>Document</th><th>Issued</th><th>Expired</th><th>Recipient</th><th>Recipient phone</th></tr></thead><tbody id="expiredRows"></tbody></table></div>
    <p class="expiry-help">Select a document to open it. Select a phone number to call the recipient on a supported device.</p>
  </div></section>`;
  shell('expired', hero, main); drawExpired(); setInterval(drawExpired, 15000);
}
function drawExpired(){
  const tb = document.getElementById('expiredRows'); if(!tb) return;
  const rows = expiredDocs();
  document.getElementById('expiryTableCount').textContent = `(${rows.length})`;
  document.getElementById('expiryLastChecked').textContent = `Checked ${new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}`;
  tb.innerHTML = rows.length ? rows.map(d => { const c = cpById(recipientId(d)); const tel = c && c.phone;
    return `<tr><td data-label="Document"><a class="mono" href="${recUrl(d.id)}">${esc(d.id)} ↗</a></td><td data-label="Issued" class="mono">${esc(d.issued)}</td><td data-label="Expired" class="mono expiry-date">${esc(d.expiry)}</td><td data-label="Recipient">${c ? `<a class="plink" href="${recUrl(c.id)}">${esc(c.name)}</a>` : '—'}</td><td data-label="Recipient phone">${tel ? `<a href="tel:${esc(tel.replace(/[^+\d]/g,''))}">${esc(tel)}</a>` : '<span class="missing-contact">Not recorded: add it to the CP register</span>'}</td></tr>`; }).join('')
    : '<tr><td colspan="5" class="expiry-empty">No expired live documents.</td></tr>';
}

/* ---------- Home ---------- */
function home(){
  const docs = allDocs(), live = docs.filter(d => HOLDING.includes(d.status)).length, pending = docs.filter(d => d.status === 'Pending issue').length;
  const openReq = STATE.requests.filter(r => OPEN_STATUSES.includes(r.status) && (ROLE !== 'requester' || r.company === MY_COMPANY)).length;
  const openOp = STATE.opRequests.filter(o => OP_OPEN.includes(o.status) && (ROLE !== 'requester' || o.company === MY_COMPANY)).length;
  const stat = (href, n, label, hot) => `<a class="wel-stat${hot && n ? ' hot' : ''}" href="${U(href)}"><b>${n}</b><span>${label}</span></a>`;
  const myDocs = ROLE === 'cp' ? allDocs().filter(d => recipientId(d) === ME.id && HOLDING.includes(d.status)) : [];
  const primary = ROLE === 'cp' ? `${myDocs.map(d => `<a class="btn primary" href="${recUrl(d.id)}">Your document ${esc(d.id)} ${I.arrow}</a>`).join('')}<a class="btn ghost" href="${U('tools.html')}">Work equipment</a>`
    : ROLE === 'requester' ? `<a class="btn primary" href="${U('request-new.html')}">New document request ${I.arrow}</a><a class="btn ghost" href="${U('op-request-new.html')}?kind=IR">New isolation request</a>`
    : `<a class="btn primary" href="${U('requests.html')}">Review requests ${I.arrow}</a>${STAFF ? `<a class="btn ghost" href="${U('new.html')}">New safety document</a>` : ''}`;
  const hero = `
  <section class="hero home"><div class="wrap">
    <div class="intro" id="intro" aria-label="Controllink by Powertec" title="Tap to skip">
      <div class="intro-face i-pt" aria-hidden="true"><img src="logo-stack.png" alt="" class="i-pt-logo"><div class="i-pt-services">UTILITIES <span>|</span> CRITICAL INFRASTRUCTURE <span>|</span> TRAINING</div></div>
      <div class="intro-face i-ctl" aria-hidden="true">${CTL_LOCKUP}</div>
      <div class="intro-face i-wel">
        <div class="wel-brand">${CTL_MARK}<span>controllink <small>by powertec</small></span></div>
        <div class="wel-main"><button type="button" class="avatar wel-photo" id="myPhoto" title="Add or change your photograph">${avatar(ME.id)}</button>
          <div class="wel-text"><span class="wel-hi">${greeting()},</span><h1 class="wel-name">${esc(shortName(ME))}</h1><span class="wel-role">${esc(roleName())}</span></div></div>
        <p class="wel-line">Welcome to Controllink</p>
        <div class="wel-stats">${stat('registers.html', live, 'Documents in force')}${STAFF ? stat('registers.html', pending, 'Prepared, awaiting issue', true) : ''}${stat('requests.html', openReq, ROLE === 'requester' ? 'Your open document requests' : 'Document requests open', true)}${stat('isolation-requests.html', openOp, ROLE === 'requester' ? 'Your open isolation and energisation requests' : 'Isolation and energisation requests open', true)}</div>
        <div class="wel-actions">${primary}<a class="btn ghost" href="${U('programme.html')}">Today's programme</a></div>
      </div>
    </div>
    <div class="home-expiry-position">${expiryAlert()}${clearanceAlert()}</div>
    <div class="home-presence">${presencePanel()}</div>
  </div></section>`;
  const launch = (href, tag, title, desc, img) => `<a class="launch" href="${U(href)}"><span class="launch-img" style="background-image:url('${img}')" aria-hidden="true"></span><span class="launch-copy"><span class="launch-tag">${tag}</span><strong>${title}</strong><span class="launch-desc">${desc}</span></span><span class="launch-arrow" aria-hidden="true">→</span></a>`;
  const main = `<section class="block dashboard-block" id="site-dashboard"><div class="wrap"><div class="launch-grid">${launch('registers.html','Operational overview','Control centre','Live status, today\'s programme and every register','dc-switchboard.jpg')}${launch('programme.html','Today','Daily programme','Published activities, deadlines and restrictions','dc-ups.jpg')}${launch('requests.html','Requests','Requests','Document, isolation and energisation requests','dc-tray.jpg')}${launch('guide.html','Training','System process and application','How the system works, with two demonstration videos','dc-hall.jpg')}</div></div></section>`;
  shell('home', hero, main);
  wirePhoto('myPhoto', ME.id);
  const intro = document.getElementById('intro'); if(intro) intro.addEventListener('click', e => { if(!intro.classList.contains('quick') && !e.target.closest('a,button')) intro.classList.add('quick'); });
  setInterval(() => { refreshExpiryAlert(); const el = document.querySelector('.clearance-alert'); if(el) el.outerHTML = clearanceAlert(); }, 15000);
  document.addEventListener('visibilitychange', () => { if(!document.hidden) refreshExpiryAlert(); });
}
function registersPage(){
  const live = k => DATA[k].filter(d => HOLDING.includes(d.status)).length;
  const hero = pageHero(crumbs('<span>Control centre</span>'), 'Operational overview', 'Control centre', 'Live status, today\'s programme and every register in one place.');
  const t = (h,a,b) => `<a href="${U(h)}"><strong>${a}</strong><span>${b}</span><i>→</i></a>`;
  const tile = (h,n,l,hot) => `<a href="${U(h)}"${hot ? ' class="hot"' : ''}><b>${n}</b><span>${l}</span></a>`;
  const reqs = STATE.requests, today = publishedToday(), rows = clearanceRows();
  const nearing = rows.filter(r => r.state === 'Overdue' || r.state === 'Due soon').reduce((n, r) => n + r.must.length, 0);
  const unresolved = reqs.filter(r => OPEN_STATUSES.includes(r.status) && unresolvedHard(r, reqCheck(r)).length).length;
  const expired = expiredDocs().length;
  const next = [...today].sort((a,b) => String(a.at).localeCompare(String(b.at))).filter(a => actEnd(a) >= Date.now()).slice(0,5);
  const main = `<section class="block registers-page"><div class="wrap">
    ${programmeBanner()}
    ${presencePanel()}
    <div class="dashboard-metrics cc-metrics" aria-label="Site operational status">
      ${tile('requests.html',reqs.filter(r => r.status === 'New').length,'New document requests')}
      ${tile('requests.html',reqs.filter(r => r.status === 'Under review').length,'Under review')}
      ${tile('registers.html#documents',allDocs().filter(d => d.status === 'Live').length,'Active safety documents')}
      ${tile('clearance.html',nearing,'Documents near clearance deadline',rows.some(r => r.state === 'Overdue'))}
      ${tile('expired.html',expired,'Expired documents',expired > 0)}
      ${tile('programme.html',today.filter(a => a.type === 'POR').length,'Energisation requests today')}
      ${tile('programme.html',today.filter(a => a.type === 'IR').length,'Isolation Requests today')}
      ${tile('isolation-requests.html',STATE.opRequests.filter(o => o.kind === 'IR' && OP_OPEN.includes(o.status)).length,'Isolation requests open')}${tile('energisation-requests.html',STATE.opRequests.filter(o => o.kind === 'ER' && OP_OPEN.includes(o.status)).length,'Energisation requests open')}${tile('requests.html',unresolved,'Unresolved request conflicts',unresolved > 0)}${tile('programme.html',programmeOverlaps(today).length,'Programme overlaps',programmeOverlaps(today).length > 0)}
    </div>
    <div class="registers-intro"><div><div class="eyebrow">Next on the programme</div><h2>Today</h2></div></div>
    <div class="acts">${next.length ? next.map(a => actCard(a, todayKey(), false)).join('') : '<p class="empty-box">Nothing further on the published programme today.</p>'}</div>
    <figure class="photo-band wide"><img src="dc-hall.jpg" alt="Data hall with UPS cabinets, cable trays and LV switchboard" loading="lazy"></figure>
    <div class="registers-intro" id="documents" style="margin-top:34px"><div><div class="eyebrow">Document and key status</div><h2>Registers and resources</h2></div></div>
    <div class="dashboard-metrics" aria-label="Document and key status">
      <a href="${U('hvptw.html')}?status=Live"><b>${live('hvptw')}</b><span>Live HV PTWs</span></a>
      <a href="${U('lvptw.html')}?status=Live"><b>${live('lvptw')}</b><span>Live LV PTWs</span></a>
      <a href="${U('sft.html')}?status=Live"><b>${live('sft')}</b><span>Live SFTs</span></a>
      <a href="${U('loa.html')}?status=Live"><b>${live('loa')}</b><span>Live LOAs</span></a>
      <a href="${U('keys.html')}?status=In%20lockout%20box"><b>${DATA.keys.filter(k => k.status === 'In lockout box').length}</b><span>Keys in boxes</span></a>
      <a href="${U('info.html')}?status=In%20use"><b>${DATA.info.filter(b => b.status === 'In use').length} / 50</b><span>Lockout boxes in use</span></a>
    </div>
    <div class="lockkey">
      <span><i class="lockpill hv">H-001</i>HV safety locks, blue (${DATA.keys.filter(k=>k.sys==='HV').length})</span>
      <span><i class="lockpill lv">L-001</i>LV safety locks, yellow (${DATA.keys.filter(k=>k.sys==='LV').length})</span>
      <span><i class="lockpill lb">LB01</i>Lockout box locks, red (50)</span>
      <span><i class="lockpill cp">CP01</i>CP personal locks, green (50)</span>
    </div>
    <div class="dashboard-links registers-grid">
      ${t('requests.html','Document requests','Requests and AP review')}${t('programme.html','Daily programme','Today\'s published activities')}
      ${t('clearance.html','Clearance deadlines','Documents to clear before activities')}${t('equipment.html','Equipment availability','Status and history by item')}
      ${t('keys.html','Key tracker','Blue HV and yellow LV safety locks')}${t('info.html','Lockout boxes','LB01 to LB50 and red box locks')}
      ${t('hvptw.html','HV permit to work','HV PTW register')}${t('lvptw.html','LV permit to work','LV PTW register')}
      ${t('sft.html','Sanction for test','SFT register')}${t('loa.html','Limitation of access','LOA register')}
      ${t('ap.html','AP register','Issuing and cancelling APs')}${t('cp.html','CP register','CP1 to CP50 and green locks')}${t('staff.html','Staff credentials','Back office: authorisations and training')}
      ${t('expired.html','Expired documents','Live documents past expiry')}${t('lv-schematic.html','Drawings','HV network and LV drawings')}
      ${STAFF ? t('new.html','New safety document','From an accepted request') : ''}${t('isolation-requests.html','Isolation requests','Register')}${t('energisation-requests.html','Energisation requests','Register')}${t('precautions.html','Additional precautions','The list offered on every document')}${t('rules.html','Site safety rules','Checks and clause numbers')}${t('procedure.html','System procedure','The full procedure')}${t('guide.html','System process and application','Training guide and videos')}
    </div></div></section>`;
  shell('registers', hero, main);
}
function ptwChooser(){
  const hero = pageHero(crumbs('<span>Permits to work</span>'), 'Permits to work', 'Permits to work', 'Permits are split into HV PTW and LV PTW. Choose a register.');
  const main = `<section class="block"><div class="wrap"><div class="cards">
    <a class="card" href="${U('hvptw.html')}"><div class="ico">${I.ptw}</div><div><h3>HV permit to work</h3><p>${PAGES.hvptw.blurb}</p><div class="n">${DATA.hvptw.length} records</div><span class="more">Open HV PTW ${I.arrow}</span></div></a>
    <a class="card" href="${U('lvptw.html')}"><div class="ico">${I.ptw}</div><div><h3>LV permit to work</h3><p>${PAGES.lvptw.blurb}</p><div class="n">${DATA.lvptw.length} records</div><span class="more">Open LV PTW ${I.arrow}</span></div></a>
  </div></div></section>`;
  shell('ptw', hero, main);
}


/* ---------- Trackers ---------- */
function cell(r, key, set){
  switch(key){
    case 'id': return link(r.id);
    case 'status': return chip(r.status);
    case 'sys': return sys(r.sys);
    case 'where': return r.status==='In cabinet' ? `Hook <span class="mono">${esc(r.hook)}</span>` : r.box ? `${link(r.box)} · <span class="mono">${esc(r.doc)}</span>` : r.status==='With AP' ? `With AP · <span class="mono">${esc(r.doc)}</span>` : 'Withdrawn';
    case 'keysN': return r.keys.length ? r.keys.map(pill).join(' ') : '—';
    case 'plocksN': return r.plocks.length ? r.plocks.map(pill).join(' ') : '—';
    case 'cp': return r.cp ? cpLink(r.cp) : 'Not yet issued';
    case 'holder': return cpLink(r.holder);
    case 'box': return r.box ? pill(r.box) : '—';
    case 'onbox': { const b = cpLockBoxes(r.id); return b.length ? b.map(x => pill(x.id)).join(' ') : 'Free'; }
    case 'phone': return r.phone ? mono(r.phone) : '<span class="missing-contact">Not recorded</span>';
    case 'doc': return r.doc ? link(r.doc) : '<span class="nodoc">Not in use</span>';
    case 'cpdoc': { const d = docsOfCp(r.id).filter(x => HOLDING.includes(x.status) || x.status === 'Pending issue'); return d.length ? d.map(x => link(x.id)).join(' ') : '<span class="nodoc">None</span>'; }
    case 'issued': case 'expiry': return r[key] ? mono(r[key]) : '—';
    default: return esc(r[key]) || '—';
  }
}
/* Key tracker menu: UMS → switch, or UPM → colo → cell → switch, or LV → drawing → plant */
function keyCascade(){
  return `<div class="cascade" id="cascade">
    <label class="f"><span>Equipment</span><select id="c1">${opts([['HV · main substations (UMS)','UMS'],['HV · UPMs by colo and cell','UPM'],['LV · drawings and plant','LV'],...(IMPORTED.length ? [['Imported drawings','IMP']] : [])],'All safety locks')}</select></label>
    <label class="f" hidden><span id="c2l">Level 2</span><select id="c2"></select></label>
    <label class="f" hidden><span id="c3l">Level 3</span><select id="c3"></select></label>
    <label class="f" hidden><span id="c4l">Level 4</span><select id="c4"></select></label>
  </div>`;
}
function wireCascade(onChange){
  const $ = id => document.getElementById(id), sel = ['c1','c2','c3','c4'].map($);
  const uniq = a => [...new Set(a)];
  const show = (i, label, list, ph) => { const s = sel[i]; s.parentElement.hidden = !list; if(list){ $(`c${i+1}l`).textContent = label; s.innerHTML = opts(list, ph); } };
  const hv = DATA.keys.filter(k => k.sys === 'HV');
  function refresh(level){
    const [a,b,c] = sel.map(s => s.value);
    if(level <= 1){
      if(a === 'UMS') show(1,'Substation', uniq(hv.filter(k => k.meta.g==='UMS').map(k => k.meta.ums)), 'All UMS substations');
      else if(a === 'UPM') show(1,'Colo', uniq(hv.filter(k => k.meta.g==='UPM').map(k => k.meta.colo)).map(n => [`Colo ${n}`, String(n)]), 'All colos');
      else if(a === 'LV') show(1,'Drawing', Object.keys(DRAWINGS).filter(d => DRAWINGS[d].sys==='LV').map(d => [DRAWINGS[d].title, d]), 'All LV drawings');
      else if(a === 'IMP') show(1,'Drawing', IMPORTED.map(d => [d.title, d.key]), 'All imported drawings');
      else show(1,'',null); show(2,'',null); show(3,'',null);
    }
    if(level === 2){
      if(a === 'UMS') show(2,'Switch', b ? uniq(hv.filter(k => k.meta.ums===b).map(k => `${k.meta.sw}|${k.meta.swname}`)).map(v => [v.replace('|',' · '), v.split('|')[0]]) : null, 'All switches');
      else if(a === 'UPM') show(2,'Cell', b ? uniq(hv.filter(k => k.meta.g==='UPM' && String(k.meta.colo)===b).map(k => k.meta.cell)) : null, 'All cells');
      else if(a === 'LV' || a === 'IMP') show(2,'Plant', b ? uniq(DATA.keys.filter(k => k.dw===b).map(k => k.board)) : null, 'All plant');
      show(3,'',null);
    }
    if(level === 3){
      if(a === 'UPM') show(3,'Switch', c ? [['MCS1 · vacuum ring switch','MCS1'],['MCS2 · vacuum ring switch','MCS2'],['VCB · supply to XFM01','VCB']] : null, 'All switches'); else show(3,'',null);
    }
    onChange();
  }
  sel.forEach((s,i) => s.addEventListener('change', () => refresh(i+1)));
  return k => {
    const [a,b,c,d] = sel.map(s => s.value);
    if(!a) return true;
    if(a === 'UMS') return k.meta.g==='UMS' && (!b || k.meta.ums===b) && (!c || k.meta.sw===c);
    if(a === 'UPM') return k.meta.g==='UPM' && (!b || String(k.meta.colo)===b) && (!c || k.meta.cell===c) && (!d || k.meta.sw===d);
    if(a === 'IMP') return k.meta.g==='IMP' && (!b || k.dw===b) && (!c || k.board===c);
    return k.sys==='LV' && (!b || k.dw===b) && (!c || k.board===c);
  };
}
const cpOf = id => cpById(id) || {};
const docsOfCp = id => allDocs().filter(d => recipientId(d) === id || (d.plocks||[]).includes(id));
const DOC_FIND = [['Document number','e.g. 2026-0001',r => r.id],['CP name','',r => cpOf(r.cp).name],['Company','',r => cpOf(r.cp).company],['Location or work','',r => `${r.loc} ${r.work}`]];
const FIND = {
  keys:[['Lock number','e.g. H-159',r => r.id],['Plant or point of isolation','e.g. VCB03',r => `${r.board} ${r.point} ${r.sld}`],['Document or box number','',r => `${r.doc||''} ${r.box||''}`]],
  info:[['Box number','e.g. LB07',r => r.id],['Document number','',r => r.doc],['Lock number','e.g. L-013',r => [...r.keys,...r.plocks].join(' ')],['CP name','',r => r.plocks.map(i => cpOf(i).name).join(' ')]],
  hvptw:DOC_FIND, lvptw:DOC_FIND, sft:DOC_FIND,
  loa:[['LOA number','',r => r.id],['Holder name','',r => cpOf(r.holder).name],['Company','',r => cpOf(r.holder).company],['Area','',r => r.area]],
  cp:[['Name','',r => r.name],['Company','',r => r.company],['Green lock number','e.g. CP07',r => r.id],['Document number','',r => docsOfCp(r.id).map(d => d.id).join(' ')]],
  ap:[['Name','',r => r.name],['AP number','',r => r.id],['Company','',r => r.company]]
};
const norm = v => String(v || '').toLowerCase().replace(/[\s-]+/g,'');
function finderHtml(id, fields, statuses, total, what, rows){
  const count = st => rows ? rows.filter(r => r.status === st).length : '';
  return `<form class="finder" id="${id}" role="search" autocomplete="off">
    <label class="finder-q"><span class="sr">Search the ${esc(what)}</span><input id="${id}-q" type="search" placeholder="Search ${esc(fields.map(f => f[0].toLowerCase()).slice(0, 3).join(', '))}…" enterkeyhint="search"><button type="button" class="finder-x" data-clear aria-label="Clear the search">×</button></label>
    ${statuses ? `<div class="qf" role="group" aria-label="Filter by status"><button type="button" class="on" data-qf="">All <b>${total}</b></button>${statuses.map(st => `<button type="button" data-qf="${esc(st)}">${esc(st)} <b>${count(st)}</b></button>`).join('')}</div><select id="${id}-st" hidden>${opts(statuses,'Any status')}</select>` : ''}
    <details class="finder-more"><summary>Search by field</summary><div class="finder-fields">${fields.map((f,i) => `<label class="f"><span>${f[0]}</span><input id="${id}-${i}" type="search" placeholder="${esc(f[1])}" enterkeyhint="search"></label>`).join('')}</div></details>
    <button type="submit" hidden>Search</button>
  </form>`;
}
function wireFinder(id, fields, rows, onResult, extra = () => false, extraMatch = () => true){
  const form = document.getElementById(id), st = document.getElementById(`${id}-st`);
  const inputs = fields.map((_,i) => document.getElementById(`${id}-${i}`)), q = document.getElementById(`${id}-q`);
  const pills = [...form.querySelectorAll('[data-qf]')];
  const markPills = () => pills.forEach(b => b.classList.toggle('on', b.dataset.qf === (st ? st.value : '')));
  const run = () => {
    const vals = inputs.map(x => norm(x.value)), status = st ? st.value : '', qv = norm(q ? q.value : '');
    markPills();
    onResult(rows.filter(r => (!status || r.status === status) && extraMatch(r) && (!qv || fields.some(f => norm(f[2](r)).includes(qv))) && fields.every((f,i) => !vals[i] || norm(f[2](r)).includes(vals[i]))));
  };
  form.addEventListener('submit', e => { e.preventDefault(); run(); if(document.activeElement) document.activeElement.blur(); });
  [q, ...inputs].filter(Boolean).forEach(x => x.addEventListener('input', run));
  if(st) st.addEventListener('change', run);
  pills.forEach(b => b.addEventListener('click', () => { st.value = b.dataset.qf; run(); }));
  form.querySelector('[data-clear]').addEventListener('click', () => { [q, ...inputs].filter(Boolean).forEach(x => x.value = ''); if(st) st.value = ''; run(); });
  const qs = new URLSearchParams(location.search);
  if(st && qs.get('status') && [...st.options].some(o => o.value === qs.get('status'))) st.value = qs.get('status');
  if(qs.get('q') && q) q.value = qs.get('q');
  return run;
}
function tracker(key){
  const p = PAGES[key], fields = FIND[key];
  const inUse = r => key === 'cp' ? docsOfCp(r.id).some(x => HOLDING.includes(x.status) || x.status === 'Pending issue') : Boolean(r.doc);
  const rows = ['keys','info','cp'].includes(key) ? [...DATA[key].filter(inUse), ...DATA[key].filter(r => !inUse(r))] : DATA[key];
  const statuses = [...new Set(rows.map(r => r.status))];
  const newType = CAN_REVIEW ? {hvptw:'HVPTW', lvptw:'LVPTW', sft:'SFT', loa:'LOA'}[key] : '';
  const hero = pageHero(crumbs(`<span>${p.title}</span>`), p.code === 'CP' || p.code === 'AP' ? 'Register' : 'Tracker', p.title, p.blurb, newType ? `<div class="cta" style="margin-top:22px"><a class="btn primary" href="${U('new.html')}?type=${newType}">New ${DOC_NAME[key]}</a></div>` : '');
  const main = `<section class="block"><div class="wrap">
    ${key === 'keys' ? keyCascade() : ''}
    ${finderHtml('find', fields, statuses, rows.length, p.title, rows)}
    ${key === 'cp' || key === 'ap' ? `<p class="finder-note">Authorisations, training records and ID06 details are held in the <a class="plink txt" href="${U('staff.html')}">staff credentials back office</a>.</p>` : ''}
    <div id="results" hidden><div class="count" id="count"></div>
    <div class="tablebox compact"><table>
      <thead><tr>${p.cols.map(c=>`<th scope="col">${c[1]}</th>`).join('')}<th scope="col"><span style="position:absolute;left:-9999px">Open record</span></th></tr></thead>
      <tbody id="rows"></tbody>
    </table></div></div>
    ${dcPhoto(key)}
  </div></section>`;
  shell(key, hero, main);
  let cascadeFilter = null;
  const tbody = document.getElementById('rows'), count = document.getElementById('count'), box = document.getElementById('results');
  function show(list){
    box.hidden = !list; if(!list) return;
    count.textContent = `${list.length} of ${rows.length} records`;
    const page = list.slice(0, 400);
    tbody.innerHTML = page.length ? page.map(r => `<tr data-id="${esc(r.id)}" tabindex="0">${p.cols.map(c=>`<td data-label="${c[1]}"><span class="cv">${cell(r,c[0],key)}</span></td>`).join('')}<td class="go"><span>Open</span></td></tr>`).join('')
      : `<tr><td class="empty" colspan="${p.cols.length+1}">No records match. Check the details entered or clear the search.</td></tr>`;
  }
  const casc = () => { const c = document.getElementById('c1'); return Boolean(c && c.value); };
  const run = wireFinder('find', fields, rows, show, casc, r => !cascadeFilter || cascadeFilter(r));
  if(key === 'keys') cascadeFilter = wireCascade(run);
  tbody.addEventListener('click', e => { const tr = e.target.closest('tr[data-id]'); if(tr && !e.target.closest('a')) location.href = recUrl(tr.dataset.id); });
  tbody.addEventListener('keydown', e => { const tr = e.target.closest('tr[data-id]'); if(tr && (e.key==='Enter' || e.key===' ')){ e.preventDefault(); location.href = recUrl(tr.dataset.id); } });
  run();
}

/* ---------- Staff credentials (back office) ----------
   Authorisations, training and identification for APs, SAPs and CPs. The registers carry only what is
   needed on shift; credentials are kept here. */
function staffPage(){
  const people = [...DATA.ap.map(a => ({...a, kind:'ap'})), ...DATA.cp.map(c => ({...c, kind:'cp'}))];
  const fields = [['Name','',r => r.name],['Company','',r => r.company],['AP number or green lock','e.g. CP07',r => r.id],['ID06 card','',r => r.id06]];
  const hero = pageHero(crumbs('<span>Staff credentials</span>'), 'Back office', 'Staff credentials', 'Authorisations, training and identification for authorised persons and competent persons.');
  const main = `<section class="block"><div class="wrap">
    ${finderHtml('find', fields, [...new Set(people.map(r => r.status))], people.length, 'staff credentials', people)}
    <div id="results" hidden><div class="count" id="count"></div><div class="cred-list" id="rows"></div></div>
    ${dcPhoto('staff')}
  </div></section>`;
  shell('staff', hero, main);
  const box = document.getElementById('results'), list = document.getElementById('rows'), count = document.getElementById('count');
  const row = (k, v) => `<div><dt>${k}</dt><dd>${v || '—'}</dd></div>`;
  wireFinder('find', fields, people, found => {
    box.hidden = !found; if(!found) return;
    count.textContent = `${found.length} of ${people.length} records`;
    list.innerHTML = found.length ? found.slice(0, 200).map(r => `<article class="cred">
      <header><span class="avatar md">${avatar(r.id)}</span>${IS_SAP || r.id === ME.id ? `<button type="button" class="photo-btn" data-photo="${esc(r.id)}">${photoOf(r.id) ? 'Change photo' : 'Add photo'}</button>` : ''}<div><a class="plink" href="${recUrl(r.id)}">${esc(r.name)}</a><span>${r.kind === 'cp' ? `Competent person ${pill(r.id)}` : `${esc(r.role)} <span class="mono">${esc(r.id)}</span>`}</span></div>${chip(r.status)}</header>
      <dl>${row('Company', esc(r.company))}${row('ID06 card', mono(r.id06))}${row('Authorised for', esc(r.kind === 'cp' ? r.scope : `${r.auth || ''}${r.voltage ? `, ${r.voltage}` : ''}`))}
        ${r.kind === 'cp' ? row('Training completed', mono(r.trained)) : row('Authorisation date', mono(r.authDate))}${row('Authorised by', esc(r.authBy))}${row('Authorised until', mono(r.expiry))}
        ${r.kind === 'ap' ? row('Cabinet 4 key', esc(r.cab4 || 'Personal copy, signed for')) : ''}${row('Phone', r.phone ? mono(r.phone) : '<span class="missing-contact">Not recorded</span>')}${row('Email', r.email ? mono(r.email) : '<span class="missing-contact">Not recorded</span>')}</dl></article>`).join('')
      : '<p class="empty-box">No records match. Check the details entered or clear the search.</p>';
    list.querySelectorAll('[data-photo]').forEach(b => wirePhoto(b, b.dataset.photo));
  })();
}

/* ---------- Contact cards ---------- */
function personCard(c, kind, withButton = true){
  const tel = String(c.phone||'').replace(/[^+\d]/g,'');
  const line = (label, val, href) => val ? `<a href="${href}"><span>${label}</span><b class="mono">${esc(val)}</b></a>` : `<a aria-disabled="true"><span>${label}</span><b class="missing-contact">Not recorded</b></a>`;
  return `<div class="cpc-head"><div><div class="cpc-role">${kind === 'cp' ? 'CP' : esc(c.role)} · ${kind === 'cp' ? pill(c.id) : `<span class="mono">${esc(c.id)}</span>`}</div><b>${esc(c.name)}</b><span>${esc(c.company)}</span></div>${chip(c.status)}</div>
    <div class="cpc-lines">${line('Phone', c.phone, `tel:${tel}`)}${line('Email', c.email, `mailto:${esc(c.email)}`)}</div>
    ${withButton ? `<a class="btn primary small" href="${recUrl(c.id)}">Open ${kind === 'cp' ? 'CP' : 'AP'} details ${I.arrow}</a>` : ''}`;
}
const cpPanel = (id, label) => { const c = cpById(id); return c ? `<div class="panel cppanel"><h3>${label}</h3>${personCard(c,'cp')}</div>` : ''; };

/* ---------- Record pages ---------- */
function record(){
  const qs = new URLSearchParams(location.search), id = qs.get('id'), hit = find(id);
  if(!hit){ shell('', pageHero(crumbs(), 'Record', 'Record not found', `No record matches “${esc(id || '')}”. Open a tracker and select a line.`), ''); return; }
  const {set, r} = hit, p = PAGES[set];
  let body = '', side = '', title = '';
  if(set === 'keys'){
    const m = r.meta || {};
    const where = m.g === 'UMS' ? `${m.ums} › ${m.sw} ${m.swname} › ${m.kind}` : m.g === 'UPM' ? `Colo ${m.colo} › ${m.cell} › UPM ${m.upm} › ${m.sw} › ${m.kind}` : `${r.sld} › ${r.board}`;
    title = `${r.board} · ${r.point}`;
    body = fields([['Lock no.',pill(r.id)],['System',sys(r.sys)],['Lock colour',r.sys==='HV'?'Blue':'Yellow'],['Cabinet hook',mono(r.hook)],['Equipment',esc(where),1],['Point of isolation',esc(r.point),1],['Drawing',`<a class="plink" href="${U('lv-schematic.html')}?lock=${esc(r.id)}">${esc(r.sld)} · view on drawing →</a>`,1],['Condition',esc(r.cond)]]);
    const tag = r.doc ? `<div class="hooktag"><b>KEY-OUT TAG · HOOK ${esc(r.hook)}</b><div><span>Lock / key</span>${pill(r.id)}</div><div><span>Status</span><span>${esc(r.status.toUpperCase())}</span></div><div><span>Lockout box</span>${r.box ? pill(r.box) : '—'}</div><div><span>Document</span><span class="mono">${esc(r.doc)}</span></div></div>`
      : r.status === 'Out of service' ? '<p>Lock withdrawn from service; see condition.</p>' : `<p>Key is on hook <span class="mono">${esc(r.hook)}</span>.</p>`;
    side = `<div class="panel"><h3>Hook ${esc(r.hook)}</h3>${tag}</div><div class="panel"><h3>Linked records</h3>${linkList([r.doc, r.box].filter(Boolean))}</div>${r.doc ? logPanel(r.doc) : ''}`;
  }
  if(set === 'info'){
    title = r.doc ? `Serving ${r.doc}` : 'Lockout box';
    body = fields([['Lockout box',pill(r.id)],['Red box lock and key',`${pill(r.id)} · ${r.status==='In use' ? 'fitted to the box' : r.status==='Out of service' ? 'withdrawn with the box' : 'stored with the box in its bay'}`],['Cabinet 3 bay',mono(r.bay)],['Safety document',link(r.doc)],['Issued',mono(r.issued)],['Box lock key',r.status==='In use' ? `Cabinet 4, hook ${esc('C4-' + r.id.slice(2))}` : `With the box, bay ${esc(r.bay)}`],['Isolation keys inside',r.keys.length ? linkList(r.keys) : '',1],['Green CP locks on the box',r.plocks.length ? linkList(r.plocks) : '',1]]);
    side = `<div class="panel"><h3>Red box lock ${esc(r.id)}</h3><div class="boxtag"><b class="lockpill lb">${esc(r.id)}</b><span>Box, red box lock and its key all carry the same number.</span></div></div>
      <div class="panel"><h3>Box can be opened when</h3><p>${r.plocks.length ? `All ${r.plocks.length} green CP locks have been removed by their holders, then the AP unlocks red box lock ${esc(r.id)}.` : r.status === 'Out of service' ? esc(LB_OUT_OF_SERVICE[r.id]) : 'Box is empty and free to use.'}</p></div>${r.doc ? logPanel(r.doc) : ''}`;
  }
  if(DOC_SETS.includes(set)){
    title = set === 'loa' ? r.area : r.work;
    const facts = [set === 'loa' ? '' : `Box ${r.box ? link(r.box) : '—'}`, `${set === 'loa' ? 'Recipient' : 'CP'} ${cpLink(recipientId(r))}`, r.request ? `Request ${reqLink(r.request)}` : '', r.xref ? `Cross-ref ${link(r.xref)}` : ''].filter(Boolean);
    body = `<p class="doc-facts">${facts.join('<span>·</span>')}</p>${docActions(r, set)}<div class="doc-tools">${a4Button()}${STAFF && r.status !== 'Cancelled' ? '<button type="button" class="btn ghost small" id="langOpen">Language assistance</button>' : ''}<a class="btn ghost small" href="${U('firstaid.html')}">First aid</a></div>${(r.langSessions || []).length ? `<p class="saved">Language assistance used: ${r.langSessions.map(x => `${esc(x.name)}, ${esc(shortStampFull(x.at))}${x.confirmed ? ', understanding confirmed' : ''}`).join('; ')}.</p>` : ''}${(A4_SHEET = {html:docSheet(r, set), title:`${r.id} · ${DOC_TITLE[set]}`}).html}`;
    side = cpPanel(recipientId(r), set === 'loa' ? 'Recipient' : 'Competent person') + logPanel(r.id);
  }
  if(set === 'cp'){
    title = r.name;
    const docs = allDocs().filter(d => recipientId(d) === r.id || (d.plocks||[]).includes(r.id));
    const live = docs.filter(d => d.status === 'Live'), boxes = cpLockBoxes(r.id);
    body = fields([['Name',esc(r.name)],['Green personal lock',pill(r.id)],['Company',esc(r.company)],['Status',chip(r.status)],['Credentials',`<a class="plink txt" href="${U('staff.html')}?q=${encodeURIComponent(r.name)}">View in the staff credentials back office</a>`,1]]);
    side = `<div class="panel cppanel"><h3>Contact</h3>${personCard(r,'cp',false)}</div>
      <div class="panel"><h3>Green lock ${esc(r.id)} now</h3>${boxes.length > 1 ? `<p class="errors"><b>Record conflict:</b> one lock recorded on ${boxes.map(b => link(b.id)).join(', ')}. Check physically.</p>` : boxes.length ? `<p>On lockout box ${link(boxes[0].id)} for ${link(boxes[0].doc)}.</p>` : '<p>Free: with the CP, not on any box.</p>'}</div>
      <div class="panel"><h3>Live documents</h3>${live.length ? linkList(live.map(d => d.id)) : '<p>None</p>'}</div>
      <div class="panel"><h3>Document history</h3>${docs.length ? linkList(docs.map(d => d.id)) : '<p>None recorded</p>'}</div>`;
  }
  if(set === 'ap'){
    title = r.name;
    const docs = allDocs().filter(d => d.ap === r.id || d.cancelledBy === r.id);
    body = fields([['AP no.',mono(r.id)],['Name',esc(r.name)],['Role',esc(r.role)],['Company',esc(r.company)],['Status',chip(r.status)],['Credentials',`<a class="plink txt" href="${U('staff.html')}?q=${encodeURIComponent(r.name)}">View in the staff credentials back office</a>`,1]]);
    side = `<div class="panel cppanel"><h3>Contact</h3>${personCard(r,'ap',false)}</div><div class="panel"><h3>Documents issued or cancelled</h3>${docs.length ? linkList(docs.map(d => d.id)) : '<p>None recorded</p>'}</div>`;
  }
  document.title = `${r.id} · Controllink by Powertec`;
  const hero = `<section class="hero"><span class="orb" aria-hidden="true"></span><div class="wrap">
    <nav class="crumbs"><a href="${U('index.html')}">Home</a><span>/</span><a href="${U(p.file)}">${p.title}</a><span>/</span><span>${esc(r.id)}</span></nav>
    <div class="rec-head"><div><div class="rec-id">${esc(r.id)}${r.local ? ' · issued on this device' : ''}</div><h1 style="font-size:clamp(28px,4.4vw,46px)">${esc(title)}</h1></div>${r.status ? chip(r.status) : ''}</div>
    ${qs.get('created') ? `<p class="saved">${esc(r.id)} prepared and saved on this device. ${set !== 'loa' ? 'Its keys are recorded as with the AP and its lockout box is reserved. ' : ''}It is issued from this page.</p>` : ''}${qs.get('issued') ? `<p class="saved">${esc(r.id)} issued and receipt signed.</p>` : ''}
    ${qs.get('cancelled') ? `<p class="saved">${esc(r.id)} cancelled. Its keys are back on their hooks, ${esc(r.box || 'no box')} is free and every green CP lock is released.</p>` : ''}
  </div></section>`;
  const main = `<section class="block"><div class="wrap"><div class="rec-grid"><div>${body}</div><aside class="side">${side}</aside></div>
    <a class="back" href="${U(p.file)}">← Back to ${p.title}</a></div></section>`;
  shell(set, hero, main);
  if(DOC_SETS.includes(set)) wireDocActions(r, set);
}


/* ---------- Drawings with live lock circles ---------- */
function drawingHTML(dw, o = {}){
  const D = DRAWINGS[dw];
  const circles = DATA.keys.filter(k => k.dw === dw).map(k => {
    const used = !!k.doc, oos = k.status === 'Out of service';
    const cls = ['lk', k.sys === 'HV' ? 'hv' : 'lv', used ? 'used' : '', oos ? 'oos' : '', o.picked && o.picked.has(k.id) ? 'picked' : '', o.focus && `${k.dw}|${k.board}` === o.focus ? 'focus' : '', o.sys && !o.sys.includes(k.sys) ? 'off' : '', o.highlight === k.id ? 'hl' : '', o.sugg && o.sugg.has(k.id) ? 'sugg' : ''].join(' ');
    const t = `${k.id} · ${k.board} · ${k.point}${used ? ` · in use on ${k.doc}` : oos ? ' · out of service' : ''}`;
    return `<button type="button" class="${cls}" data-lock="${k.id}" style="left:${(k.x / D.w * 100).toFixed(3)}%;top:${(k.y / D.h * 100).toFixed(3)}%" title="${esc(t)}" aria-label="${esc(t)}">${k.n}</button>`;
  }).join('');
  return `<div class="dwgscroll"><div class="dwgbox" data-dw="${dw}" style="--dw:${D.view}px;--r:${D.r};aspect-ratio:${D.w}/${D.h}"><img src="${D.img}" alt="${esc(D.title)}" draggable="false">${o.overlay || ''}${circles}</div></div>`;
}
/* Two-finger pinch (and ctrl + wheel or trackpad pinch on a computer) to enlarge or reduce a drawing,
   keeping the point between the fingers in place. Lock circles scale with the drawing. */
function wireZoom(sc, box){
  if(!sc || !box) return;
  const D = DRAWINGS[box.dataset.dw];
  const minW = () => sc.clientWidth, maxW = () => Math.max(D.view * 3, sc.clientWidth * 5);
  const setW = (w, cx, cy) => {
    const old = box.offsetWidth; w = Math.min(maxW(), Math.max(minW(), w)); if(Math.abs(w - old) < 0.5) return;
    const br = box.getBoundingClientRect(), sr = sc.getBoundingClientRect(), k = w / old;
    const px = cx + sr.left - br.left, py = cy + sr.top - br.top;
    box.style.width = w + 'px';
    sc.scrollLeft += px * (k - 1); sc.scrollTop += py * (k - 1);
  };
  let start = null;
  const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  const mid = t => { const r = sc.getBoundingClientRect(); return [(t[0].clientX + t[1].clientX) / 2 - r.left, (t[0].clientY + t[1].clientY) / 2 - r.top]; };
  sc.addEventListener('touchstart', e => { if(e.touches.length === 2){ start = {d:dist(e.touches) || 1, w:box.offsetWidth}; e.preventDefault(); } }, {passive:false});
  sc.addEventListener('touchmove', e => { if(start && e.touches.length === 2){ e.preventDefault(); const [cx, cy] = mid(e.touches); setW(start.w * dist(e.touches) / start.d, cx, cy); } }, {passive:false});
  sc.addEventListener('touchend', e => { if(e.touches.length < 2) start = null; });
  sc.addEventListener('wheel', e => { if(!e.ctrlKey) return; e.preventDefault(); const r = sc.getBoundingClientRect(); setW(box.offsetWidth * Math.exp(-e.deltaY * 0.01), e.clientX - r.left, e.clientY - r.top); }, {passive:false});
  const bar = document.createElement('div'); bar.className = 'zoombar';
  bar.innerHTML = '<span>Pinch with two fingers to zoom</span><button type="button" data-z="out" aria-label="Reduce">−</button><button type="button" data-z="fit">Fit</button><button type="button" data-z="in" aria-label="Enlarge">+</button>';
  sc.parentElement.insertBefore(bar, sc);
  bar.addEventListener('click', ev => { const z = ev.target.dataset.z; if(!z) return; setW(z === 'fit' ? minW() : box.offsetWidth * (z === 'in' ? 1.4 : 1 / 1.4), sc.clientWidth / 2, sc.clientHeight / 2); });
}
function scrollToLocks(sc, box, ids){
  const pts = DATA.keys.filter(k => ids.includes(k.id)); if(!pts.length) return;
  const D = DRAWINGS[pts[0].dw];
  const cx = pts.reduce((a,k) => a + k.x, 0) / pts.length / D.w * box.offsetWidth;
  const cy = pts.reduce((a,k) => a + k.y, 0) / pts.length / D.h * box.offsetHeight;
  sc.scrollLeft = Math.max(0, cx - sc.clientWidth / 2);
  const top = box.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop;
  sc.scrollTop = Math.max(0, top + cy - sc.clientHeight / 2);
}
/* ---------- Sections of apparatus and their potential infeeds ----------
   Each section (a cable, busbar, switchboard or transformer) is bounded by switches. Every bounding switch is a
   potential infeed: its isolation lock is a point of isolation to assess and its earth switch a possible circuit
   main earth. Shapes are drawn in drawing pixels and used to find the section nearest a tap. */
let NET = null;
const LV_BACKFEED = 'The LV side of this transformer can back-feed it. Assess the LV incomer on the LV drawing.';
function netSections(){
  if(NET) return NET;
  const K = DATA.keys, out = [], add = o => out.push({note:'', ...o});
  const sw = (board, code) => {
    const ks = K.filter(k => k.board === board && k.meta && k.meta.sw === code), iso = ks.find(k => !isEarth(k.id)), earth = ks.find(k => isEarth(k.id));
    if(!iso) return null;
    return {iso:iso.id, earth:earth ? earth.id : '', x:iso.x, y:iso.y, short:iso.meta.g === 'UPM' ? `UPM ${iso.meta.upm} ${code}` : `${board} ${code}`};
  };
  const umsOn = dw => [...new Set(K.filter(k => k.dw === dw && k.meta && k.meta.g === 'UMS').map(k => k.board))];
  umsOn('hvring').forEach(b => {
    const ks = K.filter(k => k.board === b && !isEarth(k.id)), sws = [...new Set(ks.map(k => k.meta.sw))].map(c => sw(b, c)).filter(Boolean);
    const side = ks[0].x < 1280 ? -80 : 80, pts = ks.map(k => [k.x, k.y]).sort((p, q) => p[1] - q[1]);
    add({id:`bus:${b}`, name:`${b} switchboard busbar`, eq:b, sw:sws, shapes:{hvring:[pts, pts.map(p => [p[0] + side, p[1]])]}});
    ['VCB01','VCB02'].forEach(c => { const s = sw(b, c); if(!s) return; const d = side < 0 ? 1 : -1;
      add({id:`cab:${b}-${c}`, name:`${b} ${c} incoming supply cable`, eq:b, sw:[s], shapes:{hvring:[[[s.x + d * 20, s.y + 27], [s.x + d * 210, s.y + 27]]]}, note:'The other end of this cable is not on this drawing. Confirm the isolation at the supply end.'}); });
  });
  umsOn('hvxfm').forEach(b => {
    const ks = K.filter(k => k.board === b && !isEarth(k.id)), sws = [...new Set(ks.map(k => k.meta.sw))].map(c => sw(b, c)).filter(Boolean);
    const xs = ks.map(k => k.x), y = b === 'UMS03' ? 330 : 880;
    add({id:`bus:${b}`, name:`${b} switchboard busbar`, eq:b, sw:sws, shapes:{hvxfm:[[[Math.min(...xs), y], [Math.max(...xs) + 26, y]], ...ks.map(k => [[k.x, k.y]])]}});
  });
  [1,2,3,4,5].forEach(c => {
    const fcb = (b, s) => { const k = K.find(x => x.board === b && x.meta && x.meta.swname === `FCB Colo ${c} ring, side ${s}`); return k ? sw(b, k.meta.sw) : null; };
    const upms = [...new Set(K.filter(k => k.meta && k.meta.g === 'UPM' && k.meta.colo === c).map(k => k.board))].sort((a, b) => sw(a,'MCS1').x - sw(b,'MCS1').x);
    const ends = [fcb('UMS01','A'), ...upms.flatMap(u => [sw(u,'MCS1'), sw(u,'MCS2')]), fcb('UMS02','B')];
    for(let i = 0; i + 1 < ends.length; i += 2){ const p = ends[i], q = ends[i+1]; if(!p || !q) continue;
      add({id:`ring:${c}:${i/2}`, name:`Colo ${c} ring cable, ${p.short} to ${q.short}`, eq:`RING${c}`, sw:[p, q], shapes:{hvring:[[[p.x, p.y + 28], [q.x, q.y + 28]]]}}); }
    upms.forEach(u => {
      const m1 = sw(u,'MCS1'), m2 = sw(u,'MCS2'), v = sw(u,'VCB'), code = K.find(k => k.board === u).meta.upm;
      add({id:`upm:${code}`, name:`${u} switchgear`, eq:`UPM-${code}`, sw:[m1, m2, v].filter(Boolean), shapes:{hvring:[[[m1.x, m1.y + 28], [m2.x, m2.y + 28]], [[v.x + 30, m1.y + 28], [v.x + 30, v.y]]]}});
      add({id:`xfm01:${code}`, name:`${u.replace(/ UPM$/, '')} XFM01 transformer`, eq:`XFM01-${code}`, sw:[v], shapes:{hvring:[[[v.x + 30, v.y + 30], [v.x + 30, v.y + 70]]]}, note:LV_BACKFEED});
    });
  });
  const f1 = sw('UMS02','VCB08'), t1 = sw('UMS03','VCB01');
  if(f1 && t1) add({id:'cab:UMS02-UMS03', name:'Cable UMS02 VCB08 to UMS03 VCB01', eq:'UMS03', sw:[f1, t1], shapes:{hvring:[[[f1.x - 20, f1.y + 27], [f1.x - 200, f1.y + 27]]], hvxfm:[[[t1.x + 26, t1.y], [1000, 170], [390, 170]]]}});
  const f2 = sw('UMS02','VCB09'), t2 = sw('UMS11','VCB02');
  if(f2 && t2) add({id:'cab:UMS02-UMS11', name:'Loop feeder UMS02 VCB09 to UMS11 VCB02', eq:'UMS11', sw:[f2, t2], shapes:{hvring:[[[f2.x - 20, f2.y + 27], [f2.x - 200, f2.y + 27]]], hvxfm:[[[90, 230], [90, 610], [t2.x + 22, 610], [t2.x + 22, t2.y]]]}});
  [1,2,3,4].forEach(n => { const f = sw('UMS03', `VCB0${n + 1}`), t = sw(`UMS1${n}`, 'VCB01'), y = 560 + 14 * (n - 1); if(!f || !t) return;
    add({id:`cab:UMS03-UMS1${n}`, name:`Cable UMS03 VCB0${n + 1} to UMS1${n} VCB01`, eq:`UMS1${n}`, sw:[f, t], shapes:{hvxfm:[[[f.x + 26, f.y + 10], [f.x + 26, y], [t.x + 22, y], [t.x + 22, t.y]]]}}); });
  [1,2,3].forEach(n => { const f = sw(`UMS1${n}`, 'VCB03'), t = sw(`UMS1${n + 1}`, 'VCB02'); if(!f || !t) return;
    add({id:`cab:UMS1${n}-UMS1${n + 1}`, name:`Loop cable UMS1${n} VCB03 to UMS1${n + 1} VCB02`, eq:`UMS1${n + 1}`, sw:[f, t], shapes:{hvxfm:[[[f.x + 22, f.y], [f.x + 22, 640], [t.x + 22, 640], [t.x + 22, t.y]]]}}); });
  K.filter(k => k.dw === 'hvxfm' && k.meta && /^FCB Colo \d cell \d XFM02$/.test(k.meta.swname || '') && !isEarth(k.id)).forEach(k => {
    const [, c, n] = k.meta.swname.match(/Colo (\d) cell (\d)/), s = sw(k.board, k.meta.sw);
    add({id:`xfm02:C${c}-${n}`, name:`Colo ${c} · Cell ${n} XFM02 transformer`, eq:`XFM02-C${c}-${n}`, sw:[s], shapes:{hvxfm:[[[s.x + 22, s.y + 40], [s.x + 22, s.y + 130]]]}, note:LV_BACKFEED});
  });
  const boards = new Map();
  K.filter(k => k.sys === 'LV' || (k.meta && k.meta.g === 'IMP')).forEach(k => { const key = `${k.dw}|${k.board}`; if(!boards.has(key)) boards.set(key, []); boards.get(key).push(k); });
  boards.forEach((ks, key) => {
    const iso = ks.filter(k => !isEarth(k.id)), earth = ks.filter(k => isEarth(k.id));
    add({id:`brd:${key}`, name:`${ks[0].board}`, eq:EQUIP.has(`LV|${key}`) ? `LV|${key}` : '', sw:[...iso.map(k => ({iso:k.id, earth:'', x:k.x, y:k.y})), ...earth.map(k => ({iso:'', earth:k.id, x:k.x, y:k.y}))],
      shapes:{[ks[0].dw]:ks.map(k => [[k.x, k.y]])}, note:'The connections on this drawing are not mapped, so every switch on this board is shown as a possible infeed. Confirm which apply.'});
  });
  NET = out; return out;
}
const secById = id => netSections().find(s => s.id === id);
function zoneLocks(ids){
  const poi = [], cme = [];
  (ids || []).map(secById).filter(Boolean).forEach(s => s.sw.forEach(w => { if(w.iso && !poi.includes(w.iso)) poi.push(w.iso); if(w.earth && !cme.includes(w.earth)) cme.push(w.earth); }));
  return {poi, cme};
}
function nearestSection(dw, x, y){
  const seg = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy; let t = l ? ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
  let best = null;
  netSections().forEach(s => (s.shapes[dw] || []).forEach(pl => {
    const d = pl.length === 1 ? Math.hypot(x - pl[0][0], y - pl[0][1]) : Math.min(...pl.slice(1).map((b, i) => seg([x, y], pl[i], b)));
    if(!best || d < best.d) best = {s, d};
  }));
  return best && best.d <= DRAWINGS[dw].w * 0.045 ? best.s : null;
}
const zoneSvg = (dw, ids) => { const D = DRAWINGS[dw];
  return `<svg class="zone-ov" viewBox="0 0 ${D.w} ${D.h}" preserveAspectRatio="none" aria-hidden="true">${(ids || []).map(secById).filter(Boolean).flatMap(s => (s.shapes[dw] || []).map(pl => pl.length === 1 ? `<circle cx="${pl[0][0]}" cy="${pl[0][1]}" r="${D.w * 0.016}"/>` : `<polyline points="${pl.map(p => p.join(',')).join(' ')}"/>`)).join('')}</svg>`; };
const lockLine = id => { const k = find(id); if(!k) return esc(id); const r = k.r; return `${pill(id)} <span>${esc(r.board)} · ${esc(r.point)}</span>${r.doc ? ` <span class="zone-use">In use on ${link(r.doc)}</span>` : r.status === 'Out of service' ? ' <span class="zone-use">Out of service</span>' : ''}`; };
function zoneSummary(ids){
  const z = zoneLocks(ids), secs = (ids || []).map(secById).filter(Boolean);
  if(!secs.length) return '<p class="hint">Nothing selected yet.</p>';
  return `<ul class="zone-secs">${secs.map(s => `<li><b>${esc(s.name)}</b>${s.note ? `<small>${esc(s.note)}</small>` : ''}</li>`).join('')}</ul>
    <h5 class="zone-h">Potential infeeds: points of isolation to assess (${z.poi.length})</h5><ul class="zone-locks">${z.poi.map(id => `<li>${lockLine(id)}</li>`).join('') || '<li class="hint">None</li>'}</ul>
    ${z.cme.length ? `<h5 class="zone-h">Earth switches at those points: possible circuit main earths (${z.cme.length})</h5><ul class="zone-locks">${z.cme.map(id => `<li>${lockLine(id)}</li>`).join('')}</ul>` : ''}`;
}
/* The drawing selector. sel is an array of section ids, changed in place. Without onChange it is read only. */
function zoneWidget(el, sel, onChange){
  const used = [...new Set(sel.map(secById).filter(Boolean).flatMap(s => Object.keys(s.shapes)))];
  const dws = onChange ? Object.keys(DRAWINGS) : used;
  if(!dws.length){ el.innerHTML = '<p class="hint">No location was selected on a drawing.</p>'; return; }
  let dw = used[0] || dws[0];
  el.innerHTML = `<div class="zone">${dws.length > 1 ? `<label class="f"><span>Drawing</span><select class="zone-pick">${dws.map(d => `<option value="${d}">${esc(DRAWINGS[d].title)}</option>`).join('')}</select></label>` : `<p class="zone-title">${esc(DRAWINGS[dw].title)}</p>`}
    ${onChange ? '<p class="hint zone-help">Tap the cable, busbar, switchboard or transformer where the work is. Tap it again to remove it. Every switch that could feed it is ringed in orange.</p>' : ''}
    <div class="zone-dw"></div><div class="zone-toast" hidden></div><div class="zone-sum"></div></div>`;
  const host = el.querySelector('.zone-dw'), sum = el.querySelector('.zone-sum'), toastEl = el.querySelector('.zone-toast');
  let tt;
  const say = m => { toastEl.innerHTML = m; toastEl.hidden = false; clearTimeout(tt); tt = setTimeout(() => { toastEl.hidden = true; }, 5000); };
  function paint(){
    const box = host.querySelector('.dwgbox'), z = zoneLocks(sel);
    box.querySelector('.zone-ov').outerHTML = zoneSvg(dw, sel);
    box.querySelectorAll('.lk').forEach(b => { b.classList.toggle('infeed', z.poi.includes(b.dataset.lock)); b.classList.toggle('cmehl', z.cme.includes(b.dataset.lock)); });
    sum.innerHTML = zoneSummary(sel);
  }
  function draw(){
    host.innerHTML = drawingHTML(dw, {overlay:zoneSvg(dw, sel)});
    const box = host.querySelector('.dwgbox'); wireZoom(box.parentElement, box);
    const z = zoneLocks(sel), here = DATA.keys.filter(k => k.dw === dw && (z.poi.includes(k.id) || z.cme.includes(k.id))).map(k => k.id);
    if(here.length) requestAnimationFrame(() => scrollToLocks(box.parentElement, box, here));
    if(onChange) box.addEventListener('click', e => {
      const r = box.getBoundingClientRect(), D = DRAWINGS[dw], x = (e.clientX - r.left) / r.width * D.w, y = (e.clientY - r.top) / r.height * D.h;
      const s = nearestSection(dw, x, y);
      if(!s){ say('Nothing found there. Tap on the line, busbar or transformer itself, or zoom in.'); return; }
      const i = sel.indexOf(s.id);
      if(i > -1){ sel.splice(i, 1); say(`Removed: ${esc(s.name)}`); } else { sel.push(s.id); say(`Selected: <b>${esc(s.name)}</b>`); }
      paint(); onChange(s, i === -1);
    });
    paint();
  }
  const pick = el.querySelector('.zone-pick');
  if(pick){ pick.value = dw; pick.addEventListener('change', () => { dw = pick.value; draw(); }); }
  draw();
}
/* ---------- A4 view: the document exactly as it prints ---------- */
/* ---------- Language assistance ----------
   Translates the safety document into the recipient's language and lets the recipient and the AP speak to each
   other through the phone. English stays the legal document; the translation is an aid. Demonstration: text is
   machine translated by the free MyMemory service, which is called straight from the browser. Set TR_EMAIL to an
   email address to raise its daily allowance from about 5,000 to 50,000 characters. The live system would use a
   paid service through Powertec's own server, with checked translations of the standard wording. */
const TR_EMAIL = '';
const LANGS = [
  ['pl','Polish','Polski','pl-PL'],['ro','Romanian','Română','ro-RO'],['lt','Lithuanian','Lietuvių','lt-LT'],['lv','Latvian','Latviešu','lv-LV'],
  ['et','Estonian','Eesti','et-EE'],['bg','Bulgarian','Български','bg-BG'],['cs','Czech','Čeština','cs-CZ'],['sk','Slovak','Slovenčina','sk-SK'],
  ['hu','Hungarian','Magyar','hu-HU'],['hr','Croatian','Hrvatski','hr-HR'],['sr','Serbian','Српски','sr-RS'],['sl','Slovenian','Slovenščina','sl-SI'],
  ['uk','Ukrainian','Українська','uk-UA'],['ru','Russian','Русский','ru-RU'],['el','Greek','Ελληνικά','el-GR'],['tr','Turkish','Türkçe','tr-TR'],
  ['pt','Portuguese','Português','pt-PT'],['es','Spanish','Español','es-ES'],['it','Italian','Italiano','it-IT'],['fr','French','Français','fr-FR'],
  ['de','German','Deutsch','de-DE'],['nl','Dutch','Nederlands','nl-NL'],['sv','Swedish','Svenska','sv-SE'],['da','Danish','Dansk','da-DK'],
  ['no','Norwegian','Norsk','nb-NO'],['fi','Finnish','Suomi','fi-FI'],['ga','Irish','Gaeilge','ga-IE'],['sq','Albanian','Shqip','sq-AL'],
  ['ar','Arabic','العربية','ar-SA'],['ur','Urdu','اردو','ur-PK'],['hi','Hindi','हिन्दी','hi-IN'],['pa','Punjabi','ਪੰਜਾਬੀ','pa-IN'],
  ['bn','Bengali','বাংলা','bn-IN'],['ta','Tamil','தமிழ்','ta-IN'],['tl','Filipino','Filipino','fil-PH'],['zh-CN','Chinese','中文','zh-CN'],
  ['vi','Vietnamese','Tiếng Việt','vi-VN'],['ne','Nepali','नेपाली','ne-NP'],['fa','Persian','فارسی','fa-IR'],['ps','Pashto','پښتو','ps-AF']];
const RTL = ['ar','ur','fa','ps'];
const langBy = c => LANGS.find(l => l[0] === c);
const TR_KEY = 'ctl-tr-v1';
let TR_CACHE = null;
function trCache(){ if(TR_CACHE) return TR_CACHE; try { TR_CACHE = JSON.parse(localStorage.getItem(TR_KEY) || '{}'); } catch(_){ TR_CACHE = {}; } return TR_CACHE; }
function trSave(){ try { const c = trCache(), k = Object.keys(c); if(k.length > 4000) k.slice(0, k.length - 4000).forEach(x => delete c[x]); localStorage.setItem(TR_KEY, JSON.stringify(c)); } catch(_){} }
const unesc = s => { const t = document.createElement('textarea'); t.innerHTML = s; return t.value; };
function trChunks(text){
  const out = []; let cur = '';
  const enc = s => new TextEncoder().encode(s).length;
  String(text).split(/(?<=[.!?;:])\s+/).forEach(s => {
    if(enc(s) > 450){ s.split(/\s+/).forEach(w => { if(enc(cur + ' ' + w) > 450){ out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; }); return; }
    if(enc(cur + ' ' + s) > 450){ out.push(cur); cur = s; } else cur = cur ? cur + ' ' + s : s;
  });
  if(cur) out.push(cur);
  return out.filter(Boolean);
}
async function translate(text, from, to){
  text = String(text || '').trim(); if(!text || from === to) return text;
  const key = `${from}|${to}|${text}`, c = trCache(); if(c[key]) return c[key];
  const parts = [];
  for(const q of trChunks(text)){
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=${encodeURIComponent(from + '|' + to)}${TR_EMAIL ? `&de=${encodeURIComponent(TR_EMAIL)}` : ''}`;
    let res; try { res = await fetch(url); } catch(_){ throw new Error('No connection to the translation service.'); }
    const d = await res.json().catch(() => ({}));
    if(Number(d.responseStatus) !== 200 || !d.responseData) throw new Error(/LIMIT|QUOTA/i.test(String(d.responseDetails || '')) || Number(d.responseStatus) === 429 ? "Today's free translation allowance has been used up." : (d.responseDetails || 'The translation service did not answer.'));
    parts.push(unesc(d.responseData.translatedText || ''));
  }
  const out = parts.join(' '); c[key] = out; trSave(); return out;
}
async function pool(items, n, fn){ let i = 0; await Promise.all(Array.from({length:Math.min(n, items.length)}, async () => { while(i < items.length){ const k = i++; await fn(items[k], k); } })); }
const SR = () => window.SpeechRecognition || window.webkitSpeechRecognition || null;
function speak(text, bcp){ try { if(!window.speechSynthesis) return false; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = bcp; speechSynthesis.speak(u); return true; } catch(_){ return false; } }
/* Translate the visible text of an element in place, leaving lock numbers, references and signatures alone. */
async function translateEl(root, to, onProgress){
  const skip = el => el.closest('.lockpill, .mono, .sh-no, .sh-signbox, .sh-line b, img, svg, .rref');
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode: n => (/\p{L}{2}/u.test(n.nodeValue) && !skip(n.parentElement)) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT});
  const nodes = []; while(walker.nextNode()) nodes.push(walker.currentNode);
  const uniq = [...new Set(nodes.map(n => n.nodeValue.trim()))];
  const map = {}; let done = 0, failed = null;
  await pool(uniq, 4, async s => { try { map[s] = await translate(s, 'en', to); } catch(e){ failed = failed || e; } onProgress && onProgress(++done, uniq.length); });
  nodes.forEach(n => { const t = map[n.nodeValue.trim()]; if(t) n.nodeValue = n.nodeValue.replace(n.nodeValue.trim(), t); });
  if(failed) throw failed;
}
const CONFIRM_EN = 'I have read this document in my own language. I understand the work, the safe working area, and every precaution. My questions have been answered.';
function langOpen(r, set){
  const ov = document.createElement('div'); ov.className = 'a4ov langov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
  let saved = 'en'; try { saved = sessionStorage.getItem('ctl-lang') || ''; } catch(_){}
  const srOk = Boolean(SR());
  ov.innerHTML = `<div class="a4bar"><b>Language assistance · ${esc(r.id)}</b><span>English remains the legal document</span><button type="button" class="btn ghost small" data-l="chat">Questions ↓</button><button type="button" class="btn ghost small" data-l="close">Back to the document</button></div>
    <div class="lang-wrap">
      <div class="lang-top"><label class="f"><span>Recipient's language</span><select id="lgSel">${opts(LANGS.map(l => [`${l[2]} · ${l[1]}`, l[0]]), 'Select a language')}</select></label>
        <div class="lang-tabs" role="tablist" hidden><button type="button" role="tab" data-tab="tr" aria-selected="true" id="lgTabTr">Translated</button><button type="button" role="tab" data-tab="en" aria-selected="false">English</button></div></div>
      <p class="lang-note">Machine translation, for demonstration. Lock numbers, references and signatures are not translated. In the live system the standard wording uses checked translations.</p>
      <div id="lgStatus" class="lang-status" hidden></div>
      <div class="lang-doc" id="lgDocTr" hidden></div><div class="lang-doc" id="lgDocEn" hidden>${docSheet(r, set)}</div>
      <section class="lang-chat" id="lgChat" hidden>
        <h3>Questions and answers</h3>
        <p class="hint">${srOk ? 'Tap the microphone, speak, then check the words and tap Send. Each message is translated for the other person.' : 'This browser cannot transcribe speech. Use the keyboard microphone to dictate into the box, then tap Send.'}</p>
        <div class="lang-msgs" id="lgMsgs" aria-live="polite"></div>
        <div class="lang-say">
          <div class="lang-side rec"><b id="lgRecName">Recipient</b><textarea id="lgRecTxt" rows="2" placeholder=""></textarea><div class="lang-btns">${srOk ? '<button type="button" class="btn ghost small mic" data-mic="rec" aria-label="Recipient speaks">🎤 Speak</button>' : ''}<button type="button" class="btn primary small" data-send="rec">Send</button></div></div>
          <div class="lang-side ap"><b>${esc(ME.name)} · English</b><textarea id="lgApTxt" rows="2" placeholder="Reply in English"></textarea><div class="lang-btns">${srOk ? '<button type="button" class="btn ghost small mic" data-mic="ap" aria-label="AP speaks">🎤 Speak</button>' : ''}<button type="button" class="btn primary small" data-send="ap">Send</button></div></div>
        </div>
        <div class="lang-confirm"><label class="inline-check"><input type="checkbox" id="lgOk"><span><b id="lgOkTr"></b><small>${esc(CONFIRM_EN)}</small></span></label>
          ${STAFF ? '<button type="button" class="btn primary small" id="lgSave">Save to the document record</button>' : ''}<p class="errors" id="lgErr" hidden></p></div>
      </section>
    </div>`;
  document.body.appendChild(ov); document.body.classList.add('a4-open');
  const $ = id => ov.querySelector('#' + id), msgs = [];
  let lang = null, rec = null;
  const status = (m, bad) => { const s = $('lgStatus'); s.innerHTML = m; s.hidden = !m; s.classList.toggle('bad', Boolean(bad)); };
  const fit = () => ov.querySelectorAll('.lang-doc').forEach(d => d.style.setProperty('--z', Math.min(1, (d.clientWidth - 8) / 794).toFixed(3)));
  window.addEventListener('resize', fit);
  function tab(t){ ov.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === t))); $('lgDocTr').hidden = t !== 'tr'; $('lgDocEn').hidden = t !== 'en'; fit(); }
  async function choose(code){
    lang = langBy(code); if(!lang){ return; }
    try { sessionStorage.setItem('ctl-lang', code); } catch(_){}
    const dir = RTL.includes(code) ? 'rtl' : 'ltr';
    ov.querySelector('.lang-tabs').hidden = false; ov.querySelector('#lgTabTr').textContent = lang[2]; $('lgChat').hidden = false;
    $('lgRecName').textContent = `${personName(recipientId(r)) || 'Recipient'} · ${lang[2]}`;
    const box = $('lgDocTr'); box.innerHTML = docSheet(r, set); box.dir = dir; box.lang = code; tab('tr');
    $('lgRecTxt').dir = dir; $('lgOkTr').dir = dir; $('lgOkTr').textContent = '…';
    status(`Translating into ${esc(lang[2])}…`);
    try {
      await translateEl(box, code, (d, n) => status(`Translating into ${esc(lang[2])}… ${d} of ${n}`));
      status('');
    } catch(e){ status(`${esc(e.message)} Parts not translated are shown in English.`, true); }
    translate(CONFIRM_EN, 'en', code).then(t => { $('lgOkTr').textContent = t; }).catch(() => { $('lgOkTr').textContent = ''; });
  }
  function bubble(m){
    const el = document.createElement('div'); el.className = `lang-msg ${m.who}`;
    const otherBcp = m.who === 'rec' ? 'en-GB' : lang[3];
    el.innerHTML = `<small>${esc(m.who === 'rec' ? $('lgRecName').textContent : ME.name + ' · English')} · ${esc(hhmm(m.at))}</small><p dir="${m.who === 'rec' && RTL.includes(lang[0]) ? 'rtl' : 'ltr'}">${esc(m.orig)}</p><p class="tr" dir="${m.who === 'ap' && RTL.includes(lang[0]) ? 'rtl' : 'ltr'}">${m.tr ? esc(m.tr) : '<i>Translating…</i>'}</p><button type="button" class="btn ghost small" data-say hidden>🔊 Read aloud</button>`;
    $('lgMsgs').appendChild(el); el.scrollIntoView({block:'nearest'});
    return (tr, err) => {
      const p = el.querySelector('.tr');
      if(err){ p.innerHTML = `<span class="bad">${esc(err)}</span>`; return; }
      p.textContent = tr; const b = el.querySelector('[data-say]'); b.hidden = !window.speechSynthesis;
      b.onclick = () => speak(tr, otherBcp);
    };
  }
  async function send(who){
    if(!lang) return;
    const ta = $(who === 'rec' ? 'lgRecTxt' : 'lgApTxt'), text = ta.value.trim(); if(!text) return;
    ta.value = '';
    const m = {who, orig:text, tr:'', lang:who === 'rec' ? lang[0] : 'en', at:stamp()}; msgs.push(m);
    const done = bubble(m);
    try { m.tr = who === 'rec' ? await translate(text, lang[0], 'en') : await translate(text, 'en', lang[0]); done(m.tr); }
    catch(e){ done('', e.message); }
  }
  function listen(who, btn){
    const S = SR(); if(!S || !lang) return;
    if(rec){ try { rec.stop(); } catch(_){} return; }
    const ta = $(who === 'rec' ? 'lgRecTxt' : 'lgApTxt'), base = ta.value ? ta.value.trim() + ' ' : '';
    rec = new S(); rec.lang = who === 'rec' ? lang[3] : 'en-GB'; rec.interimResults = true; rec.continuous = false;
    btn.classList.add('on'); btn.textContent = '● Listening… tap to stop';
    rec.onresult = e => { ta.value = base + [...e.results].map(x => x[0].transcript).join(' '); };
    rec.onerror = e => { status(e.error === 'not-allowed' ? 'Microphone access was refused. Allow it in the browser settings, or use the keyboard microphone.' : e.error === 'no-speech' ? 'Nothing was heard. Tap the microphone and speak again.' : `Speech could not be transcribed (${esc(e.error)}). Use the keyboard microphone instead.`, true); };
    rec.onend = () => { rec = null; btn.classList.remove('on'); btn.textContent = '🎤 Speak'; };
    try { rec.start(); } catch(_){ rec = null; btn.classList.remove('on'); btn.textContent = '🎤 Speak'; }
  }
  ov.addEventListener('click', e => {
    const t = e.target.closest('button'); if(!t) return;
    if(t.dataset.l === 'close'){ try { rec && rec.stop(); speechSynthesis.cancel(); } catch(_){} window.removeEventListener('resize', fit); ov.remove(); document.body.classList.remove('a4-open'); return; }
    if(t.dataset.l === 'chat'){ const c = $('lgChat'); if(!c.hidden) c.scrollIntoView({behavior:'smooth'}); return; }
    if(t.dataset.tab) tab(t.dataset.tab);
    if(t.dataset.send) send(t.dataset.send);
    if(t.dataset.mic) listen(t.dataset.mic, t);
    if(t.id === 'lgSave'){
      const err = $('lgErr'), fail = m => { err.textContent = m; err.hidden = false; };
      if(!lang) return fail('Select the language first.');
      if(!$('lgOk').checked) return fail('The recipient must tick the confirmation first.');
      const now = stamp(), sess = {lang:lang[0], name:lang[1], by:ME.id, at:now, confirmed:true, chat:msgs.map(m => ({who:m.who, orig:m.orig, tr:m.tr, at:m.at}))};
      if(!addEvent({op:'update', id:r.id, at:now, set:{langSessions:[...(r.langSessions || []), sess]}, lines:[`Language assistance in ${lang[1]} by ${ME.name}: ${msgs.length} ${msgs.length === 1 ? 'message' : 'messages'}; ${personName(recipientId(r)) || 'recipient'} confirmed understanding`]})) return fail('This browser is blocking storage, so it could not be saved.');
      location.href = recUrl(r.id) + '&lang=1';
    }
  });
  ov.addEventListener('keydown', e => { if(e.key === 'Enter' && !e.shiftKey && e.target.tagName === 'TEXTAREA'){ e.preventDefault(); send(e.target.id === 'lgRecTxt' ? 'rec' : 'ap'); } });
  $('lgSel').addEventListener('change', e => choose(e.target.value));
  if(saved && langBy(saved)){ $('lgSel').value = saved; choose(saved); }
}
const langSheet = r => (r.langSessions || []).length ? `<h5>Language assistance</h5>${r.langSessions.map(s => `<p class="sh-text">${esc(s.name)} · ${esc(shortStampFull(s.at))} · by ${esc(personName(s.by))}${s.confirmed ? ' · recipient confirmed understanding' : ''}</p>${s.chat.length ? `<ul class="sh-prec">${s.chat.map(m => `<li>${esc(hhmm(m.at))} ${m.who === 'rec' ? 'Recipient' : 'AP'}: ${esc(m.orig)}${m.tr ? ` <i>[${esc(m.tr)}]</i>` : ''}</li>`).join('')}</ul>` : ''}`).join('')}<p class="sh-aid">Machine translation was used as an aid. This English document is the record.</p>` : '';
function a4Open(html, title){
  const ov = document.createElement('div'); ov.className = 'a4ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
  ov.innerHTML = `<div class="a4bar"><b>${esc(title || 'A4 document')}</b><span>A4 portrait, as printed</span><button type="button" class="btn primary small" data-a4="print">Print</button><button type="button" class="btn ghost small" data-a4="close">Back to the app</button></div><div class="a4pages a4">${html}</div>`;
  document.body.appendChild(ov); document.body.classList.add('a4-open');
  const fit = () => { const w = ov.querySelector('.a4pages').clientWidth - 24; ov.style.setProperty('--z', Math.min(1, w / 794).toFixed(3)); };
  fit(); window.addEventListener('resize', fit);
  ov.addEventListener('click', e => { const a = e.target.closest('[data-a4]'); if(!a) return;
    if(a.dataset.a4 === 'print') window.print();
    else { window.removeEventListener('resize', fit); ov.remove(); document.body.classList.remove('a4-open'); } });
}
let A4_SHEET = null;
document.addEventListener('click', e => { if(e.target.closest('[data-a4open]') && A4_SHEET) a4Open(A4_SHEET.html, A4_SHEET.title); });
const a4Button = (label = 'View A4 document') => `<button type="button" class="btn ghost small" data-a4open>${label}</button>`;
function schematic(){
  const hl = (new URLSearchParams(location.search).get('lock') || '').toUpperCase(), hk = DATA.keys.find(k => k.id === hl);
  const hero = pageHero(crumbs('<span>Drawings</span>'), 'Drawings and live lock status', 'Drawings', 'Blue circles are HV safety locks on every isolation point and earth switch. Yellow circles are LV safety locks. Numbers in use on a live or pending document are greyed out and struck through: tap one to open its document, or tap a free number to see the lock.');
  const fig = dw => { const D = DRAWINGS[dw], ks = DATA.keys.filter(k => k.dw === dw), u = ks.filter(k => k.doc).length;
    return `<figure class="dwg" id="dwg-${dw}"><figcaption><div><span class="kicker orange" style="margin:0 0 6px;display:block">${D.kind}</span><h3>${D.title}</h3><p>${ks.length} ${D.sys} locks · ${u} in use</p></div><div class="dwg-count"><span class="lockpill ${D.sys.toLowerCase()}">${ks[0].id} to ${ks[ks.length-1].id}</span></div></figcaption>${drawingHTML(dw, {highlight:hl})}<p class="dwg-hint">Drag or scroll the drawing to move around it.</p></figure>`; };
  const main = `<section class="block"><div class="wrap">
    <div class="plegend static"><span><i class="lk hv mini">1</i>HV lock, free (blue)</span><span><i class="lk lv mini">1</i>LV lock, free (yellow)</span><span><i class="lk hv mini used">1</i>In use: tap to open the document</span><span><i class="lk lv mini oos">1</i>Out of service</span></div>
    <p class="hint" style="margin:10px 0 18px">${DATA.keys.filter(k => k.doc).length} of ${DATA.keys.length} locks are in use.${hk ? ` Showing <b>${hk.id}</b>, ${esc(hk.board)} · ${esc(hk.point)}.` : ''}</p>
    <div class="dwg-jump">${Object.keys(DRAWINGS).map(d => `<a href="#dwg-${d}">${DRAWINGS[d].title}</a>`).join('')}</div>
    <div class="dwgs">${Object.keys(DRAWINGS).map(fig).join('')}</div>
  </div></section>`;
  shell('schematic', hero, main);
  document.querySelectorAll('.dwgbox').forEach(box => wireZoom(box.parentElement, box));
  document.querySelectorAll('.dwgbox').forEach(box => box.addEventListener('click', e => { const b = e.target.closest('.lk'); if(!b) return; const k = DATA.keys.find(x => x.id === b.dataset.lock); location.href = recUrl(k.doc || k.id); }));
  if(hk) requestAnimationFrame(() => { const box = document.querySelector(`.dwgbox[data-dw="${hk.dw}"]`); box.closest('.dwg').scrollIntoView({block:'start'}); scrollToLocks(box.parentElement, box, [hk.id]); });
}
function references(){ location.replace(U('lv-schematic.html')); }

/* ---------- System procedure ---------- */
const STAGES = [
  {k:'programme',name:'Publish the daily programme',who:'Lead SAP or Control Engineer',steps:['Following the morning coordination meeting, enter the agreed power on requests, isolation requests and commissioning activities.','Set a clearance deadline where documents must be cleared beforehand, and state how long the equipment remains restricted.','Publish the programme, and republish it whenever the plan changes.'],site:'The daily programme, clearance deadlines and equipment availability pages are updated for the AP office.',stop:'Until the day\'s programme is published, programme checks are shown as not checked.'},
  {k:'request',name:'Request the document',who:'Contractor',steps:['Submit a document request stating the equipment, the work, the RAMS reference, the proposed recipient and the required times.','Select the equipment from the list so that the programme check can identify it.'],site:'The request is entered in the AP office register with the status New.',stop:'A request does not authorise any work or reserve any equipment.'},
  {k:'review',name:'Review the request',who:'AP or SAP',steps:['Start the review so that the AP office can see who is dealing with the request.','Check the work description, RAMS, equipment and proposed recipient.','Review the programme check and any existing documents on the equipment.','Accept the request for planning, request further information, defer it or decline it.'],site:'The request status is updated. The contractor can see the status and any comments.',stop:'An unresolved programme conflict prevents acceptance. Only the Lead SAP or Control Engineer can record a resolution.'},
  {k:'plan',name:'Plan the isolation',who:'AP and SAP',steps:['Start the safety document from the accepted request. The app drafts it from the request: document type, work, times, recipient, and the points of isolation, circuit main earths and a free lockout box from the drawing selection. HV work uses blue HV locks only; LV work uses yellow LV locks only.','Check every drafted point against the drawing, and remove or add any that are needed. Every HV point of isolation and earth switch has its own blue lock number.','When the document is saved, the app builds the switching programme. An SAP checks it, reorders it if needed, and signs it as verified, or returns it with a reason. The document cannot be issued until it is verified.','In the key tracker, select the UMS, or the colo, cell and UPM, and confirm that every lock is shown as In cabinet.','Confirm that the CP is on the CP register and that their green lock is free.'],site:'The document is saved as Pending issue and its keys are reserved. The switching programme shows as verified, with the SAP\'s name and signature.',stop:'If any lock is not in its cabinet, or the CP\'s green lock is already on another box, stop and resolve the discrepancy.'},
  {k:'draw',name:'Draw the keys and a lockout box',who:'AP',steps:['Remove each key from its numbered hook (Cabinet 1 for HV, Cabinet 2 for LV).','Hang a key-out tag on each empty hook showing the lock number, document number, your name and the time.','Take a free lockout box (LB01 to LB50) with its red box lock of the same number.'],site:'The key tracker shows each key as With AP.',stop:'Every empty hook must carry a tag before you leave the AP office.'},
  {k:'isolate',name:'Isolate, earth and lock',who:'AP',steps:['Carry out the switching programme in sequence.','Open and rack out or lock off each switch, then fit its blue (HV) or yellow (LV) lock.','Prove dead, close the earth switches and fit each earth switch lock.','Post caution and danger notices.'],site:'No records change. The keys remain with the AP.',stop:'If a lock number does not match the switch label or the drawing, stop.'},
  {k:'secure',name:'Secure the keys',who:'AP',steps:['Place every isolation key in the lockout box and count them.','Lock the box with its own red box lock (for example box LB07, lock LB07, key LB07).'],site:'The key tracker shows the keys as In lockout box, and the information tracker shows the box as In use.',stop:'The number of keys must match the switching programme exactly.'},
  {k:'issue',name:'Issue the document',who:'AP and CP',steps:['Raise the HV permit to work, LV permit to work or sanction for test from its accepted request, selecting the locks on the drawing. The programme is checked again at this point.','Brief the CP at the point of work and issue the document.','As the document is issued, the CP and each member of the working party fit their own green CP lock to the box. This forms part of the issue.'],site:'The document is shown as Live, and the CP register shows each green lock on the box.',stop:'No one may work without their own green lock fitted to the box.'},
  {k:'store',name:'Store the box and its key',who:'AP',steps:['Return the locked box to its numbered bay in Cabinet 3.','Open Cabinet 4 with your own signed-for key and place the red box lock key on its numbered hook.'],site:'The box record shows the box in its Cabinet 3 bay and the red box lock key in Cabinet 4.',stop:'Your Cabinet 4 key is issued to you personally. Keep it secure and never lend it.'},
  {k:'work',name:'During the work',who:'CP and working party',steps:['The CP keeps the working party within the limits of the document.','Anyone joining the work fits their own green lock. Anyone leaving removes their own.','No one removes another person\'s lock for any reason.'],site:'The information tracker shows the green locks on the box.',stop:'The box cannot be opened while any green lock remains on it.'},
  {k:'cancel',name:'Cancel and restore',who:'CP, then AP',steps:['The CP signs for cancellation and all green CP locks are removed.','The AP opens Cabinet 4 with their own key, takes the red box lock key, unlocks the box and counts the keys.','Remove the earths and locks and restore the system.','Return every key to its hook and the box to its bay, then record the cancellation on the document, completing each check.'],site:'The keys are shown as In cabinet, the box and green CP locks are released, and the document is shown as Cancelled.',stop:'The tag, the hook and the tracker must agree before the AP leaves the office.'}
];
function procedure(){
  const hero = pageHero(crumbs('<span>System procedure</span>'), 'System procedure', 'Isolation and safety document procedure', 'The procedure followed for every HV permit to work, LV permit to work and sanction for test, from the daily programme through to cancellation.');
  const toc = `<ol class="proc-toc">${STAGES.map(s => `<li><a href="#stage-${s.k}">${esc(s.name)}</a><span>${esc(s.who)}</span></li>`).join('')}</ol>`;
  const sections = STAGES.map((s,i) => `<section class="proc-sec" id="stage-${s.k}"><h3>${i+1}. ${esc(s.name)}</h3><p class="proc-who">Carried out by: <b>${esc(s.who)}</b></p>
    <ol class="proc-steps">${s.steps.map(t => `<li>${esc(t)}</li>`).join('')}</ol>
    <dl class="proc-notes"><div><dt>System record</dt><dd>${esc(s.site)}</dd></div><div class="hold"><dt>Hold point</dt><dd>${esc(s.stop)}</dd></div></dl></section>`).join('');
  const main = `<section class="block"><div class="wrap proc">
    <div class="proc-intro"><div><h2>Contents</h2>${toc}</div>
      <div><h2>Lock identification</h2><ul class="proc-locks"><li><i class="lockpill hv">H-001</i>HV safety lock, blue</li><li><i class="lockpill lv">L-001</i>LV safety lock, yellow</li><li><i class="lockpill lb">LB01</i>Lockout box lock, red</li><li><i class="lockpill cp">CP01</i>CP personal lock, green</li></ul>
        <figure class="photo-band"><img src="dc-switchboard.jpg" alt="LV switchboard in a data hall" loading="lazy"></figure></div></div>
    ${sections}
    <p class="proc-end">End of procedure. Print this page for use in the AP office if required.</p></div></section>`;
  shell('procedure', hero, main);
}

/* ---------- New safety document ---------- */
const OPTIONS = {
  hvWork:['XFM01 maintenance','XFM02 maintenance','Cable termination','Vacuum ring switch maintenance','VCB maintenance','Protection relay replacement','UMS panel maintenance','Earth switch maintenance','Cable fault location'],
  lvWork:['Replace protection relay','Busbar joint inspection and re-torque','Thermographic remedial work','Circuit breaker maintenance','Install additional outgoing way','UPS module replacement','Battery string replacement','Switchgear cleaning and inspection'],
  sftWork:['Insulation resistance test, cable','VLF withstand test, HV cable','Primary injection test','Secondary injection test, protection relay','Continuity test, cable','Contact resistance test, circuit breaker','Load bank test, UPS'],
  sftTest:['Insulation resistance, 500 V DC','Insulation resistance, 1000 V DC','Insulation resistance, 5 kV DC','VLF withstand','Primary current injection','Secondary current injection','Continuity','Contact resistance (ductor)','Load bank'],
  hvLoc:['UMS01','UMS02','UMS03','UMS11','UMS12','UMS13','UMS14',...[1,2,3,4,5].flatMap(c => [1,2,3,4].map(n => `Colo ${c} · Cell ${n}`)),'Colo 1 · Admin'],
  lvLoc:['Data centre electrical room','LV switchroom A','LV switchroom B','UPS room A','UPS room B','Battery room A','Battery room B','Data hall 1','Data hall 2','Mechanical plant room'],
  loaReason:['Live equipment next to the work area','Visual inspection, no contact','Survey, non-electrical','Fire detection works','Cleaning, no contact','Escorted visit'],
  loaBounds:['Barrier and signage at the boundary; no entry beyond','Inspection walkway only; panel and rack doors stay shut','Escorted access only, AP present'],
  duration:[['End of shift (18:00)','eos'],['4 hours',4],['8 hours',8],['12 hours',12],['24 hours',24],['48 hours',48]]
};
function nextId(prefix){
  const yr = new Date().getFullYear(), set = DATA[docSet(prefix)];
  const max = set.map(d => +String(d.id).split('-')[2] || 0).reduce((a,b) => Math.max(a,b), 0);
  return `${prefix}-${yr}-${String(max + 1).padStart(4,'0')}`;
}
function expiryFrom(v){ const d = new Date(); if(v === 'eos'){ d.setHours(18,0,0,0); if(d < new Date()) d.setDate(d.getDate()+1); } else d.setHours(d.getHours() + Number(v)); return stamp(d); }
const TYPES = [['HV permit to work (HV PTW)','HVPTW'],['LV permit to work (LV PTW)','LVPTW'],['Sanction for test (SFT)','SFT'],['Limitation of access (LOA)','LOA']];
function newDoc(){
  if(!STAFF){ restrictedPage(); return; }
  const qType = (new URLSearchParams(location.search).get('type') || '').toUpperCase();
  const hero = pageHero(crumbs('<span>New safety document</span>'), 'Prepare a safety document', 'New safety document', 'Prepared from an accepted document request. It is issued from its record page by an SAP, or, for an LOA, by an SAP or an AP authorised for LOAs.');
  const precItems = () => activePrecautions().map(p => `<li><label><input type="checkbox" class="prec" value="${esc(p.id)}"><span>${esc(p.text)}${p.ref ? ` <span class="rref">Rule ${esc(p.ref)}</span>` : ''}${p.ce ? ' <span class="rref ce">Control Engineer informed</span>' : ''}</span></label></li>`).join('');
  const main = `<section class="block"><div class="wrap">
    <form class="docform" id="docform" novalidate>
      <ol class="stepper" id="stepper"><li data-s="1"><b>1</b>Request</li><li data-s="2"><b>2</b>Isolation</li><li data-s="3"><b>3</b>Precautions and people</li><li data-s="4"><b>4</b>Check and save</li></ol>
      <div class="fgroup" data-step="1"><h3>Accepted request</h3><div class="fgrid">
        <label class="f wide"><span>Document request * <small>A safety document can only start from a request accepted for planning.</small></span><select id="f-req">${opts(STATE.requests.filter(r => r.status === 'Accepted for planning').map(r => [`${r.id} · ${docTypeShort(r.doc)} · ${r.company} · ${r.equip.map(eqName).join(', ')}`, r.id]), 'Choose an accepted request')}</select></label>
        <div class="f wide req-summary" id="reqSummary" hidden></div>
      </div></div>
      <div class="fgroup" data-step="1"><h3>Document</h3><div class="fgrid">
        <label class="f"><span>Document type *</span><select id="f-type">${opts(TYPES,'Choose a document type')}</select></label>
        <label class="f" data-for="HVPTW LVPTW SFT"><span>Work to be carried out *</span><select id="f-work"></select></label>
        <label class="f" data-for="SFT"><span>Test *</span><select id="f-test">${opts(OPTIONS.sftTest,'Choose the test')}</select></label>
        <label class="f" data-for="HVPTW LVPTW SFT"><span>Location *</span><select id="f-loc"></select></label>
        <label class="f" data-for="LOA"><span>Location *</span><select id="f-area">${opts([...OPTIONS.lvLoc, ...OPTIONS.hvLoc],'Choose the location')}</select></label>
        <label class="f" data-for="LOA"><span>Type of access or work * ${refTag('loaAuth')}</span><select id="f-loatype">${opts(LOA_TYPES,'Choose')}</select></label>
        <label class="f wide" data-for="LOA"><span>Access to *</span><input id="f-access" type="text" maxlength="200"></label>
        <label class="f wide" data-for="LOA"><span>Work to be done *</span><textarea id="f-loawork" rows="2" maxlength="400"></textarea></label>
        <label class="f" data-for="LOA"><span>Linked permit</span><select id="f-ptw"></select></label>
      </div></div>
      <div class="fgroup" data-step="1"><h3>Task duration</h3><div class="fgrid">
        <label class="f"><span>Start *</span><input id="f-start" type="datetime-local"></label>
        <label class="f"><span>Planned finish *</span><input id="f-end" type="datetime-local"></label>
      </div></div>
      <div class="fgroup" data-step="2" data-for="HVPTW LVPTW SFT"><h3>Section of apparatus made safe</h3><div class="fgrid">
        <label class="f wide"><span>The section of apparatus that has been made safe in accordance with site electrical safety rules is as follows * <small>Written by the SAP. Check it against the equipment listed below.</small></span><textarea id="f-section" rows="4" maxlength="800"></textarea></label>
        <div class="f wide"><span>For checking: equipment on the request and plant of every selected point</span><ul class="secref" id="secRef"></ul></div>
      </div></div>
      <div class="fgroup" data-step="2" data-for="HVPTW LVPTW SFT"><h3>Points of isolation</h3><div class="fgrid">
        <label class="f wide" data-for="SFT"><span>System * <small>A sanction for test can be HV, LV or both.</small></span><select id="f-sys">${opts([['HV','HV'],['LV','LV'],['HV and LV','HV,LV']],'Choose HV, LV or both')}</select></label>
        <div class="f" id="wrap-hv" hidden><span><i class="dot hv"></i>HV plant * <small>Opens the HV drawing.</small></span>
          <div class="addrow"><select id="f-plant-hv"></select><button type="button" class="btn ghost small" data-open="hv">Drawing</button></div></div>
        <div class="f" id="wrap-lv" hidden><span><i class="dot lv"></i>LV plant * <small>Opens the LV drawing.</small></span>
          <div class="addrow"><select id="f-plant-lv"></select><button type="button" class="btn ghost small" data-open="lv">Drawing</button></div></div>
        <label class="f"><span>Lockout box * <small>Every key goes into this box, locked with its own red lock of the same number.</small></span><select id="f-box"></select></label>
        <div class="f wide sugg-box" id="reqPoi" hidden></div>
        <div class="f wide"><span>Points of isolation selected <small>Filled in from the drawing selection on the request. Remove any not needed, or tap lock numbers on the drawing to add more.</small></span><div id="poiTable"></div></div>
        <p class="notice-info wide sp-note">When this document is saved, a switching programme is built from these points of isolation and earths. An SAP must verify it before the document can be issued.</p>
      </div></div>
      <div class="fgroup" data-step="2" id="cmeGroup" hidden><h3>Circuit main earths</h3><div class="fgrid">
        <div class="f wide"><span>Circuit main earths selected <small>Choose the plant above, then tap earth switch lock numbers on the drawing.</small></span>
          <div class="sugg-box" id="reqCme" hidden></div>
          <div class="addrow"><button type="button" class="btn ghost small" id="openCme">Choose circuit main earths on the drawing</button></div><div id="cmeTable"></div></div>
      </div></div>
      <div class="fgroup" data-step="2" data-for="LOA"><h3>Safety precautions applicable</h3><div class="fgrid">
        <label class="f wide"><span>a) Plant and apparatus *</span><textarea id="f-pplant" rows="2" maxlength="400"></textarea></label>
        <label class="f wide"><span>b) Environment</span><textarea id="f-penv" rows="2" maxlength="400"></textarea></label>
        <label class="f wide"><span>c) Access / general *</span><textarea id="f-paccess" rows="2" maxlength="400">${esc(OPTIONS.loaBounds[0])}</textarea></label>
        <label class="inline-check wide"><input type="checkbox" id="f-cerec"><span>The Control Engineer must record this LOA ${refTag('loaCe')}</span></label>
      </div></div>
      <div class="fgroup" data-step="3"><h3>Additional precautions</h3><div class="fgrid">
        <div class="f wide"><span>Choose every precaution that applies</span><ul class="checks cancel-checks prec-list" id="precList">${precItems()}</ul></div>
        ${IS_SAP ? `<div class="f wide"><span>Precaution not listed <small>Added to the list for future documents.</small></span><div class="addrow"><input id="f-newprec" type="text" maxlength="300"><button type="button" class="btn ghost small" id="addPrec">Add</button></div></div>` : '<p class="hint wide">Only an SAP can add a precaution to the list.</p>'}
        <label class="f wide"><span>Further detail <small>Optional, printed under the list</small></span><textarea id="f-precnote" rows="2" maxlength="400"></textarea></label>
      </div></div>
      <div class="fgroup" data-step="3"><h3>People</h3><div class="fgrid">
        <div class="f"><span>Prepared by</span><p class="static">${esc(ME.name)} · ${esc(roleName())}</p></div>
        <label class="f"><span><b data-cp-label>Competent person *</b></span><select id="f-cp"></select></label>
        <div class="f wide" data-for="HVPTW LVPTW SFT"><span>Working party <small>Each CP fits their own green lock to the box.</small></span>
          <div class="addrow"><select id="f-wp"></select><button type="button" class="btn ghost small" id="addWp">Add person</button></div><ul class="picked" id="pickedWp"></ul></div>
        <label class="f wide" data-for="HVPTW LVPTW"><span>Cross-reference <small>Another permit for a different working party on the same apparatus. ${refTag('parties')}</small></span><select id="f-xref"></select></label>
        <div class="cpcard wide" id="cpPreview" hidden></div>
      </div></div>
      <div data-step="4"><div class="fgroup"><h3>Check before saving</h3><div id="review"></div><div class="doc-tools" style="margin-top:14px"><button type="button" class="btn ghost small" id="a4Draft">View A4 document</button></div></div><div id="progCheck"></div></div>
      <div class="errors" id="errors" role="alert" hidden></div>
      <div class="formfoot"><button type="button" class="btn ghost" id="stBack">Back</button><button type="button" class="btn primary" id="stNext">Next ${I.arrow}</button><button type="submit" class="btn primary" id="stSave">Save prepared document ${I.arrow}</button></div>
      <p class="hint">Saved on this phone or computer only. The keys are recorded as with the AP until the document is issued.</p>
    </form></div></section>`;
  shell('new', hero, main);
  const $ = id => document.getElementById(id);
  const poi = [], cme = [], wp = [];
  let pickMode = 'poi';
  const picker = document.createElement('div'); picker.className = 'picker'; picker.id = 'picker'; picker.hidden = true; picker.setAttribute('role','dialog'); picker.setAttribute('aria-modal','true'); document.body.appendChild(picker);
  const type = () => $('f-type').value;
  const sysList = () => type() === 'HVPTW' ? ['HV'] : type() === 'LVPTW' ? ['LV'] : ($('f-sys').value || '').split(',').filter(Boolean);
  const cmeOn = () => (type() === 'HVPTW' || type() === 'SFT') && sysList().includes('HV');
  const cpFree = id => cpLockBoxes(id).length === 0;
  const nowIn = toInput(stamp());
  $('f-start').value = nowIn;
  function plantOptions(s){
    const list = PLANTS.filter(p => p.sys === s);
    const groups = s === 'HV'
      ? [['Main substations (UMS)', list.filter(p => p.g === 'UMS')], ...[1,2,3,4,5].map(c => [`Colo ${c} UPMs`, list.filter(p => p.g === 'UPM' && p.colo === c)]), ...Object.keys(DRAWINGS).filter(d => DRAWINGS[d].imported).map(d => [DRAWINGS[d].title, list.filter(p => p.dw === d)])].filter(g => g[1].length)
      : Object.keys(DRAWINGS).map(d => [DRAWINGS[d].title, list.filter(p => p.dw === d)]).filter(g => g[1].length);
    return `<option value="">Choose ${s} plant</option>` + groups.map(([g, ps]) => `<optgroup label="${esc(g)}">${ps.map(p => { const free = p.ids.filter(id => find(id).r.status === 'In cabinet').length; return `<option value="${esc(p.key)}">${esc(p.name)} · ${free} of ${p.ids.length} free</option>`; }).join('')}</optgroup>`).join('');
  }
  function fillPeople(){
    const t = type(), cur = $('f-cp').value;
    $('f-cp').innerHTML = opts(DATA.cp.map(c => [`${c.name} · green lock ${c.id}${cpFree(c.id) ? '' : ` · lock on ${cpLockBoxes(c.id)[0].id}`}`, c.id, c.status !== 'Active' || (t !== 'LOA' && !cpFree(c.id))]), 'Choose the CP');
    if(cur) $('f-cp').value = cur;
    $('f-xref').innerHTML = opts([...DATA.hvptw, ...DATA.lvptw].filter(p => p.status === 'Live').map(p => [`${p.id} · ${p.work}`, p.id]), 'None');
  }
  function show(){
    const t = type();
    document.querySelectorAll('[data-for]').forEach(el => { el.hidden = !t || !el.dataset.for.split(' ').includes(t); });
    $('f-work').innerHTML = opts(t === 'HVPTW' ? OPTIONS.hvWork : t === 'LVPTW' ? OPTIONS.lvWork : OPTIONS.sftWork, 'Choose the work');
    $('f-loc').innerHTML = opts(t === 'HVPTW' ? OPTIONS.hvLoc : t === 'LVPTW' ? OPTIONS.lvLoc : [...OPTIONS.hvLoc, ...OPTIONS.lvLoc], 'Choose the location');
    document.querySelector('[data-cp-label]').textContent = t === 'LOA' ? 'Recipient (CP) *' : 'Competent person *';
    showSys(); fillPeople();
  }
  function showSys(){
    const sl = sysList(); $('wrap-hv').hidden = !sl.includes('HV'); $('wrap-lv').hidden = !sl.includes('LV');
    [poi, cme].forEach(arr => { for(let i = arr.length - 1; i >= 0; i--) if(!sl.includes(find(arr[i]).r.sys)) arr.splice(i,1); });
    if(!cmeOn()) cme.length = 0;
    $('cmeGroup').hidden = !cmeOn();
    fillLocks();
  }
  const lockRows = (arr, kind) => arr.length ? `<table class="locktable"><thead><tr><th>Point</th><th>Safety lock</th><th>Lockout box</th><th></th></tr></thead><tbody>${arr.map(id => { const k = find(id).r; return `<tr><td>${esc(k.board)} · ${esc(k.point)}<small>${esc(DRAWINGS[k.dw].title)}</small></td><td>${pill(id)}</td><td>${$('f-box').value ? pill($('f-box').value) : '<span class="hint">Choose the box</span>'}</td><td><button type="button" class="rm" data-rm="${kind}:${id}" aria-label="Remove ${id}">×</button></td></tr>`; }).join('')}</tbody></table>` : `<p class="none-yet">None selected yet.</p>`;
  function fillLocks(){
    $('poiTable').innerHTML = lockRows(poi, 'poi'); $('cmeTable').innerHTML = lockRows(cme, 'cme');
    const r = reqById($('f-req').value);
    const names = [...new Set([...(r ? r.equip.map(eqName) : []), ...[...poi, ...cme].map(id => find(id).r.board)])];
    $('secRef').innerHTML = names.length ? names.map(n => `<li>${esc(n)}</li>`).join('') : '<li class="hint">Nothing selected yet</li>';
    renderSugg(); refreshProg();
  }
  const reqZone = () => { const r = reqById($('f-req').value); return r && r.zone && r.zone.length ? {r, z:zoneLocks(r.zone)} : null; };
  function renderSugg(){
    const q = reqZone(), sl = sysList();
    $('reqPoi').hidden = !q || !q.z.poi.length; $('reqCme').hidden = !q || !cmeOn() || !q.z.cme.length;
    if(!q) return;
    const row = (id, kind) => { const k = find(id).r, on = (kind === 'cme' ? cme : poi).includes(id);
      const why = k.doc ? `In use on ${k.doc}` : k.status === 'Out of service' ? 'Out of service' : !sl.includes(k.sys) ? `${k.sys} lock, not on this document` : '';
      return `<li class="${on ? 'on' : ''}">${pill(id)}<span>${esc(k.board)} · ${esc(k.point)}</span>${why ? `<em>${esc(why)}</em>` : `<button type="button" class="btn ${on ? 'primary' : 'ghost'} small" data-sg="${kind}:${id}">${on ? 'Selected ✓' : 'Select'}</button>`}</li>`; };
    const block = (kind, ids, head) => `<span>${head} <small>From the drawing selection on ${reqLink(q.r.id)}.</small></span><ul class="sugg-list">${ids.map(id => row(id, kind)).join('')}</ul><button type="button" class="btn ghost small" data-sgall="${kind}">Select all available</button>`;
    $('reqPoi').innerHTML = block('poi', q.z.poi, `Requested: ${q.z.poi.length} potential ${q.z.poi.length === 1 ? 'infeed' : 'infeeds'} to assess`);
    $('reqCme').innerHTML = block('cme', q.z.cme, `Earth switches at the requested points`);
  }
  document.addEventListener('click', e => {
    const one = e.target.closest('[data-sg]'), all = e.target.closest('[data-sgall]'); if(!one && !all) return;
    const q = reqZone(); if(!q) return;
    const sl = sysList(), ok = id => { const k = find(id).r; return !k.doc && k.status !== 'Out of service' && sl.includes(k.sys); };
    if(one){ const [kind, id] = one.dataset.sg.split(':'), arr = kind === 'cme' ? cme : poi, i = arr.indexOf(id); if(i > -1) arr.splice(i, 1); else if(ok(id)) arr.push(id); }
    else { const kind = all.dataset.sgall, arr = kind === 'cme' ? cme : poi; q.z[kind].filter(id => ok(id) && !arr.includes(id)).forEach(id => arr.push(id)); }
    fillLocks();
  });
  function issueCheck(){
    const r = reqById($('f-req').value); if(!r) return null;
    const from = expiryMillis(fromInput($('f-start').value)) || Date.now(), to = expiryMillis(fromInput($('f-end').value)) || from + 8 * 3600e3;
    const c = conflictCheck(makeTouch([...r.equip, ...areaEquip($('f-area').value)], [...poi, ...cme]), from, to), ok = overriddenSigs(r), today = todayKey();
    return {r, c, hard:c.items.filter(i => isHard(i.rel) && !ok.has(i.sig)), soft:c.items.filter(i => !isHard(i.rel)), noProg:!isPublished(today) && !ok.has(`unpublished:${today}`), today};
  }
  function refreshProg(){
    const box = $('progCheck'), k = issueCheck(); if(!box) return;
    if(!k){ box.innerHTML = ''; return; }
    const ack = box.querySelector('#progAck'), acked = ack && ack.checked;
    const sigs = [...k.hard.map(i => i.sig), ...(k.noProg ? [`unpublished:${k.today}`] : [])], blocked = sigs.length > 0;
    box.innerHTML = `<div class="fgroup"><h3>Programme check</h3>
      ${k.noProg ? `<p class="notice-warn"><b>Today's programme has not been published.</b> This document cannot be saved until it is published or the Lead SAP or Control Engineer records a resolution.</p>` : ''}
      ${k.c.items.length ? `<ul class="conflicts">${k.c.items.map(i => `<li class="${k.hard.includes(i) ? 'hard' : isHard(i.rel) ? 'done' : 'soft'}"><b>${esc(i.a.title)}</b><span>${esc(REL_TEXT[i.rel.level])}: ${esc(relDetail(i.rel))}</span><span>Restricted ${esc(shortStamp(i.a.clearBy || i.a.at))} to ${esc(shortStamp(i.a.until))}</span></li>`).join('')}</ul>` : (k.noProg ? '' : '<p>No conflict recorded on the published programme.</p>')}
      ${k.soft.length ? `<ul class="checks cancel-checks"><li><label><input type="checkbox" id="progAck"${acked ? ' checked' : ''}><span>I have reviewed the linked ${k.soft.length === 1 ? 'item' : 'items'} on the same network</span></label></li></ul>` : ''}
      ${blocked && !IS_LEAD ? `<p class="hint" style="margin-top:10px">Ask the Lead SAP or Control Engineer to resolve this.</p>` : ''}
      ${blocked && IS_LEAD ? overrideHtml(sigs, 'This document cannot be saved until the conflict is resolved.') : ''}</div>`;
    wireOverride(k.r, sigs, refreshProg);
  }
  function applyRequest(){
    const r = reqById($('f-req').value), sum = $('reqSummary');
    $('f-type').disabled = !!r; sum.hidden = !r;
    if(r){
      sum.innerHTML = `<div class="req-card"><b>${reqLink(r.id)} · ${esc(r.company)}</b><span>${esc(r.work)}</span><span>${esc(r.equip.map(eqName).join(', '))}</span><span>Required ${esc(shortStamp(r.start))} to ${esc(shortStamp(r.end))} · RAMS ${esc(r.rams || 'not provided')}</span></div>`;
      $('f-type').value = r.doc; show();
      const setSel = (id, v) => { const el = $(id); if(!v) return; if(![...el.options].some(o => o.value === v)) el.add(new Option(v, v), 1); el.value = v; };
      if(r.start) $('f-start').value = toInput(expiryMillis(r.start) > Date.now() ? r.start : stamp());
      if(r.end) $('f-end').value = toInput(r.end);
      if(r.doc === 'LOA'){ setSel('f-area', r.location); $('f-loawork').value = r.work; $('f-access').value = r.location; }
      else {
        setSel('f-work', r.work); setSel('f-loc', r.location);
        if(!$('f-section').value.trim()) $('f-section').value = [...r.equip.map(eqName), ...(r.zone || []).map(secById).filter(Boolean).map(s => s.name)].filter((v, i, a) => a.indexOf(v) === i).join('\n');
        if(r.doc === 'SFT'){ const kinds = [...new Set(r.equip.map(id => EQUIP.get(id).sys))]; $('f-sys').value = kinds.length > 1 ? 'HV,LV' : kinds[0]; showSys(); }
        r.equip.forEach(id => { const x2 = id.match(/^XFM02-C\d-(\d)$/), name = x2 ? `UMS1${x2[1]}` : eqName(id).replace(/ XFM01$/, ' UPM'), p = PLANTS.find(x => x.name === name || `LV|${x.key}` === id); if(p) $(`f-plant-${p.sys.toLowerCase()}`).value = p.key; });
      }
      const q = reqZone();
      if(q){ const sl = sysList(), ok = id => { const k = find(id).r; return !k.doc && k.status !== 'Out of service' && sl.includes(k.sys); };
        q.z.poi.filter(id => ok(id) && !poi.includes(id)).forEach(id => poi.push(id));
        if(cmeOn()) q.z.cme.filter(id => ok(id) && !cme.includes(id)).forEach(id => cme.push(id)); }
      if(r.doc !== 'LOA' && !$('f-box').value){ const fb = [...$('f-box').options].find(o => o.value && !o.disabled); if(fb) $('f-box').value = fb.value; }
      const cpOpt = [...$('f-cp').options].find(o => o.value === r.cp && !o.disabled);
      if(cpOpt){ $('f-cp').value = r.cp; $('f-cp').dispatchEvent(new Event('change')); }
    }
    fillLocks();
  }
  function fillWp(){
    const cp = $('f-cp').value;
    $('f-wp').innerHTML = opts(DATA.cp.filter(c => c.status === 'Active' && c.id !== cp && !wp.includes(c.id) && cpFree(c.id)).map(c => [`${c.name} · green lock ${c.id}`, c.id]), 'Choose a CP');
    $('pickedWp').innerHTML = wp.map(id => `<li>${pill(id)}<span class="pl">${esc(cpById(id).name)}</span><button type="button" data-rm-wp="${id}" aria-label="Remove ${id}">×</button></li>`).join('');
  }
  let toastTimer;
  function toast(html){ const t = picker.querySelector('.ptoast'); t.innerHTML = html; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 6000); }
  function openPicker(key, mode){
    const p = PLANTS.find(x => x.key === key); if(!p) return;
    pickMode = mode; const D = DRAWINGS[p.dw], arr = mode === 'cme' ? cme : poi;
    picker.innerHTML = `<div class="phead"><div class="ptitle"><span class="kicker orange">${mode === 'cme' ? 'Circuit main earths' : 'Points of isolation'} · ${esc(D.title)}</span><b>${esc(p.name)}</b><small>${mode === 'cme' ? 'Tap earth switch lock numbers to add them as circuit main earths.' : 'Tap switch and circuit breaker lock numbers to add them as points of isolation.'} Grey, struck-through numbers are in use.</small></div><button type="button" class="btn primary small" id="pickDone">Done · <span id="pickCount"></span></button></div>
      <div class="pbody" id="pickBody">${drawingHTML(p.dw, {picked:new Set([...poi, ...cme]), focus:p.key, sys:sysList(), sugg:(q => q ? new Set([...q.z.poi, ...q.z.cme]) : null)(reqZone())})}</div>
      <div class="plegend"><span><i class="lk ${p.sys.toLowerCase()} mini">1</i>Free</span><span><i class="lk ${p.sys.toLowerCase()} mini picked">1</i>Selected</span><span><i class="lk ${p.sys.toLowerCase()} mini used">1</i>In use</span></div><div class="ptoast" hidden></div>`;
    picker.hidden = false; document.body.style.overflow = 'hidden';
    const count = () => { picker.querySelector('#pickCount').textContent = `${arr.length} selected`; }; count();
    const body = picker.querySelector('#pickBody');
    wireZoom(body, body.querySelector('.dwgbox'));
    requestAnimationFrame(() => scrollToLocks(body, body.querySelector('.dwgbox'), p.ids));
    body.addEventListener('click', e => {
      const b = e.target.closest('.lk'); if(!b) return;
      const k = find(b.dataset.lock).r, earth = isEarth(k.id);
      if(k.status === 'Out of service'){ toast(`<b>${k.id}</b> is out of service: ${esc(k.cond)}.`); return; }
      if(k.doc){ toast(`<b>${k.id}</b> is in use on <a href="${recUrl(k.doc)}">${esc(k.doc)}</a> (${esc(find(k.doc).r.status)}).`); return; }
      if(!sysList().includes(k.sys)){ toast(`<b>${k.id}</b> is an ${k.sys} lock and cannot go on this document.`); return; }
      if(mode === 'poi' && earth && !poi.includes(k.id)){ toast(`<b>${k.id}</b> is an earth switch. ${cmeOn() ? 'Add it under circuit main earths.' : 'Earth switches are not points of isolation.'}`); return; }
      if(mode === 'cme' && !earth){ toast(`<b>${k.id}</b> is not an earth switch. Add it under points of isolation.`); return; }
      const other = mode === 'cme' ? poi : cme; if(other.includes(k.id)) return;
      const i = arr.indexOf(k.id);
      if(i > -1){ arr.splice(i,1); b.classList.remove('picked'); } else { arr.push(k.id); b.classList.add('picked'); toast(`<b>${k.id}</b> added · ${esc(k.board)} · ${esc(k.point)}`); }
      count(); fillLocks();
    });
    picker.querySelector('#pickDone').addEventListener('click', closePicker);
  }
  function closePicker(){ picker.hidden = true; document.body.style.overflow = ''; fillLocks(); }
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && !picker.hidden) closePicker(); });
  $('f-plant-hv').innerHTML = plantOptions('HV'); $('f-plant-lv').innerHTML = plantOptions('LV');
  $('f-box').innerHTML = opts(DATA.info.filter(b => b.status === 'In cabinet').map(b => [`${b.id} · red box lock ${b.id} · bay ${b.bay}`, b.id]), 'Choose a free lockout box');
  $('f-ptw').innerHTML = opts([...DATA.hvptw, ...DATA.lvptw].filter(p => p.status === 'Live').map(p => [`${p.id} · ${p.work}`, p.id]), 'None');
  $('f-box').addEventListener('change', fillLocks);
  $('f-type').addEventListener('change', show); $('f-sys').addEventListener('change', showSys);
  ['hv','lv'].forEach(t => {
    $(`f-plant-${t}`).addEventListener('change', e => { if(e.target.value) openPicker(e.target.value, 'poi'); });
    document.querySelector(`[data-open="${t}"]`).addEventListener('click', () => { const v = $(`f-plant-${t}`).value; if(v) openPicker(v, 'poi'); else $(`f-plant-${t}`).focus(); });
  });
  $('openCme').addEventListener('click', () => { const v = $('f-plant-hv').value; if(v) openPicker(v, 'cme'); else { $('f-plant-hv').focus(); $('f-plant-hv').scrollIntoView({block:'center'}); } });
  document.addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if(!b) return; const [kind, id] = b.dataset.rm.split(':'), arr = kind === 'cme' ? cme : poi; arr.splice(arr.indexOf(id),1); fillLocks(); });
  $('f-cp').addEventListener('change', () => { const i = wp.indexOf($('f-cp').value); if(i > -1) wp.splice(i,1); fillWp(); const c = cpById($('f-cp').value); $('cpPreview').hidden = !c; if(c) $('cpPreview').innerHTML = personCard(c,'cp',false); });
  $('addWp').addEventListener('click', () => { const v = $('f-wp').value; if(v){ wp.push(v); fillWp(); } });
  $('pickedWp').addEventListener('click', e => { const b = e.target.closest('[data-rm-wp]'); if(b){ wp.splice(wp.indexOf(b.dataset.rmWp),1); fillWp(); } });
  const addPrecBtn = $('addPrec');
  if(addPrecBtn) addPrecBtn.addEventListener('click', () => {
    const t = $('f-newprec').value.trim(); if(!t) return;
    const ticked = [...document.querySelectorAll('.prec:checked')].map(c => c.value), p = addPrecaution(t, '', false);
    $('precList').innerHTML = precItems(); [...ticked, p.id].forEach(id => { const c = document.querySelector(`.prec[value="${id}"]`); if(c) c.checked = true; });
    $('f-newprec').value = '';
  });
  if(TYPES.some(t => t[1] === qType)) $('f-type').value = qType;
  show(); fillWp();
  let step = 1;
  const stepErrors = n => {
    const t = type(), e = [], v = id => String($(id).value).trim();
    if(n === 1){
      if(!v('f-req')) e.push('Choose an accepted document request.'); if(!t) e.push('Choose a document type.');
      const st = fromInput($('f-start').value), en = fromInput($('f-end').value);
      if(!st || !en) e.push('Enter the start and planned finish.'); else if(expiryMillis(en) <= expiryMillis(st)) e.push('The planned finish must be after the start.');
      if(t && t !== 'LOA'){ if(!v('f-work')) e.push('Choose the work.'); if(!v('f-loc')) e.push('Choose the location.'); if(t === 'SFT' && (!v('f-test') || !v('f-sys'))) e.push('Choose the test and the system.'); }
      if(t === 'LOA' && ['f-area','f-loatype','f-access','f-loawork'].some(id => !v(id))) e.push('Complete the location, type of access or work, access to, and work to be done.');
    }
    if(n === 2){
      if(t !== 'LOA'){ if(v('f-section').length < 10) e.push('Write the section of apparatus that has been made safe.'); if(!poi.length) e.push('Select the points of isolation on the drawing.'); if(t === 'HVPTW' && !cme.length) e.push('Select the circuit main earths on the drawing.'); if(!v('f-box')) e.push('Choose a lockout box.'); }
      else if(!v('f-pplant') || !v('f-paccess')) e.push('Enter the plant and apparatus, and the access and general precautions.');
    }
    if(n === 3 && !v('f-cp')) e.push(t === 'LOA' ? 'Choose the recipient.' : 'Choose the competent person.');
    return e;
  };
  function review(){
    const t = type(), r = reqById($('f-req').value), cp = cpById($('f-cp').value), precs = document.querySelectorAll('.prec:checked').length;
    const rows = [['Document', docTypeName(t)], ['Request', r ? r.id : '—'], ['Task duration', `${shortStampFull(fromInput($('f-start').value))} to ${shortStampFull(fromInput($('f-end').value))}`],
      ...(t !== 'LOA' ? [['Points of isolation', poi.join(', ') || '—'], ...(cmeOn() ? [['Circuit main earths', cme.join(', ') || '—']] : []), ['Lockout box', $('f-box').value || '—']] : [['Location', $('f-area').value]]),
      ['Additional precautions', precs ? `${precs} selected` : 'None'], [t === 'LOA' ? 'Recipient' : 'Competent person', cp ? cp.name : '—'], ...(t !== 'LOA' ? [['Working party', wp.length ? wp.map(id => cpById(id).name).join(', ') : 'None']] : [])];
    $('review').innerHTML = `<dl class="review">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
  }
  function goStep(n){
    step = n;
    document.querySelectorAll('#docform [data-step]').forEach(el => el.classList.toggle('step-off', +el.dataset.step !== n));
    document.querySelectorAll('#stepper li').forEach(li => { li.classList.toggle('on', +li.dataset.s === n); li.classList.toggle('done', +li.dataset.s < n); });
    $('stBack').hidden = n === 1; $('stNext').hidden = n === 4; $('stSave').hidden = n !== 4; $('errors').hidden = true;
    if(n === 4){ review(); refreshProg(); }
    window.scrollTo({top:Math.max(0, $('stepper').getBoundingClientRect().top + scrollY - 90), behavior:'smooth'});
  }
  $('stNext').addEventListener('click', () => {
    const box = $('errors');
    try {
      const e = stepErrors(step);
      if(e.length){ box.innerHTML = `<b>Before continuing:</b><ul>${e.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`; box.hidden = false; box.scrollIntoView({behavior:'smooth', block:'center'}); return; }
      goStep(step + 1);
    } catch(err) { box.innerHTML = `<b>Something went wrong moving to the next step.</b> ${esc(err && err.message || err)}`; box.hidden = false; box.scrollIntoView({block:'center'}); }
  });
  $('stBack').addEventListener('click', () => goStep(step - 1));
  document.querySelectorAll('#stepper li').forEach(li => li.addEventListener('click', () => { if(+li.dataset.s < step) goStep(+li.dataset.s); }));
  goStep(1);
  $('f-req').addEventListener('change', applyRequest);
  ['f-start','f-end','f-area'].forEach(id => $(id).addEventListener('change', refreshProg));
  const qReq = new URLSearchParams(location.search).get('request');
  if(qReq && [...$('f-req').options].some(o => o.value === qReq)){ $('f-req').value = qReq; applyRequest(); }
  function buildDoc(id, now){
    const t = type(), r = reqById($('f-req').value), cp = cpById($('f-cp').value) || {id:''};
    const start = fromInput($('f-start').value), end = fromInput($('f-end').value);
    const plocks = t === 'LOA' ? [] : [$('f-cp').value, ...wp].filter(Boolean);
    const base = {id, status:'Pending issue', ap:'', preparedBy:ME.id, prepared:now, issued:'', start, expiry:end, precautions:[...document.querySelectorAll('.prec:checked')].map(c => c.value), precNote:$('f-precnote').value.trim(), request:r ? r.id : '', equip:r ? [...r.equip] : [], tools:r && r.tools ? [...r.tools] : [], sigs:{}};
    if(t === 'LOA') return {...base, area:$('f-area').value, loaType:$('f-loatype').value, access:$('f-access').value.trim(), loaWork:$('f-loawork').value.trim(), precPlant:$('f-pplant').value.trim(), precEnv:$('f-penv').value.trim(), precAccess:$('f-paccess').value.trim(), ceRecord:$('f-cerec').checked, reason:$('f-loatype').value, bounds:$('f-paccess').value.trim(), holder:cp.id, ptw:$('f-ptw').value};
    return {...base, sp:spDraft([...poi], [...cme], $('f-box').value, now), sys:sysList().join(' & '), work:$('f-work').value, ...(t === 'SFT' ? {test:$('f-test').value} : {}), loc:$('f-loc').value, section:$('f-section').value.trim(), poi:[...poi], cme:[...cme], keys:[...poi, ...cme], box:$('f-box').value, loa:'', cp:cp.id, plocks, xref:$('f-xref').value};
  }
  $('a4Draft').addEventListener('click', () => { const t = type(); if(!t) return; const set = {HVPTW:'hvptw', LVPTW:'lvptw', SFT:'sft', LOA:'loa'}[t]; a4Open(docSheet(buildDoc(`${t}-DRAFT`, stamp()), set), `${docTypeName(t)} · draft, not saved`); });
  $('docform').addEventListener('submit', e => {
    e.preventDefault();
    const t = type(), err = [], need = (id, msg) => { if(!String($(id).value).trim()) err.push(msg); };
    need('f-req','Choose an accepted document request.'); need('f-type','Choose a document type.');
    const pc = issueCheck();
    if(pc){
      if(pc.noProg) err.push('Today\'s programme has not been published.');
      if(pc.hard.length) err.push(`${pc.hard.length} programme ${pc.hard.length === 1 ? 'conflict is' : 'conflicts are'} unresolved.`);
      if(pc.soft.length && !($('progAck') || {}).checked) err.push('Confirm you have reviewed the linked items on the same network.');
    }
    const start = fromInput($('f-start').value), end = fromInput($('f-end').value);
    if(!start || !end) err.push('Enter the task duration: start and planned finish.');
    else if(expiryMillis(end) <= expiryMillis(start)) err.push('The planned finish must be after the start.');
    else if(expiryMillis(end) <= Date.now()) err.push('The planned finish must be in the future.');
    if(t && t !== 'LOA'){
      need('f-work','Choose the work.'); if(t === 'SFT'){ need('f-test','Choose the test.'); need('f-sys','Choose HV, LV or both.'); }
      need('f-loc','Choose the location.');
      if($('f-section').value.trim().length < 10) err.push('Write the section of apparatus that has been made safe.');
      if(!poi.length) err.push('Select at least one point of isolation on the drawing.');
      if(t === 'HVPTW' && !cme.length) err.push('Select the circuit main earths on the drawing.');
      need('f-box','Choose a lockout box.');
    }
    if(t === 'LOA'){ need('f-area','Choose the location.'); need('f-loatype','Choose the type of access or work.'); need('f-access','Enter what access is given.'); need('f-loawork','Describe the work to be done.'); need('f-pplant','Enter the plant and apparatus precautions.'); need('f-paccess','Enter the access and general precautions.'); }
    need('f-cp', t === 'LOA' ? 'Choose the recipient.' : 'Choose the competent person.');
    const plocks = t === 'LOA' ? [] : [$('f-cp').value, ...wp].filter(Boolean);
    plocks.forEach(id => { if(!cpFree(id)) err.push(`Green lock ${id} is already on ${cpLockBoxes(id)[0].id}.`); });
    const box = $('errors');
    if(err.length){ box.innerHTML = `<b>Before saving:</b><ul>${err.map(x => `<li>${x}</li>`).join('')}</ul>`; box.hidden = false; box.scrollIntoView({behavior:'smooth', block:'center'}); return; }
    box.hidden = true;
    const cp = cpById($('f-cp').value), now = stamp(), id = nextId(t), doc = buildDoc(id, now);
    const log = t === 'LOA' ? [[hhmm(now), `LOA prepared by ${ME.name} for ${cp.name}`]] : [[hhmm(now), `Prepared by ${ME.name}. Keys ${doc.keys.join(', ')} drawn; tags hung on hooks; ${doc.box} reserved`]];
    if(!addEvent({op:'create', doc, log})){ box.innerHTML = '<b>Could not save.</b> This browser is blocking storage, for example in a private window.'; box.hidden = false; return; }
    pc.r.status = 'Document prepared'; pc.r.docId = id; pc.r.log.push([now, ME.name, `${DOC_NAME[docSet(id)]} ${id} prepared`]); saveState();
    location.href = recUrl(id) + '&created=1';
  });
}

function securityPage(){
  const hero = pageHero(crumbs('<span>Cybersecurity &amp; information assurance</span>'), 'Security design specification', 'Cybersecurity &amp; Information Assurance', 'Security architecture, information protection, risk treatment and incident response for the Isolation &amp; Document Control and Training platforms.');
  const main = `<section class="block security-overview"><div class="wrap">
    <div class="eyebrow">Design specification for client technical review</div>
    <h2>Information assurance programme</h2>
    <p class="lead">The security programme specifies the proposed controls for client information, access management, multi-organisation segregation, operational integrity and incident response.</p>
    <div class="security-grid">
      <article><h3>Scope &amp; threat basis</h3><p>Data classification, ownership, confidentiality and safety-system boundaries.</p></article>
      <article><h3>Security architecture</h3><p>Identity, access controls, tenant separation, document integrity and training interfaces.</p></article>
      <article><h3>Security technology</h3><p>Proposed hosting, infrastructure protection, monitoring and development controls.</p></article>
      <article><h3>Risk &amp; assurance</h3><p>Threat assessments, verification requirements and client acceptance evidence.</p></article>
      <article><h3>Incident response &amp; recovery</h3><p>Detection, containment, escalation, continuity and recovery scenarios.</p></article>
      <article><h3>Governance &amp; delivery</h3><p>Contractual obligations, supplier controls and deployment acceptance gates.</p></article>
    </div>
    <div class="security-document"><div><div class="eyebrow">Reference document</div><h3>Cybersecurity and Information Assurance Programme</h3><p>Security design specification, version 3.0, October 2026 (44 pages)</p><p class="security-caution">Design specification only. Proposed security controls are not a claim of implementation, certification or operational approval. This demonstration must not contain restricted client information.</p></div><a class="btn primary" href="CYBER1-PTU.pdf" target="_blank" rel="noopener">Open the specification (PDF)</a></div>
  </div></section>`;
  shell('security',hero,main);
}

/* ---------- Version 14: sign-in and access ----------
   Demonstration sign-in: every person signs in with their own number and PIN. It shows which actions each
   role can take. It is not security: anyone can read this page's code. Live use needs individual accounts,
   a shared database and permission checks on a server.
   SAP: full access. AP: prepares documents, reviews requests and records actions, but cannot issue or cancel
   a PTW or SFT (an AP marked as LOA authorised can issue and cancel an LOA). Requester: sees everything,
   raises document, isolation and energisation requests only. */
const REQUESTERS = [{id:'RQ01',name:'Requester 1',company:'Contractor A'},{id:'RQ02',name:'Requester 2',company:'Contractor B'},{id:'RQ03',name:'Requester 3',company:'Contractor C'},{id:'RQ04',name:'Requester 4',company:'Commissioning team'}];
const USER_KEY = 'ctl-user-v14', V8_KEY = 'pt-v8-state', DEMO_PIN = '1234';
const ME = (() => { try { const id = localStorage.getItem(USER_KEY); return AP_LIST.find(a => a.id === id && a.status === 'Active') || REQUESTERS.find(r => r.id === id) || CP_LIST.find(c => c.id === id && c.status === 'Active') || null; } catch(_) { return null; } })();
const ROLE = !ME ? 'guest' : ME.id.startsWith('RQ') ? 'requester' : ME.id.startsWith('CP') ? 'cp' : ME.role === 'SAP' ? 'sap' : 'ap';
const STAFF = ROLE === 'ap' || ROLE === 'sap', CAN_REVIEW = STAFF, IS_SAP = ROLE === 'sap', IS_LEAD = IS_SAP && Boolean(ME.lead), CAN_LOA = IS_SAP || (ROLE === 'ap' && Boolean(ME.loa));
const MY_COMPANY = ROLE === 'requester' ? ME.company : '', CONTRACTORS = [...new Set(REQUESTERS.map(r => r.company))];
function roleBar(){
  if(!ME) return '';
  return `<div class="rolebar" role="region" aria-label="Signed in"><span class="rolebar-tag">Demo · example data</span>
    <span class="rolebar-who"><span class="avatar xs">${avatar(ME.id)}</span><b>${esc(shortName(ME))}</b><em> · ${esc(roleName())}</em></span>
    ${notesBell()}<button type="button" id="signOut">Sign out</button><button type="button" id="resetDemo">Reset demo</button></div>`;
}
function wireRoleBar(){
  const so = document.getElementById('signOut'); if(!so) return;
  so.addEventListener('click', () => { try { localStorage.removeItem(USER_KEY); } catch(_){} location.href = U('index.html'); });
  document.getElementById('resetDemo').addEventListener('click', () => {
    if(!confirm('Reset the demo? This clears requests, programmes, documents and precautions added on this device and reloads the example data.')) return;
    try { localStorage.removeItem(V8_KEY); localStorage.removeItem(STORE); } catch(_){}
    location.href = U('index.html');
  });
}
function restrictedPage(){
  shell('', pageHero(crumbs('<span>Not available</span>'), 'Access', 'Not available to your role', 'Requesters can see every register and raise requests. Preparing and issuing safety documents is for the AP office.'), '');
}

/* ---------- Equipment and how it connects ----------
   Built from the HV network description. Conflict checks are only as good as this map, so it must be
   checked against the approved site drawings before live use. LV plant is matched by name only until
   the LV connections are mapped. */
const CELLS = [1,2,3,4,5].flatMap(c => [1,2,3,4].map(n => ({c, n, code:`C${c}-${n}`, name:`Colo ${c} · Cell ${n}`}))).concat([{c:1, n:'ADM', code:'C1-ADM', name:'Colo 1 · Admin', admin:true}]);
const EQUIP = new Map();
const addEq = (id, name, group, eqSys) => EQUIP.set(id, {id, name, group, sys:eqSys});
['UMS01','UMS02','UMS03','UMS11','UMS12','UMS13','UMS14'].forEach(u => addEq(u, u, 'Main substations (UMS)', 'HV'));
[1,2,3,4,5].forEach(c => addEq(`RING${c}`, `Colo ${c} ring`, `Colo ${c}`, 'HV'));
CELLS.forEach(x => {
  addEq(`UPM-${x.code}`, `${x.name} UPM`, `Colo ${x.c}`, 'HV');
  addEq(`XFM01-${x.code}`, `${x.name} XFM01`, `Colo ${x.c}`, 'HV');
  if(!x.admin) addEq(`XFM02-${x.code}`, `${x.name} XFM02`, `Colo ${x.c}`, 'HV');
});
PLANTS.filter(p => p.sys === 'LV').forEach(p => addEq(`LV|${p.key}`, p.name, `LV · ${DRAWINGS[p.dw].title}`, 'LV'));
const eqName = id => (EQUIP.get(id) || {name:id}).name;
const ADJ = new Map(), GROUPS = [];
const joinEq = (a, b) => { [[a,b],[b,a]].forEach(([x,y]) => { if(!ADJ.has(x)) ADJ.set(x, new Set()); ADJ.get(x).add(y); }); };
[1,2,3,4,5].forEach(c => {
  joinEq('UMS01', `RING${c}`); joinEq('UMS02', `RING${c}`);
  const cells = CELLS.filter(x => x.c === c);
  cells.forEach(x => { joinEq(`RING${c}`, `UPM-${x.code}`); joinEq(`UPM-${x.code}`, `XFM01-${x.code}`); });
  GROUPS.push({name:`Colo ${c} HV ring`, ids:new Set(['UMS01','UMS02',`RING${c}`, ...cells.flatMap(x => [`UPM-${x.code}`,`XFM01-${x.code}`])])});
});
joinEq('UMS02','UMS03'); joinEq('UMS02','UMS11'); joinEq('UMS11','UMS12'); joinEq('UMS12','UMS13'); joinEq('UMS13','UMS14');
[1,2,3,4].forEach(n => {
  const u = `UMS1${n}`, feed = CELLS.filter(x => x.n === n).map(x => `XFM02-${x.code}`);
  joinEq('UMS03', u); feed.forEach(id => joinEq(u, id));
  GROUPS.push({name:`Cell ${n} XFM02 feeders`, ids:new Set(['UMS03', u, ...feed])});
});
/* What a lock, list of equipment or document touches.
   direct: names that count as the same equipment. expand: names whose connections are followed. */
function keyTouch(id){
  const k = DATA.keys.find(x => x.id === id), out = {direct:[], expand:[]};
  if(!k) return out;
  if(k.sys === 'LV'){ const e = `LV|${k.dw}|${k.board}`; return {direct:[e], expand:[e]}; }
  const m = k.meta || {};
  if(m.g === 'UPM'){ const u = `UPM-${m.upm}`; return {direct: m.sw === 'VCB' ? [u, `XFM01-${m.upm}`] : [u], expand:[u]}; }
  let dest = '', t;
  if((t = k.point.match(/FCB Colo (\d) ring/))) dest = `RING${t[1]}`;
  else if((t = k.point.match(/FCB Colo (\d) cell (\d) XFM02/))) dest = `XFM02-C${t[1]}-${t[2]}`;
  else if((t = k.point.match(/(?:FCB to|Loop out to|feeder to) (UMS\d\d)/))) dest = t[1];
  return dest ? {direct:[k.board, dest], expand:[dest]} : {direct:[k.board], expand:[k.board]};
}
function areaEquip(a){
  a = String(a || '');
  if(EQUIP.has(a)) return [a];
  const x = CELLS.find(c => c.name === a);
  return x ? [`UPM-${x.code}`,`XFM01-${x.code}`, ...(x.admin ? [] : [`XFM02-${x.code}`])] : [];
}
function makeTouch(equip = [], keys = []){
  const direct = new Set(equip), expand = new Set(equip);
  keys.forEach(id => { const t = keyTouch(id); t.direct.forEach(x => direct.add(x)); t.expand.forEach(x => expand.add(x)); });
  return {direct, expand};
}
const docTouch = d => makeTouch([...(d.equip || []), ...areaEquip(d.area)], d.keys || []);
/* direct = same equipment · connected = one connection away · linked = same ring or feeder group */
function relation(touch, equipList){
  let best = null;
  const rank = {direct:3, connected:2, linked:1};
  const take = (level, on, via) => { if(!best || rank[level] > rank[best.level]) best = {level, on, via}; };
  equipList.forEach(n => {
    if(touch.direct.has(n)){ take('direct', n, ''); return; }
    const near = ADJ.get(n);
    if(near){ for(const e of touch.expand) if(near.has(e)){ take('connected', n, e); break; } }
    for(const g of GROUPS){ if(g.ids.has(n)){ for(const e of touch.expand) if(g.ids.has(e)){ take('linked', n, g.name); break; } } }
  });
  return best;
}
const REL_TEXT = {direct:'Same equipment', connected:'Directly connected', linked:'Same network'};
const relDetail = r => r.level === 'direct' ? eqName(r.on) : r.level === 'connected' ? `${eqName(r.on)} is directly connected to ${eqName(r.via)}` : `${eqName(r.on)} · ${r.via}`;
const isHard = r => r.level === 'direct' || r.level === 'connected';

/* ---------- Saved demo data (this device) ---------- */
const dayOf = ms => stamp(new Date(ms)).slice(0,10);
const todayKey = () => dayOf(Date.now());
const dayLabel = k => { const [y,m,d] = k.split('-').map(Number); return new Date(y, m-1, d).toLocaleDateString('en-GB', {weekday:'long', day:'numeric', month:'long', year:'numeric'}); };
const toInput = s => String(s || '').replace(' ', 'T');
const fromInput = s => String(s || '').replace('T', ' ');
const shortStamp = s => { if(!s) return '—'; return String(s).slice(0,10) === todayKey() ? String(s).slice(11) : String(s).slice(8,10) + '/' + String(s).slice(5,7) + ' ' + String(s).slice(11); };
function seedState(){
  const base = Date.now(), end = new Date(base); end.setHours(23,55,0,0);
  const scale = Math.min(1, (end - base) / (7 * 3600e3)), start = new Date(base); start.setHours(0,0,0,0);
  const t = min => { const d = new Date(Math.max(start.getTime(), base + min * 60000 * (min > 0 ? scale : 1))); d.setMinutes(Math.round(d.getMinutes() / 5) * 5, 0, 0); return stamp(d); };
  const tomorrow = (h, m = 0) => { const d = new Date(base); d.setDate(d.getDate() + 1); d.setHours(h, m, 0, 0); return stamp(d); };
  const lead = 'AP01 (placeholder)';
  const acts = [
    {id:'ACT-001',ref:'ER-2026-0001',type:'POR',status:'Planned',reqBy:'Commissioning team',title:'Energise LV Main Distribution B',equip:['LV|lvt4|LV Main Distribution B'],at:t(150),clearBy:t(-15),until:t(240),owner:'Lead SAP',notes:'Example. Linked documents to be cleared before switching.'},
    {id:'ACT-002',ref:'ER-2026-0002',type:'POR',status:'Planned',reqBy:'Client',title:'Energise Colo 2 Cell 3 XFM01',equip:['XFM01-C2-3'],at:t(180),clearBy:t(40),until:t(300),owner:'Control Engineer',notes:'Example. Commissioning team waiting on this transformer.'},
    {id:'ACT-003',ref:'IR-2026-0001',type:'IR',status:'In progress',reqBy:'Commissioning team',title:'Isolate Colo 4 Cell 3 UPM',equip:['UPM-C4-3'],at:t(60),clearBy:'',until:t(360),owner:'Lead SAP',notes:'Example.'},
    {id:'ACT-004',ref:'ER-2026-0003',type:'POR',status:'Planned',reqBy:'Client',title:'Energise Colo 3 Cell 2 XFM01',equip:['XFM01-C3-2'],at:t(300),clearBy:t(170),until:t(400),owner:'Control Engineer',notes:'Example.'},
    {id:'ACT-005',ref:'CA-2026-0001',type:'Commissioning',status:'Planned',reqBy:'Commissioning team',title:'Load-bank testing, Colo 3 Cell 4',equip:['XFM02-C3-4'],at:t(240),clearBy:t(210),until:t(420),owner:'Lead SAP',notes:'Example. Equipment reserved for commissioning.'},
    {id:'ACT-006',ref:'IR-2026-0002',type:'IR',status:'Planned',reqBy:'Client',title:'Isolate Colo 2 Cell 3 UPM for cable termination',equip:['UPM-C2-3'],at:t(120),clearBy:'',until:t(260),owner:'Control Engineer',notes:'Example. Overlaps the POR on the same cell.'}
  ];
  const lg = (when, who, msg) => [when, who, msg];
  const req = (o) => ({comment:'', reply:'', overrides:[], docId:'', location:'', rams:'', cp:'', notes:'', by:'Requester 1', contact:'+00 000 000 000', ...o});
  return {
    seed:base,
    programmes:{[dayOf(base)]:{draft:JSON.parse(JSON.stringify(acts)), published:acts, rev:1, by:lead, at:t(-30), log:[[t(-30), lead, 'Revision 1 published after the coordination meeting']]}},
    requests:[
      req({id:'DR-2026-0047',status:'Declined',doc:'LOA',company:'Contractor C',equip:['UMS12'],location:'UMS12',work:'Survey of UMS12 cable basement',rams:'RAMS-C-118',start:t(30),end:t(120),comment:'RAMS has been superseded. Submit a new request with the current revision.',reviewer:'AP02',created:t(-300),log:[lg(t(-300),'Contractor C','Request submitted'),lg(t(-200),'AP02','Declined: RAMS has been superseded. Submit a new request with the current revision.')]}),
      req({id:'DR-2026-0046',status:'Deferred',doc:'HVPTW',company:'Contractor B',equip:['UPM-C4-3'],location:'Colo 4 · Cell 3',work:'Vacuum ring switch maintenance',rams:'RAMS-B-204',cp:'CP14',start:t(120),end:t(300),comment:'Held until the planned isolation is complete.',reviewer:'AP02',created:t(-240),log:[lg(t(-240),'Contractor B','Request submitted'),lg(t(-120),'AP02','Deferred: held until the planned isolation is complete.')]}),
      req({id:'DR-2026-0045',status:'Accepted for planning',doc:'HVPTW',company:'Contractor A',equip:['XFM02-C5-1'],location:'Colo 5 · Cell 1',work:'XFM02 maintenance',rams:'RAMS-A-311',cp:'CP09',start:t(30),end:t(330),reviewer:'AP01',created:t(-180),log:[lg(t(-180),'Contractor A','Request submitted'),lg(t(-60),'AP01','Review complete. Accepted for planning. This is not permission to work or authority to issue a safety document.')]}),
      req({id:'DR-2026-0044',status:'Information required',doc:'SFT',company:'Contractor A',equip:['UPM-C5-2'],location:'Colo 5 · Cell 2',work:'VLF test on outgoing cable',rams:'',cp:'CP11',start:tomorrow(9),end:tomorrow(15),comment:'Please add the RAMS reference and the test voltage.',reviewer:'AP02',created:t(-150),log:[lg(t(-150),'Contractor A','Request submitted'),lg(t(-100),'AP02','Information requested: please add the RAMS reference and the test voltage.')]}),
      req({id:'DR-2026-0043',status:'Under review',doc:'HVPTW',company:'Contractor C',equip:['UPM-C3-1'],location:'Colo 3 · Cell 1',work:'Protection relay replacement',rams:'RAMS-C-124',cp:'CP16',start:t(120),end:t(320),reviewer:'AP02',created:t(-90),log:[lg(t(-90),'Contractor C','Request submitted'),lg(t(-40),'AP02','Review started')]}),
      req({id:'DR-2026-0042',status:'New',doc:'LVPTW',company:'Contractor B',equip:['LV|lvt4|ATS bank A'],location:'LV switchroom A',work:'Circuit breaker maintenance',rams:'RAMS-B-207',cp:'CP18',start:tomorrow(8),end:tomorrow(16),created:t(-30),log:[lg(t(-30),'Contractor B','Request submitted')]}),
      req({id:'DR-2026-0041',status:'New',doc:'HVPTW',company:'Contractor A',equip:['XFM01-C2-3'],location:'Colo 2 · Cell 3',work:'XFM01 maintenance, oil sample and inspection',rams:'RAMS-A-312',cp:'CP10',start:t(60),end:t(240),created:t(-15),log:[lg(t(-15),'Contractor A','Request submitted')]})
    ]
  };
}
let STATE = null, STATE_SAVES = true;
function migrateActs(){
  Object.values(STATE.programmes || {}).forEach(p => ['draft','published'].forEach(k => (p[k] || []).forEach(a => {
    if(a.type === 'Energisation') a.type = 'POR'; if(a.type === 'Isolation') a.type = 'IR';
    if(/^POR-/.test(a.ref || '')) a.ref = a.ref.replace(/^POR-/, 'ER-');
    a.status = a.status || 'Planned'; a.reqBy = a.reqBy || 'Commissioning team'; a.ref = a.ref || a.id;
  })));
}
function loadState(){
  try { const s = JSON.parse(localStorage.getItem(V8_KEY) || 'null'); if(s && s.requests){ STATE = s; migrateActs(); return; } } catch(_){}
  STATE = seedState(); saveState();
}
function saveState(){ try { localStorage.setItem(V8_KEY, JSON.stringify(STATE)); STATE_SAVES = true; } catch(_) { STATE_SAVES = false; } return STATE_SAVES; }
const reqById = id => STATE.requests.find(r => r.id === id);
const visibleRequests = () => STATE.requests;
const reqUrl = id => U(`request.html?id=${encodeURIComponent(id)}`);
const reqLink = id => `<a class="mono" href="${reqUrl(id)}">${esc(id)}</a>`;
const eqUrl = id => U(`equipment.html?id=${encodeURIComponent(id)}`);
const eqLink = id => STAFF ? `<a class="plink" href="${eqUrl(id)}">${esc(eqName(id))}</a>` : esc(eqName(id));
const leadPeople = () => DATA.ap.filter(a => a.lead && a.status === 'Active');
const whoNow = () => ME ? ME.name : (leadPeople()[0] || {name:'Lead SAP'}).name;
const docTypeName = t => (TYPES.find(x => x[1] === t) || [t])[0];
const docTypeShort = t => ({HVPTW:'HV PTW', LVPTW:'LV PTW', SFT:'SFT', LOA:'LOA'}[t] || t);
const programmeOf = day => STATE.programmes[day];
const isPublished = day => { const p = programmeOf(day); return Boolean(p && p.rev); };
const ACTIVE_ACT = a => !['Complete','Postponed','Cancelled'].includes(a.status || 'Planned');
const publishedToday = () => isPublished(todayKey()) ? programmeOf(todayKey()).published.filter(ACTIVE_ACT) : [];
const TYPE_LABEL = {POR:'Energisation request (ER)', IR:'Isolation Request (IR)', Commissioning:'Commissioning activity', Testing:'Testing', Restriction:'Restriction'};
const TYPE_PREFIX = {POR:'ER', IR:'IR', Commissioning:'CA', Testing:'TA', Restriction:'RS'};
const ACT_STATUS = ['Planned','In progress','Complete','Postponed','Cancelled'];
/* Overlap: two programme items on the same or connected equipment at the same time. */
function programmeOverlaps(list){
  const act = list.filter(ACTIVE_ACT), out = [];
  for(let i = 0; i < act.length; i++) for(let j = i + 1; j < act.length; j++){
    const a = act[i], b = act[j];
    if(actStart(a) > actEnd(b) || actStart(b) > actEnd(a)) continue;
    const rel = relation(makeTouch(a.equip), b.equip);
    if(rel) out.push({a, b, rel});
  }
  return out;
}
const actStart = a => expiryMillis(a.clearBy || a.at), actEnd = a => expiryMillis(a.until || a.at);

/* The check: does this work overlap a restriction on the published programme? */
function daysBetween(from, to){
  const out = [], d = new Date(from); d.setHours(0,0,0,0);
  for(let i = 0; i < 14 && d.getTime() <= to; i++){ out.push(dayOf(d.getTime())); d.setDate(d.getDate() + 1); }
  return out;
}
function conflictCheck(touch, from, to){
  const items = [], unpublished = [];
  daysBetween(from, to).forEach(day => {
    if(!isPublished(day)){ unpublished.push(day); return; }
    const p = programmeOf(day);
    p.published.filter(ACTIVE_ACT).forEach(a => {
      if(actStart(a) > to || actEnd(a) < from) return;
      const rel = relation(touch, a.equip);
      if(rel) items.push({a, rel, day, sig:`${a.id}@${day}.r${p.rev}`});
    });
  });
  return {items, unpublished};
}
const reqWindow = r => [expiryMillis(r.start), expiryMillis(r.end)];
const reqCheck = r => conflictCheck(makeTouch(r.equip), ...reqWindow(r));
const overriddenSigs = r => new Set((r.overrides || []).flatMap(o => o.sigs));
const unresolvedHard = (r, chk) => { const ok = overriddenSigs(r); return chk.items.filter(i => isHard(i.rel) && !ok.has(i.sig)); };
const reqDocs = r => { const t = makeTouch(r.equip); return allDocs().filter(d => (d.status === 'Live' || d.status === 'Pending issue')).map(d => ({d, rel:relation(docTouch(d), [...t.direct])})).filter(x => x.rel && isHard(x.rel)); };
const OPEN_STATUSES = ['New','Under review','Information required','Accepted for planning','Deferred'];
function checkLabel(r){
  if(!OPEN_STATUSES.includes(r.status)) return '';
  const c = reqCheck(r);
  if(unresolvedHard(r, c).length) return 'Conflict';
  if(c.items.some(i => !isHard(i.rel))) return 'Review link';
  if(c.unpublished.length) return 'Not checked';
  return c.items.length ? 'Override recorded' : 'No conflict recorded';
}
function clearanceRows(){
  const now = Date.now();
  return publishedToday().filter(a => a.clearBy).map(a => {
    const docs = allDocs().filter(d => d.status === 'Live' || d.status === 'Pending issue').map(d => ({d, rel:relation(docTouch(d), a.equip)})).filter(x => x.rel);
    const must = docs.filter(x => isHard(x.rel)), check = docs.filter(x => !isHard(x.rel));
    const ms = expiryMillis(a.clearBy);
    const state = !must.length ? 'No documents recorded' : ms <= now ? 'Overdue' : ms - now <= 2 * 3600e3 ? 'Due soon' : 'Planned';
    return {a, must, check, ms, state};
  }).sort((x, y) => x.ms - y.ms);
}
function eqStatuses(id){
  const out = [];
  if(allDocs().some(d => (d.status === 'Live' || d.status === 'Pending issue') && docTouch(d).direct.has(id))) out.push('Under active safety document');
  publishedToday().filter(a => a.equip.includes(id)).forEach(a => {
    const s = a.type === 'POR' ? 'Planned energisation' : a.type === 'IR' ? 'Planned isolation' : a.type === 'Restriction' ? 'Restricted' : 'Reserved for commissioning';
    if(!out.includes(s)) out.push(s);
  });
  return out.length ? out : ['Available for assessment'];
}
function programmeBanner(){
  const day = todayKey(), p = programmeOf(day);
  if(!isPublished(day)) return `<div class="prog-banner stale"><b>Today's programme has not been published.</b><span>Programme checks are not reliable until the Lead SAP or Control Engineer publishes it. Treat every item as not checked.</span></div>`;
  return `<div class="prog-banner"><b>Programme revision ${p.rev} published</b><span>${esc(p.by)} · ${esc(shortStamp(p.at))}</span></div>`;
}
function clearanceAlert(){
  const rows = clearanceRows(), over = rows.filter(r => r.state === 'Overdue').length, soon = rows.filter(r => r.state === 'Due soon').length;
  return `<a class="expiry-alert clearance-alert${over ? ' has-expired' : ''}" href="${U('clearance.html')}"><span class="expiry-alert-title">Clearance deadlines</span><span class="expiry-alert-count">${over + soon}</span>
    <span class="expiry-alert-sub">${!isPublished(todayKey()) ? "Today's programme has not been published" : over ? `${over} overdue${soon ? `, ${soon} due within 2 hours` : ''}` : soon ? `${soon} due within 2 hours` : 'None due within 2 hours'}</span><span class="expiry-alert-arrow">View deadlines →</span></a>`;
}

/* ---------- Equipment picker shared by the request and programme forms ---------- */
function eqOptions(){
  const groups = new Map();
  EQUIP.forEach(e => { if(!groups.has(e.group)) groups.set(e.group, []); groups.get(e.group).push(e); });
  return `<option value="">Choose equipment</option>` + [...groups].map(([g, list]) => `<optgroup label="${esc(g)}">${list.map(e => `<option value="${esc(e.id)}">${esc(e.name)}</option>`).join('')}</optgroup>`).join('');
}
function eqPicker(selectId, addId, listId, list, onChange){
  const sel = document.getElementById(selectId), ul = document.getElementById(listId);
  const draw = () => { ul.innerHTML = list.map(id => `<li><span class="pl">${esc(eqName(id))}</span><button type="button" data-rm="${esc(id)}" aria-label="Remove ${esc(eqName(id))}">×</button></li>`).join(''); if(onChange) onChange(); };
  document.getElementById(addId).addEventListener('click', () => { if(sel.value && !list.includes(sel.value)){ list.push(sel.value); sel.value = ''; draw(); } });
  ul.addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if(b){ list.splice(list.indexOf(b.dataset.rm), 1); draw(); } });
  draw(); return draw;
}

/* ---------- Document requests ---------- */
function requestsPage(){
  const rows = visibleRequests();
  const n = s => rows.filter(r => r.status === s).length;
  const statuses = ['All', 'New', 'Under review', 'Information required', 'Accepted for planning', 'Deferred', 'Declined', 'Document issued'];
  const hero = pageHero(crumbs('<span>Document requests</span>'), false ? '' : 'AP office register', 'Document requests', false ? 'Submit a request and follow its progress. An accepted request is not permission to work.' : 'Every safety document starts with a request. Review it and check the programme before any planning begins.',
    `<div class="cta" style="margin-top:22px"><a class="btn primary" href="${U('request-new.html')}">New request</a></div>`);
  const main = `<section class="block"><div class="wrap">
    <div class="toolbar slim">
      <label class="search">${I.search}<input id="q" type="search" placeholder="Search reference, equipment or contractor" aria-label="Search requests"></label>
    </div>
    <div class="filters" role="group" aria-label="Filter by status">${statuses.map((s,i) => `<button type="button" data-f="${esc(s)}" aria-pressed="${i===0}">${esc(s)} <small>${s === 'All' ? rows.length : n(s)}</small></button>`).join('')}</div>
    <div class="count" id="count"></div>
    <div class="tablebox compact"><table><thead><tr><th>Reference</th><th>Status</th><th>Document</th><th>Equipment</th><th>Contractor</th><th>Start</th>${STAFF ? '<th>Programme check</th>' : ''}<th><span style="position:absolute;left:-9999px">Open</span></th></tr></thead><tbody id="rows"></tbody></table></div>
  </div></section>`;
  shell('requests', hero, main);
  let q = '', f = 'All';
  const tb = document.getElementById('rows');
  function draw(){
    const ql = q.toLowerCase();
    const shown = rows.filter(r => (f === 'All' || r.status === f) && (!ql || `${r.id} ${r.company} ${r.work} ${r.location} ${r.equip.map(eqName).join(' ')}`.toLowerCase().includes(ql)));
    document.getElementById('count').textContent = `${shown.length} of ${rows.length} requests`;
    tb.innerHTML = shown.length ? shown.map(r => { const c = STAFF ? checkLabel(r) : ''; return `<tr data-id="${esc(r.id)}" tabindex="0"><td data-label="Reference">${reqLink(r.id)}</td><td data-label="Status">${chip(r.status)}</td><td data-label="Document">${esc(docTypeShort(r.doc))}</td><td data-label="Equipment">${esc(r.equip.map(eqName).join(', '))}</td><td data-label="Contractor">${esc(r.company)}</td><td data-label="Start"><span class="mono">${esc(shortStamp(r.start))}</span></td>${STAFF ? `<td data-label="Programme check">${c ? chip(c) : '—'}</td>` : ''}<td class="go"><span>Open →</span></td></tr>`; }).join('')
      : `<tr><td class="empty" colspan="${STAFF ? 8 : 7}">No requests match.</td></tr>`;
  }
  tb.addEventListener('click', e => { const tr = e.target.closest('tr[data-id]'); if(tr && !e.target.closest('a')) location.href = reqUrl(tr.dataset.id); });
  tb.addEventListener('keydown', e => { const tr = e.target.closest('tr[data-id]'); if(tr && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); location.href = reqUrl(tr.dataset.id); } });
  document.getElementById('q').addEventListener('input', e => { q = e.target.value; draw(); });
  const setF = v => { f = v; document.querySelectorAll('.filters button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.f === v))); draw(); };
  document.querySelectorAll('.filters button').forEach(b => b.addEventListener('click', () => setF(b.dataset.f)));
  document.querySelectorAll('[data-pick]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); setF(a.dataset.pick); }));
  draw();
}
function requestNewPage(){
  const nowStr = stamp();
  const hero = pageHero(crumbs(`<a href="${U('requests.html')}">Document requests</a>`, '<span>New request</span>'), 'Document request', 'New document request', 'Tell the AP office what you need and when. The AP office reviews every request before any planning begins.');
  const main = `<section class="block"><div class="wrap"><form class="docform" id="rform" novalidate>
    <div class="fgroup"><h3>Who</h3><div class="fgrid">
      <label class="f"><span>Contractor *</span><select id="r-company"${ROLE === 'requester' ? ' disabled' : ''}>${opts(CONTRACTORS,'Choose the contractor')}</select></label>
      <label class="f"><span>Requesting person *</span><input id="r-by" type="text" maxlength="80" autocomplete="off"></label>
      <label class="f"><span>Phone or email *</span><input id="r-contact" type="text" maxlength="100" autocomplete="off"></label>
      <label class="f"><span>Proposed recipient (CP) *</span><select id="r-cp">${opts(DATA.cp.filter(c => c.status === 'Active').map(c => [`${c.name} · green lock ${c.id}`, c.id]),'Choose the CP')}</select></label>
    </div></div>
    <div class="fgroup"><h3>Work</h3><div class="fgrid">
      <label class="f"><span>Document requested *</span><select id="r-doc">${opts(TYPES,'Choose a document')}</select></label>
      <label class="f"><span>Work location *</span><select id="r-loc">${opts([...OPTIONS.hvLoc, ...OPTIONS.lvLoc],'Choose the location')}</select></label>
      <div class="f wide"><span>Equipment * <small>Choose from the list so the programme check can match it. Add every item affected.</small></span>
        <div class="addrow"><select id="r-eq">${eqOptions()}</select><button type="button" class="btn ghost small" id="r-add">Add</button></div><ul class="picked" id="r-list"></ul></div>
      <label class="f wide"><span>Work activity *</span><textarea id="r-work" rows="3" maxlength="500"></textarea></label>
      <div class="f wide"><span>Work equipment to be used * <small>From the work equipment register. Items with an expired check or in quarantine cannot be chosen.</small></span>
        <div class="addrow"><select id="r-tool"></select><button type="button" class="btn ghost small" id="r-tadd">Add</button></div><ul class="picked" id="r-tlist"></ul></div>
      <label class="f wide"><span>RAMS reference * <small>Demo only. File upload needs secure storage in the live system.</small></span><input id="r-rams" type="text" maxlength="60" autocomplete="off"></label>
    </div></div>
    <div class="fgroup"><h3>Where the work is, on the drawing *</h3><div id="r-zone"></div></div>
    <div class="fgroup"><h3>When</h3><div class="fgrid">
      <label class="f"><span>Required from *</span><input id="r-start" type="datetime-local"></label>
      <label class="f"><span>Required until *</span><input id="r-end" type="datetime-local"></label>
      <label class="f wide"><span>Notes <small>Optional</small></span><textarea id="r-notes" rows="2" maxlength="500"></textarea></label>
    </div></div>
    <div class="errors" id="errors" role="alert" hidden></div>
    <div class="formfoot"><button type="submit" class="btn primary">Submit request ${I.arrow}</button><a class="btn ghost" href="${U('requests.html')}">Cancel</a></div>
    <p class="hint">Submitting a request does not permit any work and does not reserve any equipment.</p>
  </form></div></section>`;
  shell('requestnew', hero, main);
  const $ = id => document.getElementById(id), equip = [];
  if(ROLE === 'requester'){ $('r-company').value = MY_COMPANY; $('r-by').value = ME.name; }
  const eqDraw = eqPicker('r-eq','r-add','r-list',equip), zone = [], tools = [];
  const tDraw = () => {
    const co = $('r-company').value;
    $('r-tool').innerHTML = opts((STATE.tools || []).filter(t => (!co || t.company === co) && !tools.includes(t.id)).map(t => [`${t.id} · ${t.desc} · ${toolStatus(t)}`, t.id, !toolUsable(t)]), co ? 'Choose an item' : 'Choose the contractor first');
    $('r-tlist').innerHTML = tools.map(id => { const t = toolById(id); return `<li>${toolLink(id)}<span class="pl">${esc(t.desc)} · ${esc(TOOL_CATS[t.cat].check)} due ${esc(fmtDate(t.due))}${t.cert ? ` · certificate ${esc(t.cert)}` : ''}</span>${chip(toolStatus(t))}<button type="button" data-rm-tool="${esc(id)}" aria-label="Remove ${esc(id)}">×</button></li>`; }).join('');
  };
  $('r-company').addEventListener('change', () => { tools.length = 0; tDraw(); });
  $('r-tadd').addEventListener('click', () => { const v = $('r-tool').value, t = toolById(v); if(t && toolUsable(t) && !tools.includes(v)){ tools.push(v); tDraw(); } });
  $('r-tlist').addEventListener('click', e => { const b = e.target.closest('[data-rm-tool]'); if(b){ tools.splice(tools.indexOf(b.dataset.rmTool), 1); tDraw(); } });
  tDraw();
  zoneWidget($('r-zone'), zone, (s, added) => { if(added && s.eq && !equip.includes(s.eq)){ equip.push(s.eq); eqDraw(); } });
  $('rform').addEventListener('submit', e => {
    e.preventDefault();
    const err = [], need = (id, msg) => { if(!$(id).value.trim()) err.push(msg); };
    need('r-company','Choose the contractor.'); need('r-by','Enter the requesting person.'); need('r-contact','Enter a phone number or email.'); need('r-cp','Choose the proposed recipient.');
    need('r-doc','Choose the document requested.'); need('r-loc','Choose the work location.'); need('r-work','Describe the work activity.'); need('r-rams','Enter the RAMS reference.');
    if(!equip.length) err.push('Add at least one item of equipment.');
    if(!tools.length) err.push('Add the work equipment to be used.');
    tools.map(toolById).filter(t => t && !toolUsable(t)).forEach(t => err.push(`${t.id} (${t.desc}) is ${toolStatus(t).toLowerCase()} and cannot be used.`));
    if(!zone.length) err.push('Tap the drawing where the work is.');
    const start = fromInput($('r-start').value), end = fromInput($('r-end').value);
    if(!start || !end) err.push('Enter when the document is required from and until.');
    else if(expiryMillis(end) <= expiryMillis(start)) err.push('The finish must be after the start.');
    else if(expiryMillis(end) <= Date.now()) err.push('The finish must be in the future.');
    const box = $('errors');
    if(err.length){ box.innerHTML = `<b>Before submitting:</b><ul>${err.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`; box.hidden = false; box.scrollIntoView({behavior:'smooth', block:'center'}); return; }
    const yr = new Date().getFullYear(), max = STATE.requests.map(r => +r.id.split('-')[2] || 0).reduce((a,b) => Math.max(a,b), 0);
    const id = `DR-${yr}-${String(max + 1).padStart(4,'0')}`, now = stamp(), company = $('r-company').value;
    STATE.requests.unshift({id, status:'New', doc:$('r-doc').value, company, by:$('r-by').value.trim(), contact:$('r-contact').value.trim(), equip:[...equip], location:$('r-loc').value, work:$('r-work').value.trim(), rams:$('r-rams').value.trim(), tools:[...tools], cp:$('r-cp').value, start, end, notes:$('r-notes').value.trim(), zone:[...zone], comment:'', reply:'', overrides:[], docId:'', created:now, log:[[now, company, 'Request submitted']]});
    if(!saveState()){ box.innerHTML = '<b>Could not save.</b> This browser is blocking storage, for example in a private window.'; box.hidden = false; return; }
    location.href = reqUrl(id) + '&created=1';
  });
}
function checkPanel(r, chk){
  const items = chk.items, ok = overriddenSigs(r);
  const line = i => `<li class="${isHard(i.rel) && !ok.has(i.sig) ? 'hard' : isHard(i.rel) ? 'done' : 'soft'}"><b>${esc(i.a.title)}</b><span>${esc(REL_TEXT[i.rel.level])}: ${esc(relDetail(i.rel))}</span><span>Restricted ${esc(shortStamp(i.a.clearBy || i.a.at))} to ${esc(shortStamp(i.a.until))}${ok.has(i.sig) ? ' · override recorded' : ''}</span></li>`;
  const docs = reqDocs(r);
  const lv = r.equip.some(id => (EQUIP.get(id) || {}).sys === 'LV');
  return `<div class="panel"><h3>Programme check</h3>
    ${chk.unpublished.length ? `<p class="notice-warn"><b>Not checked for ${chk.unpublished.map(d => esc(dayLabel(d))).join(', ')}.</b> No programme has been published for that date, so this must be checked again before issue.</p>` : ''}
    ${items.length ? `<ul class="conflicts">${items.map(line).join('')}</ul>` : !chk.unpublished.length ? '<p>No conflict recorded on the published programme for this equipment and time.</p>' : ''}
    ${docs.length ? `<h4 class="subhead">Existing documents on this equipment</h4><ul class="conflicts">${docs.map(x => `<li class="soft"><b><a class="mono" href="${recUrl(x.d.id)}">${esc(x.d.id)}</a> · ${esc(x.d.status)}</b><span>${esc(REL_TEXT[x.rel.level])}</span></li>`).join('')}</ul>` : ''}
    <p class="hint" style="margin-top:12px">${lv ? 'LV plant is matched by name only until the LV connections are mapped. ' : ''}A clear result means nothing is recorded. It does not show equipment is safe or available.</p></div>`;
}
const CHAIN = ['Request','AP/SAP review','Programme check','Isolation planning','Safety document','Cancellation'];
function chainPanel(r){
  const d = r.docId ? find(r.docId) : null;
  const n = d && d.r.status === 'Cancelled' ? 6 : r.docId ? 5 : r.status === 'Accepted for planning' ? 3 : ['Under review','Information required','Deferred'].includes(r.status) ? 1 : r.status === 'Declined' ? 2 : 1;
  return `<div class="panel"><h3>Traceability</h3><ol class="chain">${CHAIN.map((c,i) => `<li class="${i < n ? 'done' : i === n && r.status !== 'Declined' ? 'now' : ''}">${c}</li>`).join('')}</ol>
    ${r.docId ? `<p style="margin-top:12px">Safety document: <a class="mono" href="${recUrl(r.docId)}">${esc(r.docId)}</a></p>` : ''}</div>`;
}
const REVIEW_CHECKS = ['The proposed work activity is sufficiently described','The RAMS and supporting information are suitable','The equipment is correctly identified','The proposed recipient is appropriately authorised','The requested isolation does not conflict with existing documents','The programme check above has been reviewed','The work can be accommodated within the operational programme'];
function reviewPanel(r, chk){
  if(!CAN_REVIEW) return '';
  const hv = r.equip.some(id => (EQUIP.get(id) || {}).sys === 'HV');
  const aps = DATA.ap.filter(a => a.status === 'Active' && a.id === ME.id);
  const pickAp = `<label class="f"><span>Reviewing AP or SAP *</span><select id="rvAp">${opts(aps.map(a => [`${a.name} · ${a.role} · ${a.auth}`, a.id]), 'Select your name')}</select></label>`;
  if(r.status === 'New') return `<div class="panel"><h3>AP office</h3><p>Start the review to show the rest of the AP office you have this request.</p>${pickAp.replace('<label class="f">','<label class="f" style="margin-top:12px">')}<p class="errors" id="rvErr" hidden></p><button type="button" class="btn primary small" id="rvStart" style="margin-top:12px">Start review</button></div>`;
  if(['Information required','Deferred'].includes(r.status)) return `<div class="panel"><h3>AP office</h3><p>${r.status === 'Deferred' ? 'Held. Reopen it when the restriction has cleared.' : 'Waiting on the contractor. You can reopen it if the information arrives another way.'}</p>${pickAp.replace('<label class="f">','<label class="f" style="margin-top:12px">')}<p class="errors" id="rvErr" hidden></p><button type="button" class="btn ghost small" id="rvStart" style="margin-top:12px">Reopen review</button></div>`;
  if(r.status === 'Accepted for planning') return `<div class="panel"><h3>Next step</h3><p>Accepted for planning only. This is not permission to work or authority to issue a safety document.</p><a class="btn primary small" href="${U('new.html')}?request=${encodeURIComponent(r.id)}" style="margin-top:12px">Prepare safety document ${I.arrow}</a></div>`;
  if(r.status !== 'Under review') return '';
  const hard = unresolvedHard(r, chk), soft = chk.items.filter(i => !isHard(i.rel));
  return `<div class="panel"><h3>Review decision</h3>${pickAp}
    <ul class="checks cancel-checks">${REVIEW_CHECKS.map(t => `<li><label><input type="checkbox" class="rvchk"><span>${esc(t)}</span></label></li>`).join('')}
    ${soft.length ? `<li><label><input type="checkbox" class="rvchk"><span>I have reviewed the ${soft.length} linked ${soft.length === 1 ? 'item' : 'items'} on the same network</span></label></li>` : ''}
    ${chk.unpublished.length ? `<li><label><input type="checkbox" class="rvchk"><span>No programme is published for part of this period. It will be checked again before issue</span></label></li>` : ''}</ul>
    <label class="f" style="margin-top:12px"><span>Comment <small>Required unless accepting. The contractor sees this.</small></span><textarea id="rvNote" rows="3" maxlength="500"></textarea></label>
    ${hard.length ? `<p class="notice-warn" style="margin-top:12px"><b>Cannot be accepted yet.</b> ${hard.length} programme ${hard.length === 1 ? 'conflict is' : 'conflicts are'} unresolved. Defer it, ask the contractor to change the time, or ask the Lead SAP or Control Engineer to resolve it.</p>` : ''}
    <p class="errors" id="rvErr" hidden></p>
    <div class="decision"><button type="button" class="btn primary small" data-dec="Accepted for planning"${hard.length ? ' disabled' : ''}>Accept for planning</button><button type="button" class="btn ghost small" data-dec="Information required">Request information</button><button type="button" class="btn ghost small" data-dec="Deferred">Defer</button><button type="button" class="btn ghost small" data-dec="Declined">Decline</button></div></div>`;
}
function overrideHtml(sigs, label){
  const leads = leadPeople();
  return `<div class="panel override"><h3>Resolve programme conflict</h3><p>${esc(label)} Only the Lead SAP or Control Engineer can record this. It does not authorise any switching or work.</p>
    <label class="f" style="margin-top:12px"><span>Authorised person *</span><select id="ovBy">${opts(leads.filter(a => a.id === ME.id).map(a => [`${a.name} · ${a.role}`, a.id]),'Select your name')}</select></label>
    <label class="f" style="margin-top:12px"><span>Reason *</span><textarea id="ovWhy" rows="3" maxlength="500"></textarea></label>
    <p class="errors" id="ovErr" hidden></p><button type="button" class="btn primary small" id="ovSave" style="margin-top:12px">Record resolution</button></div>`;
}
function wireOverride(r, sigs, done){
  const b = document.getElementById('ovSave'); if(!b) return;
  b.addEventListener('click', () => {
    const by = apById(document.getElementById('ovBy').value), why = document.getElementById('ovWhy').value.trim(), err = document.getElementById('ovErr');
    if(!by || !why){ err.textContent = 'Select your name and enter the reason.'; err.hidden = false; return; }
    const now = stamp();
    r.overrides = r.overrides || []; r.overrides.push({at:now, by:by.id, why, sigs});
    r.log.push([now, by.name, `Programme conflict resolved: ${why}`]); saveState(); done();
  });
}
function requestRecPage(){
  const qs = new URLSearchParams(location.search), r = reqById(qs.get('id'));
  if(!r){ shell('requests', pageHero(crumbs(`<a href="${U('requests.html')}">Document requests</a>`), 'Request', 'Request not found', 'Open the register and select a request.'), ''); return; }
  const chk = reqCheck(r), hard = unresolvedHard(r, chk), open = OPEN_STATUSES.includes(r.status);
  document.title = `${r.id} · Controllink by Powertec`;
  const hero = `<section class="hero"><span class="orb" aria-hidden="true"></span><div class="wrap">
    <nav class="crumbs"><a href="${U('index.html')}">Home</a><span>/</span><a href="${U('requests.html')}">Document requests</a><span>/</span><span>${esc(r.id)}</span></nav>
    <div class="rec-head"><div><div class="rec-id">${esc(r.id)}</div><h1 style="font-size:clamp(28px,4.4vw,46px)">${esc(r.work)}</h1></div>${chip(r.status)}</div>
    ${qs.get('created') ? `<p class="saved">${esc(r.id)} submitted to the AP office. This does not permit any work.</p>` : ''}
  </div></section>`;
  const body = fields([['Reference',mono(r.id)],['Status',chip(r.status)],['Document requested',esc(docTypeName(r.doc))],['Contractor',esc(r.company)],['Requested by',esc(r.by)],['Contact',esc(r.contact)],['Equipment',r.equip.map(eqLink).join('<br>'),1],['Work location',esc(r.location)],['Work equipment',toolsField(r.tools),1],['RAMS reference',r.rams ? mono(r.rams) : '<span class="missing-contact">Not provided</span>'],['Work activity',esc(r.work),1],['Proposed recipient',STAFF ? cpLink(r.cp) : esc((cpById(r.cp) || {name:r.cp}).name)],['Submitted',mono(r.created)],['Required from',mono(r.start)],['Required until',mono(r.end)],...(r.notes ? [['Notes',esc(r.notes),1]] : []),...(r.comment ? [['AP office comment',esc(r.comment),1]] : []),...(r.reply ? [['Contractor reply',esc(r.reply),1]] : [])]);
  let side = chainPanel(r);
  if(STAFF) side += (open ? checkPanel(r, chk) : '') + (open ? reviewPanel(r, chk) : '');
  const sigs = hard.map(i => i.sig);
  if(IS_LEAD && open && hard.length) side += overrideHtml(sigs, `${hard.length} programme ${hard.length === 1 ? 'conflict needs' : 'conflicts need'} a recorded decision.`);
  if(ROLE === 'requester' && r.company === MY_COMPANY && r.status === 'Information required') side += `<div class="panel"><h3>Reply to the AP office</h3><label class="f"><span>Your reply *</span><textarea id="crReply" rows="3" maxlength="500"></textarea></label><label class="f" style="margin-top:12px"><span>RAMS reference</span><input id="crRams" type="text" maxlength="60" value="${esc(r.rams)}"></label><p class="errors" id="crErr" hidden></p><button type="button" class="btn primary small" id="crSend" style="margin-top:12px">Send to AP office</button></div>`;
  side += `<div class="panel"><h3>Activity log</h3><ol class="log">${r.log.map(([t,w,m]) => `<li><time>${esc(shortStamp(t))}</time><span><b>${esc(w)}</b> · ${esc(m)}</span></li>`).join('')}</ol></div>`;
  const zoneHtml = `<div class="panel zone-panel"><h3>Where the work is, with every potential infeed</h3><p class="hint">Selected on the drawing by the requester. The AP or SAP assesses these points; the SAP chooses the points of isolation and circuit main earths on the safety document.</p><div id="reqZone"></div></div>`;
  const main = `<section class="block"><div class="wrap"><div class="rec-grid"><div>${body}${zoneHtml}</div><aside class="side">${side}</aside></div><a class="back" href="${U('requests.html')}">← Back to document requests</a></div></section>`;
  shell('requests', hero, main);
  zoneWidget(document.getElementById('reqZone'), [...(r.zone || [])]);
  const rerun = () => location.replace(reqUrl(r.id));
  const $ = id => document.getElementById(id);
  const startBtn = $('rvStart');
  if(startBtn) startBtn.addEventListener('click', () => {
    const a = apById($('rvAp').value), err = $('rvErr');
    if(!a){ err.textContent = 'Select your name.'; err.hidden = false; return; }
    r.status = 'Under review'; r.reviewer = a.id; r.log.push([stamp(), a.name, 'Review started']); saveState(); rerun();
  });
  document.querySelectorAll('[data-dec]').forEach(b => b.addEventListener('click', () => {
    const a = apById($('rvAp').value), err = $('rvErr'), note = $('rvNote').value.trim(), dec = b.dataset.dec;
    const fail = m => { err.textContent = m; err.hidden = false; };
    if(!a) return fail('Select your name.');
    if(dec === 'Accepted for planning'){
      if(unresolvedHard(r, reqCheck(r)).length) return fail('Resolve the programme conflicts first.');
      if(![...document.querySelectorAll('.rvchk')].every(c => c.checked)) return fail('Tick every check before accepting.');
    } else if(!note) return fail('Add a comment so the contractor knows what happens next.');
    r.status = dec; r.reviewer = a.id; r.comment = note;
    r.log.push([stamp(), a.name, dec === 'Accepted for planning' ? `Accepted for planning${note ? `: ${note}` : ''}. Not permission to work or authority to issue a safety document.` : `${dec === 'Information required' ? 'Information requested' : dec}: ${note}`]);
    saveState(); rerun();
  }));
  wireOverride(r, sigs, rerun);
  const cr = $('crSend');
  if(cr) cr.addEventListener('click', () => {
    const v = $('crReply').value.trim(), err = $('crErr');
    if(!v){ err.textContent = 'Enter your reply.'; err.hidden = false; return; }
    r.reply = v; r.rams = $('crRams').value.trim() || r.rams; r.status = 'New'; r.log.push([stamp(), r.company, `Information provided: ${v}`]); saveState(); rerun();
  });
}

/* ---------- Daily programme ---------- */
const ACT_TYPES = Object.entries(TYPE_LABEL).map(([v,l]) => [l, v]);
function actCard(a, day, editable){
  const today = day === todayKey();
  const row = today ? clearanceRows().find(x => x.a.id === a.id) : null;
  const reqs = STATE.requests.filter(r => OPEN_STATUSES.includes(r.status) && relation(makeTouch(r.equip), a.equip) && expiryMillis(r.start) <= actEnd(a) && expiryMillis(r.end) >= actStart(a));
  const state = row && ACTIVE_ACT(a) ? row.state : '';
  const p = programmeOf(day), ov = programmeOverlaps(editable ? p.draft : p.published).filter(o => o.a.id === a.id || o.b.id === a.id);
  return `<details class="act"><summary><span class="act-time mono">${esc(String(a.at).slice(11))}</span><span class="act-main"><b>${esc(a.title)}</b><small><span class="mono">${esc(a.ref || a.id)}</span> · ${esc(a.equip.map(eqName).join(', '))}</small></span><span class="act-side">${chip(a.type)}${a.status && a.status !== 'Planned' ? chip(a.status) : ''}${ov.length ? chip('Overlap') : ''}${state ? chip(state) : ''}</span></summary>
    <div class="act-body">${ov.length ? `<ul class="conflicts" style="margin-top:14px">${ov.map(o => { const other = o.a.id === a.id ? o.b : o.a; return `<li class="${isHard(o.rel) ? 'hard' : 'soft'}"><b>Overlaps ${esc(other.ref || other.id)} · ${esc(other.title)}</b><span>${esc(REL_TEXT[o.rel.level])}. Both run at the same time.</span></li>`; }).join('')}</ul>` : ''}${fields([['Reference',mono(a.ref || a.id)],['Type',esc(TYPE_LABEL[a.type] || a.type)],['Requested by',esc(a.reqBy || '—')],['Status',chip(a.status || 'Planned')],['Equipment affected',a.equip.map(eqLink).join('<br>'),1],['Scheduled time',mono(a.at)],['Documents cleared by',a.clearBy ? mono(a.clearBy) : 'None set'],['Equipment restricted until',mono(a.until)],['Responsible',esc(a.owner)],...(row ? [['Associated safety documents',row.must.length ? row.must.map(x => `<a class="mono" href="${recUrl(x.d.id)}">${esc(x.d.id)}</a>`).join(' ') : 'None recorded',1],...(row.check.length ? [['To check, same network',row.check.map(x => `<a class="mono" href="${recUrl(x.d.id)}">${esc(x.d.id)}</a>`).join(' '),1]] : [])] : []),['Related contractor requests',reqs.length ? reqs.map(r => reqLink(r.id)).join(' ') : 'None',1],...(a.notes ? [['Notes',esc(a.notes),1]] : [])])}
    ${editable ? `<div class="decision"><button type="button" class="btn ghost small" data-edit="${esc(a.id)}">Edit</button><button type="button" class="btn ghost small" data-remove="${esc(a.id)}">Remove</button></div>` : ''}</div></details>`;
}
function programmePage(){
  const qs = new URLSearchParams(location.search), day = /^\d{4}-\d{2}-\d{2}$/.test(qs.get('date') || '') ? qs.get('date') : todayKey();
  if(!STATE.programmes[day] && IS_LEAD) STATE.programmes[day] = {draft:[], published:[], rev:0, by:'', at:'', log:[]};
  const p = programmeOf(day) || {draft:[], published:[], rev:0, log:[]};
  const list = IS_LEAD ? p.draft : p.published;
  const sorted = [...list].sort((a,b) => String(a.at).localeCompare(String(b.at)));
  const changed = IS_LEAD && JSON.stringify(p.draft) !== JSON.stringify(p.published);
  const hero = pageHero(crumbs('<span>Daily programme</span>'), 'Daily operational control', 'Daily programme', esc(dayLabel(day)),
    `<div class="cta" style="margin-top:22px"><label class="f prog-date"><span>Programme date</span><input id="pDate" type="date" value="${day}"></label><button type="button" class="btn ghost small" id="pPrint">Print</button></div>`);
  const status = p.rev ? `<div class="prog-banner"><b>Revision ${p.rev} published</b><span>${esc(p.by)} · ${esc(shortStamp(p.at))}</span></div>` : `<div class="prog-banner stale"><b>Not published.</b><span>Programme checks for this date show as not checked.</span></div>`;
  const form = IS_LEAD ? `<form class="fgroup" id="aform" novalidate><h3 id="aTitle">Add request or activity</h3><div class="fgrid">
      <label class="f"><span>Request type *</span><select id="a-type">${opts(ACT_TYPES,'Choose the type')}</select></label>
      <label class="f"><span>Requested by *</span><select id="a-by">${opts(['Client','Commissioning team','Contractor','Site management'],'Who asked for it')}</select></label>
      <label class="f"><span>Status *</span><select id="a-status">${opts(ACT_STATUS,'Choose')}</select></label>
      <label class="f"><span>Description *</span><input id="a-title" type="text" maxlength="120" autocomplete="off"></label>
      <div class="f wide"><span>Equipment *</span><div class="addrow"><select id="a-eq">${eqOptions()}</select><button type="button" class="btn ghost small" id="a-add">Add</button></div><ul class="picked" id="a-list"></ul></div>
      <label class="f"><span>Scheduled time *</span><input id="a-at" type="time"></label>
      <label class="f"><span>Documents cleared by <small>Optional. The restriction starts here if set.</small></span><input id="a-clear" type="time"></label>
      <label class="f"><span>Restricted until *</span><input id="a-until" type="time"></label>
      <label class="f"><span>Responsible *</span><select id="a-owner">${opts(['Lead SAP','Control Engineer'],'Choose')}</select></label>
      <label class="f wide"><span>Notes <small>Optional</small></span><textarea id="a-notes" rows="2" maxlength="300"></textarea></label>
    </div><p class="errors" id="aErr" hidden style="margin-top:12px"></p><div class="decision"><button type="submit" class="btn primary small" id="aSave">Save to draft</button><button type="button" class="btn ghost small" id="aCancel" hidden>Cancel edit</button></div></form>
    <div class="fgroup publish"><h3>Publish</h3><p>${changed ? 'You have changes that the AP office cannot see until you publish them.' : 'The published programme is up to date.'}</p>
      <label class="f" style="margin-top:12px"><span>Published by *</span><select id="pBy">${opts(leadPeople().filter(a => a.id === ME.id).map(a => [`${a.name} · ${a.role}`, a.id]),'Select your name')}</select></label>
      ${programmeOverlaps(p.draft).length ? '<ul class="checks cancel-checks" style="margin-top:12px"><li><label><input type="checkbox" id="pOv"><span>I have reviewed the overlaps and agreed the order of work</span></label></li></ul>' : ''}
      <p class="errors" id="pErr" hidden style="margin-top:12px"></p><button type="button" class="btn primary small" id="pPublish" style="margin-top:12px"${changed || !p.rev ? '' : ' disabled'}>Publish revision ${p.rev + 1}</button></div>` : '';
  const main = `<section class="block"><div class="wrap">
    ${status}
    ${changed ? '<p class="notice-warn" style="margin-top:12px"><b>Draft changes.</b> You are viewing your draft. Checks use the published revision.</p>' : ''}
    ${(() => { const o = programmeOverlaps(list), h = o.filter(x => isHard(x.rel)).length; return o.length ? `<p class="notice-warn" style="margin-top:12px"><b>${o.length} ${o.length === 1 ? 'overlap' : 'overlaps'} on this programme${h ? `, ${h} on the same or directly connected equipment` : ''}.</b> Open the items marked Overlap and agree an order before work starts.</p>` : ''; })()}
    <div class="acts">${sorted.length ? sorted.map(a => actCard(a, day, IS_LEAD)).join('') : `<p class="empty-box">${IS_LEAD ? 'Nothing entered yet. Add the energisation requests, isolation requests and commissioning activities agreed at the meeting.' : 'No activities have been published for this date.'}</p>`}</div>
    <p class="hint" style="margin-top:14px">The programme shows coordination requirements. It does not replace the Control Engineer's authority or the approved switching process.</p>
    ${form}
    ${(p.log || []).length ? `<div class="panel" style="margin-top:20px"><h3>Programme log</h3><ol class="log">${p.log.map(([t,w,m]) => `<li><time>${esc(shortStamp(t))}</time><span><b>${esc(w)}</b> · ${esc(m)}</span></li>`).join('')}</ol></div>` : ''}
  </div></section>`;
  shell('programme', hero, main);
  const $ = id => document.getElementById(id);
  $('pDate').addEventListener('change', e => { if(e.target.value) location.href = U(`programme.html?date=${e.target.value}`); });
  $('pPrint').addEventListener('click', () => { document.querySelectorAll('details.act').forEach(d => { d.open = true; }); window.print(); });
  if(!IS_LEAD) return;
  const equip = []; let editing = '';
  const redraw = eqPickerRedraw(equip);
  const stampOf = v => `${day} ${v}`;
  $('a-status').value = 'Planned';
  const clearForm = () => { editing = ''; $('aform').reset(); $('a-status').value = 'Planned'; equip.length = 0; redraw(); $('aTitle').textContent = 'Add request or activity'; $('aSave').textContent = 'Save to draft'; $('aCancel').hidden = true; };
  $('aCancel').addEventListener('click', clearForm);
  document.querySelectorAll('[data-edit]').forEach(b => b.addEventListener('click', () => {
    const a = p.draft.find(x => x.id === b.dataset.edit); if(!a) return;
    editing = a.id; $('a-type').value = a.type; $('a-by').value = a.reqBy || ''; $('a-status').value = a.status || 'Planned'; $('a-title').value = a.title; equip.length = 0; equip.push(...a.equip); redraw();
    $('a-at').value = String(a.at).slice(11); $('a-clear').value = String(a.clearBy).slice(11); $('a-until').value = String(a.until).slice(11); $('a-owner').value = a.owner; $('a-notes').value = a.notes || '';
    $('aTitle').textContent = `Edit ${a.title}`; $('aSave').textContent = 'Save changes'; $('aCancel').hidden = false; $('aform').scrollIntoView({behavior:'smooth', block:'start'});
  }));
  document.querySelectorAll('[data-remove]').forEach(b => b.addEventListener('click', () => { p.draft = p.draft.filter(x => x.id !== b.dataset.remove); saveState(); location.reload(); }));
  $('aform').addEventListener('submit', e => {
    e.preventDefault();
    const err = [], at = $('a-at').value, clear = $('a-clear').value, until = $('a-until').value;
    if(!$('a-type').value) err.push('Choose the request type.'); if(!$('a-by').value) err.push('Choose who requested it.'); if(!$('a-title').value.trim()) err.push('Enter a description.'); if(!equip.length) err.push('Add at least one item of equipment.');
    if(!at || !until) err.push('Enter the scheduled time and restricted-until time.');
    else { if(until < at) err.push('Restricted until must be after the scheduled time.'); if(clear && clear > at) err.push('Documents cleared by must be before the scheduled time.'); }
    if(!$('a-owner').value) err.push('Choose who is responsible.');
    if(err.length){ $('aErr').innerHTML = err.map(esc).join('<br>'); $('aErr').hidden = false; return; }
    const rec = {type:$('a-type').value, reqBy:$('a-by').value, status:$('a-status').value || 'Planned', title:$('a-title').value.trim(), equip:[...equip], at:stampOf(at), clearBy:clear ? stampOf(clear) : '', until:stampOf(until), owner:$('a-owner').value, notes:$('a-notes').value.trim()};
    if(editing) Object.assign(p.draft.find(x => x.id === editing), rec);
    else { const max = Object.values(STATE.programmes).flatMap(x => x.draft).map(x => +x.id.split('-')[1] || 0).reduce((a,b) => Math.max(a,b), 0); const pre = TYPE_PREFIX[rec.type], yr = day.slice(0,4), n = Object.values(STATE.programmes).flatMap(x => x.draft).filter(x => String(x.ref || '').startsWith(pre + '-')).map(x => +x.ref.split('-')[2] || 0).reduce((a,b) => Math.max(a,b), 0); p.draft.push({id:`ACT-${String(max + 1).padStart(3,'0')}`, ref:`${pre}-${yr}-${String(n + 1).padStart(4,'0')}`, ...rec}); }
    saveState(); location.reload();
  });
  $('pPublish').addEventListener('click', () => {
    const a = apById($('pBy').value);
    if(!a){ $('pErr').textContent = 'Select your name.'; $('pErr').hidden = false; return; }
    if($('pOv') && !$('pOv').checked){ $('pErr').textContent = 'Confirm you have reviewed the overlaps.'; $('pErr').hidden = false; return; }
    const now = stamp(); p.rev += 1; p.published = JSON.parse(JSON.stringify(p.draft)); p.by = a.name; p.at = now;
    p.log = p.log || []; p.log.push([now, a.name, `Revision ${p.rev} published with ${p.published.length} ${p.published.length === 1 ? 'activity' : 'activities'}`]);
    saveState(); location.reload();
  });
}
function eqPickerRedraw(list){
  const ul = document.getElementById('a-list'), sel = document.getElementById('a-eq');
  const draw = () => { ul.innerHTML = list.map(id => `<li><span class="pl">${esc(eqName(id))}</span><button type="button" data-rm="${esc(id)}" aria-label="Remove ${esc(eqName(id))}">×</button></li>`).join(''); };
  document.getElementById('a-add').addEventListener('click', () => { if(sel.value && !list.includes(sel.value)){ list.push(sel.value); sel.value = ''; draw(); } });
  ul.addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if(b){ list.splice(list.indexOf(b.dataset.rm), 1); draw(); } });
  return draw;
}

/* ---------- Clearance deadlines ---------- */
function clearancePage(){
  const hero = pageHero(crumbs('<span>Clearance deadlines</span>'), 'Daily operational control', 'Clearance deadlines', 'Documents that must be reviewed for cancellation before an activity on the published programme.');
  const main = `<section class="block"><div class="wrap">
    ${programmeBanner()}
    <div class="expiry-notice" style="margin-top:14px"><strong>A deadline never cancels a document.</strong> Passing a deadline does not release equipment or allow any lock to be removed. Cancellation stays subject to the safety rules and physical checks.</div>
    <div id="clearList"></div></div></section>`;
  shell('clearance', hero, main);
  const doc = x => { const c = cpById(recipientId(x.d)), tel = c && c.phone;
    return `<tr><td data-label="Document"><a class="mono" href="${recUrl(x.d.id)}">${esc(x.d.id)} ↗</a></td><td data-label="Recipient">${c ? `<a class="plink" href="${recUrl(c.id)}">${esc(c.name)}</a>` : '—'}</td><td data-label="Status">${chip(x.d.status)}</td><td data-label="Link">${esc(REL_TEXT[x.rel.level])}</td><td data-label="Phone">${tel ? `<a href="tel:${esc(tel.replace(/[^+\d]/g,''))}">${esc(tel)}</a>` : '<span class="missing-contact">Not recorded</span>'}</td></tr>`; };
  const draw = () => {
    const rows = clearanceRows();
    document.getElementById('clearList').innerHTML = rows.length ? rows.map(r => `<article class="clear-card ${r.state === 'Overdue' ? 'over' : ''}"><div class="clear-head"><div><h3>${esc(r.a.title)}</h3><p>${esc(r.a.equip.map(eqName).join(', '))}</p></div>${chip(r.state)}</div>
      <div class="clear-times"><span><small>Planned start</small><b class="mono">${esc(String(r.a.at).slice(11))}</b></span><span><small>Clearance target</small><b class="mono">${esc(String(r.a.clearBy).slice(11))}</b></span><span><small>Outstanding</small><b class="mono">${r.must.length}</b></span></div>
      ${r.must.length || r.check.length ? `<div class="tablebox expiry-table-wrap"><table class="expiry-table"><thead><tr><th>Document</th><th>Recipient</th><th>Status</th><th>Link</th><th>Phone</th></tr></thead><tbody>${[...r.must, ...r.check].map(doc).join('')}</tbody></table></div>` : '<p class="hint">No live documents recorded against this equipment. Physical checks are still required.</p>'}</article>`).join('')
      : '<p class="empty-box" style="margin-top:20px">No clearance deadlines on the published programme.</p>';
  };
  draw(); setInterval(draw, 15000);
}

/* ---------- Equipment availability ---------- */
function equipmentPage(){
  const id = new URLSearchParams(location.search).get('id');
  if(id && EQUIP.has(id)) return equipmentDetail(EQUIP.get(id));
  const rows = [...EQUIP.values()].map(e => ({...e, st:eqStatuses(e.id)}));
  const filters = ['All','Available for assessment','Under active safety document','Planned energisation','Planned isolation','Reserved for commissioning','Restricted'];
  const hero = pageHero(crumbs('<span>Equipment availability</span>'), 'Daily operational control', 'Equipment availability', 'Select an item to see its requests, documents, keys, planned activities and deadlines in one place.');
  const main = `<section class="block"><div class="wrap">${programmeBanner()}
    <p class="expiry-notice" style="margin-top:14px"><strong>Planning indicators only.</strong> These show what is recorded. They are not verified electrical states.</p>
    <div class="toolbar slim"><label class="search">${I.search}<input id="q" type="search" placeholder="Search equipment" aria-label="Search equipment"></label></div>
    <div class="filters" role="group" aria-label="Filter by planning status">${filters.map((s,i) => `<button type="button" data-f="${esc(s)}" aria-pressed="${i===0}">${esc(s)}</button>`).join('')}</div>
    <div class="count" id="count"></div><div class="tablebox compact"><table><thead><tr><th>Equipment</th><th>Group</th><th>System</th><th>Planning status</th><th><span style="position:absolute;left:-9999px">Open</span></th></tr></thead><tbody id="rows"></tbody></table></div></div></section>`;
  shell('equipment', hero, main);
  let q = '', f = 'All'; const tb = document.getElementById('rows');
  const draw = () => {
    const ql = q.toLowerCase(), shown = rows.filter(r => (f === 'All' || r.st.includes(f)) && (!ql || `${r.name} ${r.group}`.toLowerCase().includes(ql)));
    document.getElementById('count').textContent = `${shown.length} of ${rows.length} items`;
    tb.innerHTML = shown.length ? shown.map(r => `<tr data-id="${esc(r.id)}" tabindex="0"><td data-label="Equipment"><a class="plink" href="${eqUrl(r.id)}">${esc(r.name)}</a></td><td data-label="Group">${esc(r.group)}</td><td data-label="System">${sys(r.sys)}</td><td data-label="Planning status">${r.st.map(chip).join(' ')}</td><td class="go"><span>Open →</span></td></tr>`).join('') : '<tr><td class="empty" colspan="5">No equipment matches.</td></tr>';
  };
  tb.addEventListener('click', e => { const tr = e.target.closest('tr[data-id]'); if(tr && !e.target.closest('a')) location.href = eqUrl(tr.dataset.id); });
  tb.addEventListener('keydown', e => { const tr = e.target.closest('tr[data-id]'); if(tr && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); location.href = eqUrl(tr.dataset.id); } });
  document.getElementById('q').addEventListener('input', e => { q = e.target.value; draw(); });
  document.querySelectorAll('.filters button').forEach(b => b.addEventListener('click', () => { f = b.dataset.f; document.querySelectorAll('.filters button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); draw(); }));
  draw();
}
function equipmentDetail(e){
  const one = makeTouch([e.id]);
  const docs = allDocs().filter(d => d.status === 'Live' || d.status === 'Pending issue').map(d => ({d, rel:relation(docTouch(d), [e.id])})).filter(x => x.rel);
  const keys = DATA.keys.filter(k => keyTouch(k.id).direct.includes(e.id));
  const acts = publishedToday().map(a => ({a, rel:relation(one, a.equip)})).filter(x => x.rel);
  const reqs = STATE.requests.filter(r => OPEN_STATUSES.includes(r.status) && relation(makeTouch(r.equip), [e.id]));
  const near = [...(ADJ.get(e.id) || [])];
  const hero = pageHero(crumbs(`<a href="${U('equipment.html')}">Equipment availability</a>`, `<span>${esc(e.name)}</span>`), `${e.sys} · ${esc(e.group)}`, esc(e.name), '', `<div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">${eqStatuses(e.id).map(chip).join('')}</div>`);
  const list = (title, html) => `<div class="panel"><h3>${title}</h3>${html}</div>`;
  const main = `<section class="block"><div class="wrap">${programmeBanner()}
    <div class="eq-grid">
    ${list('Planned activities today', acts.length ? `<ul class="conflicts">${acts.map(x => `<li class="${isHard(x.rel) ? 'hard' : 'soft'}"><b>${esc(x.a.title)}</b><span>${esc(REL_TEXT[x.rel.level])}${x.rel.level === 'direct' ? '' : `: ${esc(relDetail(x.rel))}`}</span><span>${esc(String(x.a.at).slice(11))}${x.a.clearBy ? ` · clear by ${esc(String(x.a.clearBy).slice(11))}` : ''} · restricted until ${esc(shortStamp(x.a.until))}</span></li>`).join('')}</ul>` : '<p>None published.</p>')}
    ${list('Active safety documents', docs.length ? `<ul class="conflicts">${docs.map(x => `<li class="soft"><b><a class="mono" href="${recUrl(x.d.id)}">${esc(x.d.id)}</a> · ${esc(x.d.status)}</b><span>${esc(REL_TEXT[x.rel.level])}</span></li>`).join('')}</ul>` : '<p>None recorded.</p>')}
    ${list('Document requests', reqs.length ? `<div class="links">${reqs.map(r => reqLink(r.id)).join(' ')}</div>` : '<p>None open.</p>')}
    ${list('Allocated keys', keys.length ? `<div class="links">${keys.map(k => `<a href="${recUrl(k.id)}" class="lockpill ${lockKind(k.id)}${k.status === 'In cabinet' ? '' : ' keyout'}" title="${esc(k.status)}">${esc(k.id)}</a>`).join('')}</div><p class="hint" style="margin-top:10px">${keys.filter(k => k.status !== 'In cabinet').length} of ${keys.length} not in the cabinet.</p>` : '<p>No dedicated locks.</p>')}
    ${list('Directly connected equipment', near.length ? near.map(eqLink).join('<br>') : `<p>${e.sys === 'LV' ? 'LV connections are not mapped yet.' : 'None recorded.'}</p>`)}
    </div>
    <p class="hint" style="margin-top:14px">Planning and document-control indicators only, not verified electrical states.</p>
    <a class="back" href="${U('equipment.html')}">← Back to equipment availability</a></div></section>`;
  shell('equipment', hero, main);
}

/* ---------- System process and application ----------
   These pages use the same header, menu and footer as the rest of the site. */
function guidePage(){
  const key = document.body.dataset.page, tp = document.getElementById('gc');
  const part = k => tp ? tp.content.querySelector(`[data-k="${k}"]`).innerHTML : '';
  const label = 'System process &amp; application';
  if(key === 'guide'){
    const hero = pageHero(crumbs(`<span>${label}</span>`), 'Training and reference', 'System process and application', 'How the physical system, the operating procedure and the application work together.');
    const tiles = GUIDE_NAV.slice(4).map(([h,l,,d],i) => `<a href="${U(h)}"><strong>${l}</strong><span>${d}</span><i>→</i></a>`).join('');
    const main = `<section class="block registers-page"><div class="wrap">
      <div class="launch-grid three">
        <a class="launch" href="${U('guide-demo-video.html')}"><span class="launch-img" style="background-image:url('site-setup-demo-poster.jpg')" aria-hidden="true"></span><span class="launch-copy"><span class="launch-tag">Video 1</span><strong>Site set up demo</strong><span class="launch-desc">Cabinets, keys, lockout boxes, drawings and the drafted documents</span></span><span class="launch-arrow" aria-hidden="true">→</span></a>
        <a class="launch" href="${U('guide-app-video.html')}"><span class="launch-img" style="background-image:url('app-system-process-poster.jpg')" aria-hidden="true"></span><span class="launch-copy"><span class="launch-tag">Video 2</span><strong>App system and process</strong><span class="launch-desc">Request, drafted document, SAP verification, issue and cancellation</span></span><span class="launch-arrow" aria-hidden="true">→</span></a>
        <a class="launch" href="${U('guide-equipment-video.html')}"><span class="launch-img" style="background-image:url('equipment-network-system-poster.jpg')" aria-hidden="true"></span><span class="launch-copy"><span class="launch-tag">Video 3</span><strong>Equipment, live network and the full system</strong><span class="launch-desc">Work equipment, amendments, the live network and what comes next</span></span><span class="launch-arrow" aria-hidden="true">→</span></a>
      </div>
      <div class="registers-intro" style="margin-top:34px"><div><div class="eyebrow">Guidance</div><h2>The process in detail</h2><p>Read the sections in order, or go directly to the one you need.</p></div></div>
      <div class="dashboard-links registers-grid">${tiles}</div></div></section>`;
    shell(key, hero, main); return;
  }
  const hero = pageHero(crumbs(`<a href="${U('guide.html')}">${label}</a>`, `<span>${part('h1')}</span>`), part('eb'), part('h1'), part('lead'));
  shell(key, hero, `<section class="block"><div class="wrap gc">${part('body')}</div></section>`);
}

/* ==========================================================================================
   Version 14 · Controllink by Powertec
   Electronic safety documents, e-signatures, rule checks, isolation and energisation requests,
   additional precautions register, site rule references, A4 print.
   ========================================================================================== */

/* ---------- Rule references ----------
   Wording is Powertec's own. The default references follow the DNO rules supplied for the
   demonstration; each site replaces them with its own safety rule numbers on the Site safety rules page. */
const RULES = [
  {k:'issueAuth', text:'A PTW or SFT is issued, and cancelled, only by an SAP.', ref:'4.6.1(a), 4.6.3(b)'},
  {k:'loaAuth', text:'An LOA is issued, and cancelled, by an SAP or by an AP specially authorised for LOAs.', ref:'4.8.1(a), 4.8.3'},
  {k:'ceAuth', text:'A PTW is issued only with the Control Engineer\'s authority, and the Control Engineer is told when it is cancelled.', ref:'4.6.1(b), 4.6.3(b)'},
  {k:'dead', text:'The apparatus is dead.', ref:'4.1.1(a)'},
  {k:'isolated', text:'The apparatus is isolated and locked off from every point of supply, including voltage and auxiliary transformers, common neutral earthing equipment and any other source.', ref:'4.1.1(b)'},
  {k:'caution', text:'A caution notice is fixed at every point of isolation.', ref:'4.1.1(b)'},
  {k:'earthed', text:'The apparatus is connected to earth by approved means at every point of disconnection of the HV supply, or between those points and the point of work.', ref:'4.1.1(c)'},
  {k:'screened', text:'Screens are fitted where needed, and danger notices are fixed on and next to live apparatus.', ref:'4.1.1(d)'},
  {k:'identified', text:'The apparatus has been identified at the point of work by approved means.', ref:'4.1.1(e)'},
  {k:'conversant', text:'The issuer and the recipient both fully understand the parts of the system involved.', ref:'4.1.1(f)'},
  {k:'receipt', text:'The recipient has read the document, explained back the safe working area, the work and the precautions, and will brief the working party.', ref:'4.6.2(a), 4.8.2(a)'},
  {k:'cpOnly', text:'The recipient is a competent person and keeps the document with them while the work is carried out.', ref:'4.6.2(b), 4.8.2(b)'},
  {k:'parties', text:'Each working party has its own document, cross-referenced to the others.', ref:'4.6.2(c), 4.8.2(c)'},
  {k:'sftPtw', text:'An SFT is not issued while a PTW on the same apparatus is live. Each such PTW is first cleared and cancelled, or suspended.', ref:'4.6.3(a)(ii)'},
  {k:'clearance', text:'At clearance the recipient records whether gear and tools have been removed, whether additional earths are removed or accounted for, and whether the work is complete.', ref:'4.6.3(b)'},
  {k:'cme', text:'Circuit main earths stay on until every PTW that relies on them is cancelled.', ref:'4.6.3(c)'},
  {k:'suspend', text:'Suspending a PTW follows the approved procedure.', ref:'4.6.4'},
  {k:'transfer', text:'Transferring a document to another competent person follows the approved procedure.', ref:'4.6.5'},
  {k:'loaDuration', text:'An LOA stays in force no longer than the work needs.', ref:'PG4.1'},
  {k:'loaCe', text:'The Control Engineer records the issue and cancellation of an LOA where the work could affect the system or strict access control is needed.', ref:'PG4.2'}
];
const ruleRef = k => { const o = (STATE.ruleRefs || {})[k]; return o != null ? o : (RULES.find(r => r.k === k) || {}).ref || ''; };
const ruleText = k => (RULES.find(r => r.k === k) || {}).text || '';
const refTag = k => ruleRef(k) ? `<span class="rref">Rule ${esc(ruleRef(k))}</span>` : '';

/* ---------- Additional precautions (starting list; the SAP adds to it) ---------- */
const PREC_SEED = [
  ['Personal supervision by the SAP for access to orifices or busbars. The SAP indicates the access and proves the conductors dead before access is allowed.','WB1.2',false],
  ['Prove dead by closing earth switches, and check spouts with an approved voltage indicator.','WB1.6.2(d)',false],
  ['Additional earth applied to spare panels with cables made off.','WB1.6.2',false],
  ['Spout shutters on withdrawable apparatus locked.','WB1.1',false],
  ['"Circuit in Commission" notices on adjacent panels, with a transparent cover where they are not screened.','WB5.1.3',false],
  ['"Protection Abnormal" notice attached.','WB5.2',true],
  ['Auxiliary and battery supplies made dead or shrouded.','WB4, WB5.1.1',false],
  ['Approved insulated tools and PPE to be used.','WB5.1.2',false],
  ['SF6 equipment: notice displayed, and precautions taken where gas could build up.','WB1.5.4',false],
  ['Battery energy storage units isolated from the system.','WB3.5',false],
  ['Additional earths applied to capacitors.','WB3.4',false],
  ['Oil: spills avoided and contamination controlled, with PPE as required.','WB1.3',false],
  ['Cable identified and proved dead by spiking. The Control Engineer agrees to the spiking.','WC3.1.3',true],
  ['Control Engineer informed before work on auxiliary batteries.','WB4.2',true],
  ['Control Engineer informed before work on protection or auxiliary wiring.','WB5, WB5.2',true],
  ['Barriers and signs at the boundary of the work area.','',false]
].map(([text, ref, ce], i) => ({id:`PR-${String(i+1).padStart(3,'0')}`, text, ref, ce, by:'Starting list', at:'', status:'Active'}));
const precById = id => (STATE.precautions || []).find(p => p.id === id);
const activePrecautions = () => (STATE.precautions || []).filter(p => p.status !== 'Retired');

const LOA_TYPES = ['Work near, but outside the working and access clearance from, exposed live HV conductors','Work on plant operated by, or containing, compressed air or other gases','Other access or work under an approved procedure'];

/* ---------- People and helpers ---------- */
const personOf = id => apById(id) || cpById(id) || REQUESTERS.find(r => r.id === id) || null;
const personName = id => (personOf(id) || {name:id || ''}).name;
const roleName = () => ROLE === 'sap' ? (ME.lead ? 'SAP · Lead SAP / Control Engineer' : 'SAP') : ROLE === 'ap' ? (ME.loa ? 'AP · LOA authorised' : 'AP') : ROLE === 'cp' ? 'Competent person' : 'Requester';
const fmtDate = s => s ? `${String(s).slice(8,10)}/${String(s).slice(5,7)}/${String(s).slice(0,4)}` : '';
const isEarth = id => /earth switch/i.test((DATA.keys.find(k => k.id === id) || {}).point || '');
const lockPoint = id => { const k = DATA.keys.find(x => x.id === id); return k ? `${k.board} · ${k.point}` : id; };
const HOLDING = ['Live','Suspended','Cleared'];
const canIssue = set => set === 'loa' ? CAN_LOA : IS_SAP;
const today10 = () => stamp().slice(0,10);

/* Give every document the electronic fields, including the example records. */
function normaliseDocs(){
  ISO_SETS.forEach(set => DATA[set].forEach(d => {
    if(!d.poi){ d.poi = (d.keys || []).filter(id => !isEarth(id)); d.cme = (d.keys || []).filter(isEarth); }
    if(!d.precautions) d.precautions = [];
    if(!d.start && d.issued) d.start = d.issued;
  }));
  DATA.loa.forEach(d => {
    if(d.access == null){ d.access = d.area; d.loaWork = d.reason; d.precAccess = d.bounds; d.precPlant = d.precPlant || ''; d.precEnv = d.precEnv || ''; }
    if(!d.precautions) d.precautions = [];
    if(!d.start && d.issued) d.start = d.issued;
  });
}

/* ---------- Electronic signatures ---------- */
function sigHtml(key, label, who){
  return `<div class="sig" data-sig="${key}"><div class="sig-head"><span>${esc(label)}</span><button type="button" class="sig-clear" data-sig-clear>Clear</button></div>
    <canvas width="600" height="170" aria-label="${esc(label)}: sign here"></canvas><div class="sig-who">${esc(who || '')}</div></div>`;
}
function wireSigs(root = document){
  const pads = {};
  root.querySelectorAll('.sig').forEach(el => {
    const c = el.querySelector('canvas'), x = c.getContext('2d'); let drawn = false, down = false, last = null;
    x.lineWidth = 2.6; x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = x.fillStyle = '#0d1b2a';
    const pos = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * c.width / r.width, (e.clientY - r.top) * c.height / r.height]; };
    c.addEventListener('pointerdown', e => { down = true; last = pos(e); try { c.setPointerCapture(e.pointerId); } catch(_){} x.beginPath(); x.arc(last[0], last[1], 1.3, 0, 7); x.fill(); drawn = true; e.preventDefault(); });
    c.addEventListener('pointermove', e => { if(!down) return; const p = pos(e); x.beginPath(); x.moveTo(last[0], last[1]); x.lineTo(p[0], p[1]); x.stroke(); last = p; drawn = true; e.preventDefault(); });
    ['pointerup','pointercancel'].forEach(t => c.addEventListener(t, () => { down = false; }));
    el.querySelector('[data-sig-clear]').addEventListener('click', () => { x.clearRect(0, 0, c.width, c.height); drawn = false; });
    pads[el.dataset.sig] = () => drawn ? c.toDataURL('image/png') : '';
  });
  return pads;
}
const mySig = img => ({by:ME.id, name:ME.name, role:roleName(), at:stamp(), img});
const cpSig = (id, img) => { const c = cpById(id) || {name:id}; return {by:id, name:c.name, role:'Competent person', at:stamp(), img}; };

/* ---------- Document sheet (screen and A4 print) ---------- */
const DOC_TITLE = {hvptw:'HV Permit to Work', lvptw:'LV Permit to Work', sft:'Sanction for Test', loa:'Limitation of Access'};
function sigCell(s){
  if(!s) return '<span class="sh-sig empty">Not signed</span>';
  return `<span class="sh-sig">${s.img ? `<img src="${s.img}" alt="Signature of ${esc(s.name)}">` : '<i>Example record, no signature image</i>'}<span>${esc(s.name)} · ${esc(s.role)}</span></span>`;
}
const signRow = (s, label) => `<div class="sh-signrow"><div class="sh-signbox"><small>${label}</small>${sigCell(s)}</div><div><small>Time</small><b>${s ? esc(String(s.at).slice(11)) : ''}</b></div><div><small>Date</small><b>${s ? esc(fmtDate(s.at)) : ''}</b></div></div>`;
const choice = (opts2, v) => opts2.map(o => v ? (o === v ? `<b>${esc(o)}</b>` : `<s>${esc(o)}</s>`) : esc(o)).join(' / ');
function lockTable(ids, box){
  if(!ids || !ids.length) return '<p class="sh-none">None recorded</p>';
  return `<table class="sh-table"><thead><tr><th>Point</th><th>Safety lock</th><th>Lockout box</th></tr></thead><tbody>${ids.map(id => `<tr><td>${esc(lockPoint(id))}</td><td><b>${esc(id)}</b></td><td>${esc(box || '—')}</td></tr>`).join('')}</tbody></table>`;
}
function precList(d){
  const list = (d.precautions || []).map(precById).filter(Boolean);
  const items = list.map(p => `<li>${esc(p.text)}${p.ref ? ` <small>(${esc(p.ref)})</small>` : ''}</li>`).join('');
  return (items ? `<ol class="sh-prec">${items}</ol>` : '<p class="sh-none">None</p>') + (d.precNote ? `<p class="sh-text">${esc(d.precNote)}</p>` : '');
}
function docSheet(r, set){
  const S = r.sigs || {}, loa = set === 'loa', sft = set === 'sft';
  const rec = recipientId(r), issuer = S.issue ? S.issue.name : r.ap ? personName(r.ap) : '';
  const head = (n) => `<header class="sh-head"><div><b>${DOC_TITLE[set]}</b><small>Controllink by Powertec · site electrical safety rules apply</small></div><div class="sh-no"><small>No.</small><b>${esc(r.id)}</b></div></header>`;
  const foot = (n) => `<footer class="sh-foot"><span>${esc(r.id)} · ${DOC_TITLE[set]}</span><span>Page ${n} of 2</span></footer>`;
  const dur = `<div class="sh-dur"><span>Task duration</span><b>${esc(shortStampFull(r.start))}</b><span>to</span><b>${esc(shortStampFull(r.expiry))}</b></div>`;
  const to = `<div class="sh-line"><small>Issued by</small><b>${esc(issuer || '—')}</b><small>To</small><b>${esc(personName(rec) || '—')}</b></div>`;
  const ce = r.ceAuth ? `<p class="sh-ce">Control Engineer's authority: <b>${esc(personName(r.ceAuth.by))}</b> at ${esc(shortStampFull(r.ceAuth.at))}</p>` : '';
  let p1;
  if(loa){
    p1 = `${to}<p class="sh-lead">Permission is given to carry out the work described below.</p>
      <h5>Location</h5><p class="sh-text">${esc(r.area || '')}</p>
      <h5>Access to</h5><p class="sh-text">${esc(r.access || '')}</p>
      <h5>Work to be done</h5><p class="sh-text">${esc(r.loaWork || '')}</p>
      <h5>Safety precautions applicable</h5>
      <p class="sh-text"><small>a) Plant and apparatus</small> ${esc(r.precPlant || '—')}</p><p class="sh-text"><small>b) Environment</small> ${esc(r.precEnv || '—')}</p><p class="sh-text"><small>c) Access / general</small> ${esc(r.precAccess || '—')}</p>
      <h5>Additional precautions</h5>${precList(r)}
      ${r.ceRecord ? `<p class="sh-ce">Control Engineer to record this LOA${r.ceAuth ? `: recorded by <b>${esc(personName(r.ceAuth.by))}</b>` : ''}</p>` : ''}
      ${signRow(S.issue, 'Issued by')}
      <h4>2. Receipt</h4><p class="sh-stmt">I accept responsibility for carrying out the work detailed on this Limitation of Access in line with the site electrical safety rules. No other work will be done by me, or by anyone under my charge, at the location above.</p>
      ${signRow(S.receipt, 'Received by')}`;
  } else {
    p1 = `${to}<p class="sh-lead">The section of apparatus that has been made safe in accordance with site electrical safety rules is as follows</p>
      <div class="sh-text sh-box">${esc(r.section || '') || '<span class="sh-none">Not recorded (example record)</span>'}</div>
      <p class="sh-live">TREAT ALL OTHER APPARATUS AS LIVE</p>
      <h5>Points of isolation</h5>${lockTable(r.poi, r.box)}
      ${set !== 'lvptw' ? `<h5>Circuit main earths are applied at</h5>${lockTable(r.cme, r.box)}` : ''}
      <h5>${sft ? 'Test to be carried out' : 'Work to be carried out'}</h5><p class="sh-text">${esc(r.work || '')}${sft && r.test ? ` · ${esc(r.test)}` : ''}</p>
      <h5>Additional precautions</h5>${precList(r)}
      ${ce}${signRow(S.issue, 'Issued by')}
      <h4>2. Receipt</h4><p class="sh-stmt">I accept responsibility for carrying out ${sft ? 'the test' : 'the work'} on the apparatus detailed on this ${DOC_TITLE[set]} in line with the site electrical safety rules. No attempt will be made by me, or by anyone under my charge, to work on any other apparatus.</p>
      ${signRow(S.receipt, 'Received by')}`;
  }
  const C = r.clear || {};
  const p2 = `<h4>3. Clearance</h4>
    <p class="sh-stmt">Everyone under my charge has been withdrawn and warned that it is no longer ${loa ? 'permitted to carry out the work specified on this Limitation of Access' : `safe to work on the apparatus detailed on this ${DOC_TITLE[set]}`}.</p>
    ${loa ? '' : `<p class="sh-stmt">All gear and tools ${choice(['have','have not'], C.gear)} been removed.</p>
    <p class="sh-stmt">All additional earths have been ${choice(['removed','accounted for'], C.earths)}.</p>
    <p class="sh-stmt">The ${sft ? 'test' : 'work'} is ${choice(['complete','incomplete'], C.work)}.</p>
    ${sft ? `<p class="sh-stmt">Every earth removed for the test has been reapplied: <b>${C.reapplied ? 'confirmed' : '—'}</b></p>` : ''}`}
    ${signRow(S.clear, 'Signed (recipient)')}
    <h4>4. Cancellation</h4>
    <p class="sh-stmt">This ${DOC_TITLE[set]} is cancelled by <b>${esc(S.cancel ? S.cancel.name : r.cancelledBy ? personName(r.cancelledBy) : '')}</b></p>
    ${signRow(S.cancel, 'Signed')}
    ${!loa && r.ceInformed ? `<p class="sh-ce">Control Engineer informed of the cancellation.</p>` : ''}
    ${set !== 'loa' ? spSheet(r) : ''}
    ${equipSheet(r)}
    ${(r.transfers || []).length ? `<h5>Transfers</h5><ul class="sh-prec">${r.transfers.map(t => `<li>${esc(shortStampFull(t.at))}: from ${esc(personName(t.from))} to ${esc(personName(t.to))} by ${esc(personName(t.by))}</li>`).join('')}</ul>` : ''}
    ${(r.suspensions || []).length ? `<h5>Suspensions</h5><ul class="sh-prec">${r.suspensions.map(t => `<li>${esc(shortStampFull(t.at))}: ${esc(t.action)} by ${esc(personName(t.by))}${t.reason ? ` · ${esc(t.reason)}` : ''}</li>`).join('')}</ul>` : ''}
    ${r.xref ? `<p class="sh-ce">Cross-referenced to ${esc(r.xref)} (another working party).</p>` : ''}
    ${langSheet(r)}
    <p class="sh-aid">First aid for electric shock: see the First aid page in Controllink.</p>`;
  return `<div class="sheets"><article class="sheet">${head(1)}${dur}<h4>1. Issue</h4>${p1}${foot(1)}</article><article class="sheet">${head(2)}${p2}${foot(2)}</article></div>`;
}
const shortStampFull = s => s ? `${fmtDate(s)} ${String(s).slice(11)}` : '—';

/* ---------- Switching programme ----------
   Built automatically from the document's points of isolation and earths. It cannot be used,
   and the document cannot be issued, until an SAP has checked it and signed it as verified. */
function spStep(id, kind){
  const hit = find(id); if(!hit) return {kind, lock:id, text:`Safety lock ${id}`};
  const k = hit.r, m = k.meta || {}, hv = k.sys === 'HV';
  if(kind === 'earth') return {kind, lock:id, text:`${k.board}: close the earth switch (${k.point}). Fit safety lock ${id} and a danger notice.`};
  const act = hv ? (/^VCB/.test(m.sw || '') || /circuit breaker/i.test(k.point) ? 'open the circuit breaker and rack it to the isolated position' : 'open the switch') : 'open and lock off';
  return {kind, lock:id, text:`${k.board}: ${act} (${k.point}). Fit safety lock ${id} and a caution notice.`};
}
function spDraft(poi, cme, box, now){
  const steps = [...(poi || []).map(id => spStep(id, 'iso')),
    {kind:'prove', text:(cme || []).length ? 'Prove dead at every point where earths are to be applied, using an approved voltage indicator proved on a known source before and after use.' : 'Prove dead at the point of work, using an approved voltage indicator proved on a known source before and after use.'},
    ...(cme || []).map(id => spStep(id, 'earth')),
    {kind:'box', text:`Place the key of every safety lock above in lockout box ${box || '(not chosen)'} and lock it with red box lock ${box || ''}.`}];
  return {steps, state:'Draft', builtAt:now || '', builtBy:ME ? ME.id : ''};
}
const spOf = r => r.sp || spDraft(r.poi, r.cme, r.box, '');
function toolsField(ids){
  if(!ids || !ids.length) return '<span class="missing-contact">None listed</span>';
  return `<ul class="tools-list">${ids.map(id => { const t = toolById(id); return t ? `<li>${toolLink(id)} ${esc(t.desc)} · ${esc(t.company)} · ${esc(TOOL_CATS[t.cat].check)} due ${esc(fmtDate(t.due))}${t.cert ? ` · certificate ${mono(t.cert)}` : ''} ${chip(toolStatus(t))}</li>` : `<li>${esc(id)} · not on the register</li>`; }).join('')}</ul>`;
}
function switchingPanel(r, set){
  if(set === 'loa' || !(r.poi || []).length) return '';
  const sp = spOf(r), ver = sp.state === 'Verified', pend = r.status === 'Pending issue', edit = pend && !ver && IS_SAP;
  const rows = sp.steps.map((s, i) => `<li class="sp-${s.kind}"><b>${i + 1}</b><span>${esc(s.text)}</span>${edit && (s.kind === 'iso' || s.kind === 'earth') ? `<span class="sp-move"><button type="button" class="btn ghost small" data-spmv="${i}:-1" aria-label="Move step ${i + 1} up">↑</button><button type="button" class="btn ghost small" data-spmv="${i}:1" aria-label="Move step ${i + 1} down">↓</button></span>` : ''}</li>`).join('');
  const state = ver ? `<p class="saved">Verified by ${esc(personName(sp.verifiedBy))} (SAP) at ${esc(shortStampFull(sp.verifiedAt))}.${sp.note ? ` ${esc(sp.note)}` : ''}</p>`
    : sp.state === 'Returned' ? `<div class="notice-warn"><b>Returned by ${esc(personName(sp.returnedBy))}:</b> ${esc(sp.note || '')}</div>`
    : `<p class="notice-warn"><b>Not verified.</b> Built automatically from the points of isolation and earths. It must be checked and verified by an SAP before this document can be issued.</p>`;
  const verify = edit ? `<h4 class="subhead">SAP verification</h4>
    <ul class="checks cancel-checks">${['Every point of supply is included, including voltage and auxiliary transformers and any back-feed','The switching order is correct for this system','Earths are applied at the correct points, and only after proving dead','Every safety lock number matches the switch label and the drawing'].map(t => `<li><label><input type="checkbox" class="spchk"><span>${esc(t)}</span></label></li>`).join('')}</ul>
    <label class="f"><span>Note <small>Required to return it to the AP office</small></span><textarea id="spNote" rows="2" maxlength="300"></textarea></label>
    ${sigHtml('sp', 'Verifying SAP', ME.name)}<p class="errors" id="spErr" hidden></p>
    <div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" class="btn primary small" id="spVerify">Verify switching programme</button><button type="button" class="btn ghost small" id="spReturn">Return to AP office</button></div>`
    : pend && !ver ? `<p class="hint">Awaiting verification by an SAP.</p>${sp.state === 'Returned' && STAFF ? '<button type="button" class="btn ghost small" id="spRebuild">Rebuild from the current points</button>' : ''}` : '';
  return `<div class="panel action" id="spPanel"><h3>Switching programme</h3>${state}<ol class="sp-steps">${rows}</ol>${verify}</div>`;
}
function wireSwitching(r, set){
  const panel = document.getElementById('spPanel'); if(!panel) return;
  const sp = spOf(r), save = (set2, lines) => { addEvent({op:'update', id:r.id, at:stamp(), ...set2, lines}); location.replace(recUrl(r.id)); };
  panel.querySelectorAll('[data-spmv]').forEach(b => b.addEventListener('click', () => {
    const [i, d] = b.dataset.spmv.split(':').map(Number), j = i + d, st = [...sp.steps];
    if(!st[j] || st[j].kind !== st[i].kind) return;
    [st[i], st[j]] = [st[j], st[i]];
    save({set:{sp:{...sp, steps:st, state:'Draft'}}}, [`Switching programme order changed by ${ME.name}: step ${i + 1} moved ${d < 0 ? 'up' : 'down'}`]);
  }));
  const rb = document.getElementById('spRebuild');
  if(rb) rb.addEventListener('click', () => save({set:{sp:spDraft(r.poi, r.cme, r.box, stamp())}}, [`Switching programme rebuilt by ${ME.name}`]));
  const go = document.getElementById('spVerify'); if(!go) return;
  const pads = wireSigs(panel), err = document.getElementById('spErr'), fail = m => { err.textContent = m; err.hidden = false; };
  go.addEventListener('click', () => {
    if(![...panel.querySelectorAll('.spchk')].every(c => c.checked)) return fail('Tick every check before verifying.');
    const img = pads.sp(); if(!img) return fail('Sign to verify the switching programme.');
    const now = stamp(), note = document.getElementById('spNote').value.trim();
    save({set:{sp:{...sp, state:'Verified', verifiedBy:ME.id, verifiedAt:now, note}}, sig:{sp:mySig(img)}}, [`Switching programme verified by ${ME.name} (SAP)`]);
  });
  document.getElementById('spReturn').addEventListener('click', () => {
    const note = document.getElementById('spNote').value.trim(); if(!note) return fail('Enter why it is being returned.');
    save({set:{sp:{...sp, state:'Returned', returnedBy:ME.id, returnedAt:stamp(), note}}}, [`Switching programme returned to the AP office by ${ME.name}: ${note}`]);
  });
}
function spSheet(r){
  if(!(r.poi || []).length) return '';
  const sp = spOf(r), S = r.sigs || {};
  return `<h5>Switching programme</h5><ol class="sh-prec">${sp.steps.map(s => `<li>${esc(s.text)}</li>`).join('')}</ol>
    ${sp.state === 'Verified' ? signRow(S.sp || {name:personName(sp.verifiedBy), role:'SAP', at:sp.verifiedAt}, 'Verified by (SAP)') : '<p class="sh-ce">Switching programme not yet verified by an SAP.</p>'}`;
}

/* ---------- Actions on a safety document ---------- */
const refTags = ks => { const refs = [...new Set([].concat(ks || []).map(ruleRef).filter(Boolean))]; return refs.length ? `<span class="rref">Rule ${esc(refs.join(', '))}</span>` : ''; };
function rulesList(items){
  return `<ul class="checks cancel-checks">${items.map(([k, t]) => `<li><label><input type="checkbox" class="achk"><span>${esc(t)} ${refTags(k)}</span></label></li>`).join('')}</ul>`;
}
function issuePanel(r, set){
  if(r.status !== 'Pending issue') return '';
  const loa = set === 'loa';
  if(!canIssue(set)) return `<div class="panel"><h3>Issue</h3><p>Prepared by ${esc(personName(r.preparedBy) || 'the AP office')}. ${loa ? 'An SAP, or an AP authorised for LOAs,' : 'An SAP'} issues this document. ${refTag(loa ? 'loaAuth' : 'issueAuth')}</p></div>`;
  const cpId = recipientId(r), cp = cpById(cpId) || {};
  const expired = cp.expiry && cp.expiry < today10();
  const blocks = [];
  if(!loa && (r.poi || []).length && spOf(r).state !== 'Verified') blocks.push('The switching programme has not been verified by an SAP.');
  (r.tools || []).map(toolById).filter(t => t && !toolUsable(t)).forEach(t => blocks.push(`Work equipment ${toolLink(t.id)} (${esc(t.desc)}) is ${esc(toolStatus(t).toLowerCase())}. Remove it from use or record a new check.`));
  if(cp.status !== 'Active' || expired) blocks.push(`${esc(cp.name || cpId)} does not hold a current authorisation in the CP register.`);
  if(set === 'sft'){ const p = ptwsOnSameApparatus(r); if(p.length) blocks.push(`Live PTW on the same apparatus: ${p.map(d => link(d.id)).join(', ')}. Clear and cancel, or suspend, ${p.length === 1 ? 'it' : 'them'} first. ${refTag('sftPtw')}`); }
  const hv = !loa && String(r.sys || '').includes('HV');
  const items = loa ? [] : [[['dead','isolated','earthed','screened','identified'], `Made safe: dead; isolated and locked off from every point of supply, including voltage and auxiliary transformers and neutral earthing${hv ? '; earthed at every point of disconnection of the HV supply' : ''}; screens and danger notices fitted where needed; identified at the point of work.`],
    ['caution', `Caution notice fixed at every point of isolation: ${r.poi.join(', ')}.`]];
  const named = !loa ? [...new Set([...(r.equip || []).map(eqName), ...[...r.poi, ...(r.cme || [])].map(id => (DATA.keys.find(k => k.id === id) || {}).board)].filter(Boolean))] : [];
  const missing = named.filter(n => !String(r.section || '').toLowerCase().includes(String(n).toLowerCase()));
  const cePrec = (r.precautions || []).map(precById).filter(p => p && p.ce);
  const receipt = [[['conversant','receipt','cpOnly'], 'Issuer and recipient fully understand the parts of the system involved. The recipient has read the document, explained back the safe working area, the work and the precautions, will brief the working party and will keep the document with them.']];
  return `<div class="panel action" id="issuePanel"><h3>Issue and receipt</h3>
    <p>Issue is recorded by ${esc(ME.name)} (${esc(roleName())}). ${refTag(loa ? 'loaAuth' : 'issueAuth')}</p>
    ${blocks.length ? `<div class="notice-warn"><b>Cannot be issued:</b><ul>${blocks.map(b => `<li>${b}</li>`).join('')}</ul></div>` : `
    ${loa ? (r.ceRecord ? `<label class="f"><span>Control Engineer recording this LOA * ${refTag('loaCe')}</span><select id="iCe">${opts(leadPeople().map(a => [`${a.name} · ${a.role}`, a.id]), 'Select')}</select></label>` : '')
      : `<label class="f"><span>Control Engineer's authority obtained from * ${refTag('ceAuth')}</span><select id="iCe">${opts(leadPeople().map(a => [`${a.name} · ${a.role}`, a.id]), 'Select')}</select></label>`}
    ${items.length ? `<h4 class="subhead">Before issue</h4>${rulesList(items)}` : ''}
    ${missing.length ? `<div class="notice-warn"><b>Check the section description.</b> It does not mention: ${missing.map(esc).join(', ')}.<label class="inline-check"><input type="checkbox" class="achk"><span>I have checked the description and it is correct</span></label></div>` : ''}
    ${cePrec.length ? `<ul class="checks cancel-checks"><li><label><input type="checkbox" class="achk"><span>Control Engineer informed, as required by: ${cePrec.map(p => esc(p.text)).join(' ')}</span></label></li></ul>` : ''}
    <h4 class="subhead">Receipt by ${esc(cp.name || cpId)}</h4>${(r.langSessions || []).some(x => x.confirmed) ? '' : '<p class="hint">If the recipient does not speak English well, open <b>Language assistance</b> above before signing.</p>'}${rulesList(receipt)}
    <div class="sig-grid">${sigHtml('issue', loa && !IS_SAP ? 'Issuing AP' : 'Issuing SAP', ME.name)}${sigHtml('receipt', 'Recipient (CP)', cp.name)}</div>
    <p class="errors" id="issueErr" hidden></p>
    <button type="button" class="btn primary small" id="issueGo">Issue ${DOC_NAME[set]}</button>`}
  </div>`;
}
function ptwsOnSameApparatus(sftDoc){
  const touch = docTouch(sftDoc);
  return [...DATA.hvptw, ...DATA.lvptw].filter(d => ['Live','Cleared'].includes(d.status) && (d.equip || []).length && (() => { const rel = relation(touch, d.equip); return rel && rel.level === 'direct'; })());
}
function wireIssue(r, set){
  const go = document.getElementById('issueGo'); if(!go) return;
  const pads = wireSigs(document.getElementById('issuePanel')), err = document.getElementById('issueErr');
  go.addEventListener('click', () => {
    const fail = m => { err.textContent = m; err.hidden = false; };
    const ceSel = document.getElementById('iCe');
    if(ceSel && !ceSel.value) return fail(set === 'loa' ? 'Select the Control Engineer recording this LOA.' : 'Select the Control Engineer who gave authority.');
    if(![...document.querySelectorAll('#issuePanel .achk')].every(c => c.checked)) return fail('Tick every check before issue.');
    const a = pads.issue(), b = pads.receipt();
    if(!a) return fail('The issuer must sign.'); if(!b) return fail('The recipient must sign.');
    const now = stamp(), cpId = recipientId(r), cp = cpById(cpId) || {name:cpId};
    const set2 = {status:'Live', ap:ME.id, issued:now, ...(ceSel ? {ceAuth:{by:ceSel.value, at:now}} : {})};
    const lines = set === 'loa' ? [`LOA issued by ${ME.name} to ${cp.name}; receipt signed`] : [
      ...(ceSel ? [`Control Engineer's authority given by ${personName(ceSel.value)}`] : []),
      `Keys ${r.keys.join(', ')} placed in ${r.box}, box locked with red box lock ${r.box}`,
      `${DOC_NAME[set]} issued by ${ME.name} to ${cp.name}; receipt signed as green CP locks ${(r.plocks || []).join(', ')} were fitted to ${r.box}`,
      `${r.box} returned to Cabinet 3, red box lock key stored in Cabinet 4 by ${ME.name}`];
    if(!addEvent({op:'update', id:r.id, at:now, set:set2, sig:{issue:mySig(a), receipt:cpSig(cpId, b)}, lines})) return fail('This browser is blocking storage, so the issue could not be saved.');
    const q = r.request && reqById(r.request); if(q){ q.status = 'Document issued'; q.log.push([now, ME.name, `${DOC_NAME[set]} ${r.id} issued to ${cp.name}`]); saveState(); }
    location.href = recUrl(r.id) + '&issued=1';
  });
}
function suspendPanel(r, set){
  if(!['hvptw','lvptw'].includes(set) || !['Live','Suspended'].includes(r.status) || !IS_SAP) return '';
  const sus = r.status === 'Suspended';
  return `<div class="panel action" id="susPanel"><h3>${sus ? 'Reinstate' : 'Suspend'} this permit</h3><p>${sus ? 'The work is resumed under this permit.' : 'Work stops while the permit stays in force and its locks stay on the box.'} ${refTag('suspend')}</p>
    <label class="f" style="margin-top:10px"><span>Reason *</span><textarea id="susWhy" rows="2" maxlength="300"></textarea></label>
    ${sigHtml('sus', 'SAP', ME.name)}<p class="errors" id="susErr" hidden></p>
    <button type="button" class="btn ghost small" id="susGo">${sus ? 'Reinstate' : 'Suspend'}</button></div>`;
}
function wireSuspend(r){
  const go = document.getElementById('susGo'); if(!go) return;
  const pads = wireSigs(document.getElementById('susPanel')), err = document.getElementById('susErr');
  go.addEventListener('click', () => {
    const why = document.getElementById('susWhy').value.trim(), img = pads.sus();
    if(!why || !img){ err.textContent = 'Enter the reason and sign.'; err.hidden = false; return; }
    const now = stamp(), sus = r.status === 'Suspended', action = sus ? 'Reinstated' : 'Suspended';
    addEvent({op:'update', id:r.id, at:now, set:{status: sus ? 'Live' : 'Suspended', suspensions:[...(r.suspensions || []), {at:now, by:ME.id, action, reason:why, img}]}, lines:[`${action} by ${ME.name}: ${why}`]});
    location.replace(recUrl(r.id));
  });
}
function transferPanel(r, set){
  if(r.status !== 'Live' || !canIssue(set)) return '';
  const cur = recipientId(r), loa = set === 'loa';
  const list = DATA.cp.filter(c => c.status === 'Active' && c.id !== cur && (loa || cpLockBoxes(c.id).length === 0));
  return `<div class="panel action" id="trPanel"><h3>Transfer to another CP</h3><p>Use when the person in charge of the work changes. ${refTag('transfer')}</p>
    <details><summary class="btn ghost small">Start transfer</summary>
    <label class="f" style="margin-top:12px"><span>Incoming CP *</span><select id="trTo">${opts(list.map(c => [`${c.name} · green lock ${c.id}`, c.id]), 'Choose the CP')}</select></label>
    ${rulesList([['', 'The incoming CP has been taken through the document, the safe working area and the precautions'], ...(loa ? [] : [['', `The outgoing CP's green lock ${cur} has been removed from ${r.box} and the incoming CP's lock fitted`]])])}
    <div class="sig-grid three">${sigHtml('trSap', 'SAP', ME.name)}${sigHtml('trOut', 'Outgoing CP', personName(cur))}${sigHtml('trIn', 'Incoming CP', '')}</div>
    <p class="errors" id="trErr" hidden></p><button type="button" class="btn primary small" id="trGo">Record transfer</button></details></div>`;
}
function wireTransfer(r, set){
  const go = document.getElementById('trGo'); if(!go) return;
  const panel = document.getElementById('trPanel'), pads = wireSigs(panel), err = document.getElementById('trErr');
  const inWho = panel.querySelector('[data-sig="trIn"] .sig-who');
  document.getElementById('trTo').addEventListener('change', e => { inWho.textContent = personName(e.target.value); });
  go.addEventListener('click', () => {
    const to = document.getElementById('trTo').value, fail = m => { err.textContent = m; err.hidden = false; };
    if(!to) return fail('Choose the incoming CP.');
    if(![...panel.querySelectorAll('.achk')].every(c => c.checked)) return fail('Tick every check.');
    const a = pads.trSap(), b = pads.trOut(), c = pads.trIn();
    if(!a || !b || !c) return fail('All three people must sign.');
    const now = stamp(), from = recipientId(r), loa = set === 'loa';
    const upd = loa ? {holder:to} : {cp:to, plocks:(r.plocks || []).map(x => x === from ? to : x).concat((r.plocks || []).includes(from) ? [] : [to])};
    upd.transfers = [...(r.transfers || []), {at:now, by:ME.id, from, to}];
    addEvent({op:'update', id:r.id, at:now, set:upd, sig:{['transfer' + ((r.transfers || []).length + 1)]:mySig(a)}, lines:[`Transferred from ${personName(from)} to ${personName(to)} by ${ME.name}${loa ? '' : `; green lock ${from} replaced by ${to} on ${r.box}`}`]});
    location.replace(recUrl(r.id));
  });
}
function clearPanel(r, set){
  if(!['Live','Suspended'].includes(r.status) || !STAFF) return '';
  const loa = set === 'loa', sft = set === 'sft', cp = recipientId(r);
  const radio = (name, a, b) => `<div class="radios" role="radiogroup"><label><input type="radio" name="${name}" value="${a}"><span>${a}</span></label><label><input type="radio" name="${name}" value="${b}"><span>${b}</span></label></div>`;
  return `<div class="panel action" id="clPanel"><h3>Clearance</h3><p>Signed by the recipient when the work stops. ${loa ? '' : refTag('clearance')}</p>
    <details><summary class="btn ghost small">Record clearance</summary>
    ${rulesList([['', `Everyone under my charge has been withdrawn and warned that it is no longer ${loa ? 'permitted to carry out the work' : 'safe to work on the apparatus'}`]])}
    ${loa ? '' : `<div class="f"><span>All gear and tools ... been removed *</span>${radio('clGear','have','have not')}</div>
      <div class="f"><span>All additional earths have been ... *</span>${radio('clEarth','removed','accounted for')}</div>
      <div class="f"><span>The ${sft ? 'test' : 'work'} is ... *</span>${radio('clWork','complete','incomplete')}</div>`}
    ${sft ? rulesList([['', 'Every earth removed for the test has been reapplied']]) : ''}
    ${sigHtml('clear', 'Recipient (CP)', personName(cp))}
    <p class="errors" id="clErr" hidden></p><button type="button" class="btn primary small" id="clGo">Record clearance</button></details></div>`;
}
function wireClear(r, set){
  const go = document.getElementById('clGo'); if(!go) return;
  const panel = document.getElementById('clPanel'), pads = wireSigs(panel), err = document.getElementById('clErr');
  go.addEventListener('click', () => {
    const fail = m => { err.textContent = m; err.hidden = false; }, val = n => (panel.querySelector(`input[name="${n}"]:checked`) || {}).value;
    if(![...panel.querySelectorAll('.achk')].every(c => c.checked)) return fail('Tick every confirmation.');
    const loa = set === 'loa', C = loa ? {} : {gear:val('clGear'), earths:val('clEarth'), work:val('clWork'), reapplied:set === 'sft'};
    if(!loa && (!C.gear || !C.earths || !C.work)) return fail('Choose one option on each line.');
    const img = pads.clear(); if(!img) return fail('The recipient must sign.');
    const now = stamp(), cp = recipientId(r);
    addEvent({op:'update', id:r.id, at:now, set:{status:'Cleared', clear:C, clearedAt:now}, sig:{clear:cpSig(cp, img)}, lines:[`Clearance signed by ${personName(cp)}${loa ? '' : `: gear and tools ${C.gear} been removed; additional earths ${C.earths}; ${set === 'sft' ? 'test' : 'work'} ${C.work}`}`]});
    location.replace(recUrl(r.id));
  });
}
function cancelPanel(r, set){
  if(!['Cleared','Pending issue'].includes(r.status)) return '';
  const loa = set === 'loa';
  if(!canIssue(set)) return r.status === 'Cleared' ? `<div class="panel"><h3>Cancellation</h3><p>Cleared. ${loa ? 'An SAP, or an AP authorised for LOAs,' : 'An SAP'} now cancels it. ${refTag(loa ? 'loaAuth' : 'issueAuth')}</p></div>` : '';
  const b = r.box && DATA.info.find(x => x.id === r.box);
  const checks = loa ? [['', 'Barriers and signs removed and the area returned to normal']]
    : r.status === 'Pending issue' ? [['', 'Never issued to a CP, and every key drawn for it is back on its numbered hook.']]
    : [['', `Green CP locks (${(r.plocks || []).join(', ') || 'none'}) removed by their holders; ${r.box} unlocked with its key from Cabinet 4; all ${(r.keys || []).length} isolation keys counted back onto their hooks; ${r.box}, its red lock and key back in bay ${b ? b.bay : ''}.`]];
  const ce = !loa && r.status === 'Cleared' ? [['ceAuth', 'Control Engineer informed of the cancellation']] : loa && r.ceRecord ? [['loaCe', 'Control Engineer has recorded the cancellation']] : [];
  return `<div class="panel action" id="caPanel"><h3>${r.status === 'Pending issue' ? 'Withdraw this prepared document' : 'Cancellation'}</h3><p>Recorded by ${esc(ME.name)}. ${refTag(loa ? 'loaAuth' : 'issueAuth')}</p>
    <details><summary class="btn ghost small">${r.status === 'Pending issue' ? 'Withdraw' : 'Cancel document'}</summary>
    ${rulesList([...checks, ...ce])}${sigHtml('cancel', loa && !IS_SAP ? 'AP' : 'SAP', ME.name)}
    <p class="errors" id="caErr" hidden></p><button type="button" class="btn primary small" id="caGo">Record cancellation</button></details></div>`;
}
function wireCancel(r, set){
  const go = document.getElementById('caGo'); if(!go) return;
  const panel = document.getElementById('caPanel'), pads = wireSigs(panel), err = document.getElementById('caErr');
  go.addEventListener('click', () => {
    const fail = m => { err.textContent = m; err.hidden = false; };
    if(![...panel.querySelectorAll('.achk')].every(c => c.checked)) return fail('Tick every check.');
    const img = pads.cancel(); if(!img) return fail('Sign to record the cancellation.');
    const now = stamp(), live = r.status === 'Cleared' && r.box;
    const lines = live ? [`Green CP locks ${(r.plocks || []).join(', ') || 'none'} removed from ${r.box}`, `Red box lock key taken from Cabinet 4 and ${r.box} unlocked by ${ME.name}; keys ${(r.keys || []).join(', ')} counted and returned to their hooks`, `${r.id} cancelled by ${ME.name}. ${r.box} returned to its bay${set !== 'loa' ? '. Control Engineer informed' : ''}`] : [`${r.id} ${r.status === 'Pending issue' ? 'withdrawn' : 'cancelled'} by ${ME.name}`];
    if(!addEvent({op:'update', id:r.id, at:now, set:{status:'Cancelled', cancelledBy:ME.id, cancelledAt:now, ceInformed:set !== 'loa' && r.status === 'Cleared'}, sig:{cancel:mySig(img)}, lines})) return fail('This browser is blocking storage, so the cancellation could not be saved.');
    location.href = recUrl(r.id) + '&cancelled=1';
  });
}
function docActions(r, set){
  const st = r.status;
  let primary = st === 'Pending issue' ? issuePanel(r, set) : ['Live','Suspended'].includes(st) ? clearPanel(r, set) : st === 'Cleared' ? cancelPanel(r, set) : '';
  primary = primary.replace(/<details><summary[^>]*>[\s\S]*?<\/summary>/, '<div>').replace(/<\/details><\/div>$/, '</div></div>');
  if(!primary) primary = `<div class="panel"><h3>${st === 'Cancelled' ? 'Cancelled' : 'Next step'}</h3><p>${st === 'Cancelled' ? `Cancelled ${esc(shortStampFull(r.cancelledAt))} by ${esc(personName(r.cancelledBy))}.` : ['Live','Suspended'].includes(st) ? 'Clearance is signed by the recipient with the AP office.' : 'Nothing to do.'}</p></div>`;
  const more = (st === 'Pending issue' ? cancelPanel(r, set) : '') + suspendPanel(r, set) + transferPanel(r, set);
  return `${amendReview(r)}${amendPanel(r)}${switchingPanel(r, set)}<div class="next-step">${primary}</div>${more ? `<details class="more-actions"><summary>More actions</summary>${more}</details>` : ''}`;
}
function wireDocActions(r, set){ const lo = document.getElementById('langOpen'); if(lo) lo.addEventListener('click', () => langOpen(find(r.id).r, set)); wireSwitching(r, set); wireIssue(r, set); wireClear(r, set); wireCancel(r, set); wireSuspend(r); wireTransfer(r, set); wireAmend(r); }
const printLink = id => `<a class="btn ghost small" href="${U('print.html')}?id=${encodeURIComponent(id)}" target="_blank" rel="noopener">Print A4</a>`;

/* ---------- Isolation and energisation requests ---------- */
const OPK = {IR:{name:'Isolation request', plural:'Isolation requests', file:'isolation-requests.html', page:'irlist', type:'IR'}, ER:{name:'Energisation request', plural:'Energisation requests', file:'energisation-requests.html', page:'erlist', type:'POR'}};
const OP_STATUSES = ['New','Under review','Information required','Recommended','Approved','Declined','Completed','Withdrawn'];
const OP_OPEN = ['New','Under review','Information required','Recommended'];
const ER_DECL = ['The installation is complete and has been inspected','Testing is complete and the results are available','Everyone working on the equipment has been withdrawn and told it is to be energised','Labels and danger notices are in place'];
function seedOps(){
  const d = (days, h, m = 0) => { const x = new Date(); x.setDate(x.getDate() + days); x.setHours(h, m, 0, 0); return stamp(x); };
  return [
    {id:'IR-2026-0003', kind:'IR', status:'New', company:'Commissioning team', by:'Requester 4', contact:'+00 000 000 000', equip:['UPM-C5-3'], activity:'Isolate Colo 5 Cell 3 UPM for cable pulling to XFM01', proposal:'UPM VCB open, racked out and earthed', effect:'Colo 5 Cell 3 XFM01 out of service', rams:'MOP-CT-041', from:d(1,8), until:d(1,16), notes:'Example record.', created:d(0,7), sigs:{}, log:[[d(0,7), 'Commissioning team', 'Request submitted (example)']]},
    {id:'ER-2026-0004', kind:'ER', status:'Recommended', company:'Commissioning team', by:'Requester 4', contact:'+00 000 000 000', equip:['XFM01-C4-2'], activity:'Energise Colo 4 Cell 2 XFM01 for load-bank testing', certs:'TC-4471, TC-4472', decl:ER_DECL.map(() => true), from:d(1,10), until:d(1,12), notes:'Example record.', created:d(0,6), sigs:{}, review:{by:'AP02', at:d(0,7), comment:'Test results seen. No safety documents on the equipment.'}, log:[[d(0,6), 'Commissioning team', 'Request submitted (example)'], [d(0,7), 'AP02 (placeholder)', 'Review complete. Recommended for approval (example)']]}
  ];
}
const opById = id => (STATE.opRequests || []).find(o => o.id === id);
const opUrl = id => U(`op-request.html?id=${encodeURIComponent(id)}`);
const liveDocsOn = equip => allDocs().filter(d => ['Live','Suspended','Cleared','Pending issue'].includes(d.status)).map(d => ({d, rel:relation(docTouch(d), equip)})).filter(x => x.rel && x.rel.level === 'direct');

function opListPage(kind){
  const K = OPK[kind], rows = (STATE.opRequests || []).filter(o => o.kind === kind);
  const hero = pageHero(crumbs(`<span>${K.plural}</span>`), 'Requests', K.plural, kind === 'IR' ? 'Requests to isolate equipment for commissioning or other activities. Raised by the requester, reviewed by the AP office and approved by the Lead SAP or Control Engineer.' : 'Requests to energise equipment. Raised by the requester, reviewed by the AP office and approved by the Lead SAP or Control Engineer.',
    `<div class="cta" style="margin-top:22px"><a class="btn primary" href="${U('op-request-new.html')}?kind=${kind}">New ${K.name.toLowerCase()}</a></div>`);
  const n = s => rows.filter(r => r.status === s).length;
  const main = `<section class="block"><div class="wrap">
    <div class="toolbar slim"><label class="search">${I.search}<input id="q" type="search" placeholder="Search reference, equipment or company" aria-label="Search"></label></div>
    <div class="filters" role="group" aria-label="Filter by status">${['All', ...OP_STATUSES].map((s,i) => `<button type="button" data-f="${s}" aria-pressed="${i===0}">${s} <small>${s === 'All' ? rows.length : n(s)}</small></button>`).join('')}</div>
    <div class="count" id="count"></div>
    <div class="tablebox compact"><table><thead><tr><th>Reference</th><th>Status</th><th>Equipment</th><th>Activity</th><th>Company</th><th>From</th><th><span style="position:absolute;left:-9999px">Open</span></th></tr></thead><tbody id="rows"></tbody></table></div>
  </div></section>`;
  shell(K.page, hero, main);
  let q = '', f = 'All'; const tb = document.getElementById('rows');
  const draw = () => {
    const ql = q.toLowerCase(), shown = rows.filter(r => (f === 'All' || r.status === f) && (!ql || `${r.id} ${r.company} ${r.activity} ${r.equip.map(eqName).join(' ')}`.toLowerCase().includes(ql)));
    document.getElementById('count').textContent = `${shown.length} of ${rows.length} requests`;
    tb.innerHTML = shown.length ? shown.map(r => `<tr data-id="${esc(r.id)}" tabindex="0"><td data-label="Reference"><a class="mono" href="${opUrl(r.id)}">${esc(r.id)}</a></td><td data-label="Status">${chip(r.status)}</td><td data-label="Equipment">${esc(r.equip.map(eqName).join(', '))}</td><td data-label="Activity">${esc(r.activity)}</td><td data-label="Company">${esc(r.company)}</td><td data-label="From">${esc(shortStampFull(r.from))}</td><td class="go"><span>Open</span></td></tr>`).join('') : '<tr><td class="empty" colspan="7">No requests match.</td></tr>';
  };
  tb.addEventListener('click', e => { const tr = e.target.closest('tr[data-id]'); if(tr && !e.target.closest('a')) location.href = opUrl(tr.dataset.id); });
  document.getElementById('q').addEventListener('input', e => { q = e.target.value; draw(); });
  document.querySelectorAll('.filters button').forEach(b => b.addEventListener('click', () => { f = b.dataset.f; document.querySelectorAll('.filters button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); draw(); }));
  draw();
}
function opNewPage(){
  const kind = (new URLSearchParams(location.search).get('kind') || 'IR').toUpperCase() === 'ER' ? 'ER' : 'IR', K = OPK[kind];
  const hero = pageHero(crumbs(`<a href="${U(K.file)}">${K.plural}</a>`, '<span>New</span>'), 'Request', `New ${K.name.toLowerCase()}`, 'The AP office reviews the request and the Lead SAP or Control Engineer approves it. Submitting it does not permit any switching or work.');
  const main = `<section class="block"><div class="wrap"><form class="docform" id="oform" novalidate>
    <div class="fgroup"><h3>Who</h3><div class="fgrid">
      <label class="f"><span>Company *</span><select id="o-company"${ROLE === 'requester' ? ' disabled' : ''}>${opts(CONTRACTORS, 'Choose the company')}</select></label>
      <label class="f"><span>Requested by *</span><input id="o-by" type="text" maxlength="80" value="${esc(ROLE === 'requester' ? ME.name : '')}"></label>
      <label class="f"><span>Phone or email *</span><input id="o-contact" type="text" maxlength="100"></label>
    </div></div>
    <div class="fgroup"><h3>${kind === 'IR' ? 'Isolation' : 'Energisation'}</h3><div class="fgrid">
      <div class="f wide"><span>Equipment to be ${kind === 'IR' ? 'isolated' : 'energised'} * <small>Choose from the list so the programme and document checks can match it.</small></span>
        <div class="addrow"><select id="o-eq">${eqOptions()}</select><button type="button" class="btn ghost small" id="o-add">Add</button></div><ul class="picked" id="o-list"></ul></div>
      <label class="f wide"><span>${kind === 'IR' ? 'Activity the isolation is for' : 'Reason for energisation'} *</span><textarea id="o-act" rows="2" maxlength="400"></textarea></label>
      ${kind === 'IR' ? `<label class="f wide"><span>Proposed isolation <small>Optional. The SAP decides the points of isolation.</small></span><textarea id="o-prop" rows="2" maxlength="400"></textarea></label>
      <label class="f wide"><span>Plant or supplies affected *</span><textarea id="o-effect" rows="2" maxlength="400"></textarea></label>` :
      `<label class="f wide"><span>Test certificate references *</span><input id="o-certs" type="text" maxlength="200"></label>
      <div class="f wide"><span>Requester's declarations *</span><ul class="checks cancel-checks">${ER_DECL.map(t => `<li><label><input type="checkbox" class="odecl"><span>${esc(t)}</span></label></li>`).join('')}</ul></div>`}
      <label class="f"><span>MOP or RAMS reference</span><input id="o-rams" type="text" maxlength="60"></label>
    </div></div>
    ${kind === 'IR' ? '<div class="fgroup"><h3>Where the isolation is needed, on the drawing *</h3><div id="o-zone"></div></div>' : ''}
    <div class="fgroup"><h3>When</h3><div class="fgrid">
      <label class="f"><span>Required from *</span><input id="o-from" type="datetime-local"></label>
      <label class="f"><span>Required until *</span><input id="o-until" type="datetime-local"></label>
      <label class="f wide"><span>Notes</span><textarea id="o-notes" rows="2" maxlength="400"></textarea></label>
    </div></div>
    <div class="fgroup"><h3>Signature</h3>${sigHtml('request', 'Requester', ME.name)}</div>
    <div class="errors" id="errors" role="alert" hidden></div>
    <div class="formfoot"><button type="submit" class="btn primary">Submit ${K.name.toLowerCase()} ${I.arrow}</button><a class="btn ghost" href="${U(K.file)}">Cancel</a></div>
  </form></div></section>`;
  shell(`opnew${kind}`, hero, main);
  const $ = id => document.getElementById(id), equip = [];
  if(ROLE === 'requester') $('o-company').value = MY_COMPANY;
  const oDraw = eqPicker('o-eq', 'o-add', 'o-list', equip), zone = [];
  if(kind === 'IR') zoneWidget($('o-zone'), zone, (s, added) => { if(added && s.eq && !equip.includes(s.eq)){ equip.push(s.eq); oDraw(); } });
  const pads = wireSigs($('oform'));
  $('oform').addEventListener('submit', e => {
    e.preventDefault();
    const err = [], need = (id, m) => { if(!$(id).value.trim()) err.push(m); };
    need('o-company', 'Choose the company.'); need('o-by', 'Enter who is requesting.'); need('o-contact', 'Enter a phone number or email.'); need('o-act', kind === 'IR' ? 'Describe the activity.' : 'Give the reason.');
    if(kind === 'IR') need('o-effect', 'Describe the plant or supplies affected.');
    if(kind === 'ER'){ need('o-certs', 'Enter the test certificate references.'); if(![...document.querySelectorAll('.odecl')].every(c => c.checked)) err.push('Confirm every declaration.'); }
    if(!equip.length) err.push('Add at least one item of equipment.');
    if(kind === 'IR' && !zone.length) err.push('Tap the drawing where the isolation is needed.');
    const from = fromInput($('o-from').value), until = fromInput($('o-until').value);
    if(!from || !until) err.push('Enter the times.'); else if(expiryMillis(until) <= expiryMillis(from)) err.push('The finish must be after the start.');
    const img = pads.request(); if(!img) err.push('Sign the request.');
    const box = $('errors');
    if(err.length){ box.innerHTML = `<b>Before submitting:</b><ul>${err.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`; box.hidden = false; box.scrollIntoView({behavior:'smooth', block:'center'}); return; }
    const yr = new Date().getFullYear(), max = STATE.opRequests.map(o => +o.id.split('-')[2] || 0).reduce((a, b) => Math.max(a, b), 0);
    const id = `${kind}-${yr}-${String(max + 1).padStart(4, '0')}`, now = stamp(), company = $('o-company').value;
    STATE.opRequests.unshift({id, kind, status:'New', company, by:$('o-by').value.trim(), contact:$('o-contact').value.trim(), equip:[...equip], activity:$('o-act').value.trim(),
      ...(kind === 'IR' ? {proposal:$('o-prop').value.trim(), effect:$('o-effect').value.trim(), zone:[...zone]} : {certs:$('o-certs').value.trim(), decl:ER_DECL.map(() => true)}),
      rams:$('o-rams').value.trim(), from, until, notes:$('o-notes').value.trim(), created:now, sigs:{request:mySig(img)}, log:[[now, ME.name, 'Request submitted']]});
    if(!saveState()){ box.innerHTML = '<b>Could not save.</b> This browser is blocking storage.'; box.hidden = false; return; }
    location.href = opUrl(id) + '&created=1';
  });
}
function opSheet(o){
  const K = OPK[o.kind], S = o.sigs || {};
  return `<div class="sheets"><article class="sheet"><header class="sh-head"><div><b>${K.name}</b><small>Controllink by Powertec</small></div><div class="sh-no"><small>No.</small><b>${esc(o.id)}</b></div></header>
    <div class="sh-dur"><span>Required</span><b>${esc(shortStampFull(o.from))}</b><span>to</span><b>${esc(shortStampFull(o.until))}</b></div>
    <h4>1. Request</h4><div class="sh-line"><small>Company</small><b>${esc(o.company)}</b><small>Requested by</small><b>${esc(o.by)}</b></div>
    <h5>Equipment</h5><p class="sh-text">${esc(o.equip.map(eqName).join(', '))}</p>
    <h5>${o.kind === 'IR' ? 'Activity the isolation is for' : 'Reason for energisation'}</h5><p class="sh-text">${esc(o.activity)}</p>
    ${o.kind === 'IR' ? `<h5>Proposed isolation</h5><p class="sh-text">${esc(o.proposal || '—')}</p><h5>Plant or supplies affected</h5><p class="sh-text">${esc(o.effect || '—')}</p>${o.zone && o.zone.length ? `<h5>Selected on the drawing</h5><p class="sh-text">${esc(o.zone.map(secById).filter(Boolean).map(s => s.name).join('; '))}</p><h5>Potential infeeds to assess</h5><p class="sh-text">${esc(zoneLocks(o.zone).poi.join(', ') || '—')}</p>` : ''}`
      : `<h5>Test certificates</h5><p class="sh-text">${esc(o.certs || '—')}</p><h5>Declarations</h5><ul class="sh-prec">${ER_DECL.map((t, i) => `<li>${esc(t)}: <b>${(o.decl || [])[i] ? 'confirmed' : '—'}</b></li>`).join('')}</ul>`}
    <h5>MOP or RAMS</h5><p class="sh-text">${esc(o.rams || '—')}</p>
    ${signRow(S.request, 'Requester')}
    <h4>2. AP office review</h4><p class="sh-text">${o.review ? `${esc(personName(o.review.by))}: ${esc(o.review.comment || 'Review complete')}` : '—'}</p>${signRow(S.review, 'Reviewed by')}
    <h4>3. Approval</h4><p class="sh-text">${o.approval ? `${esc(o.approval.decision)} by ${esc(personName(o.approval.by))}${o.approval.comment ? `: ${esc(o.approval.comment)}` : ''}` : '—'}</p>${signRow(S.approve, 'Lead SAP / Control Engineer')}
    <h4>4. ${o.kind === 'IR' ? 'Isolation carried out' : 'Energisation carried out'}</h4>${o.kind === 'IR' && o.completion ? `<h5>Points of isolation</h5>${lockTable(o.completion.poi)}${(o.completion.cme || []).length ? `<h5>Circuit main earths</h5>${lockTable(o.completion.cme)}` : ''}` : ''}<p class="sh-text">${o.completion ? esc(o.completion.notes || 'Recorded') : '—'}</p>${signRow(S.complete, 'SAP')}
    <footer class="sh-foot"><span>${esc(o.id)} · ${K.name}</span><span>Page 1 of 1</span></footer></article></div>`;
}
function opRecPage(){
  const qs = new URLSearchParams(location.search), o = opById(qs.get('id'));
  if(!o){ shell('', pageHero(crumbs(), 'Request', 'Request not found', 'Open the register and select a request.'), ''); return; }
  const K = OPK[o.kind], mine = ROLE === 'requester' && o.company === MY_COMPANY;
  const from = expiryMillis(o.from), to = expiryMillis(o.until), chk = conflictCheck(makeTouch(o.equip), from, to), docs = liveDocsOn(o.equip);
  const erBlock = o.kind === 'ER' && docs.length;
  const progPanel = `<div class="panel"><h3>Programme and document check</h3>
    ${chk.unpublished.length ? `<p class="notice-warn">No programme published for ${chk.unpublished.map(d => esc(dayLabel(d))).join(', ')}.</p>` : ''}
    ${chk.items.length ? `<ul class="conflicts">${chk.items.filter(i => i.a.ref !== o.id).map(i => `<li class="${isHard(i.rel) ? 'hard' : 'soft'}"><b>${esc(i.a.title)}</b><span>${esc(REL_TEXT[i.rel.level])}: ${esc(relDetail(i.rel))}</span></li>`).join('')}</ul>` : '<p>No programme item recorded on this equipment for this time.</p>'}
    ${docs.length ? `<h4 class="subhead">Safety documents on this equipment</h4><ul class="conflicts">${docs.map(x => `<li class="${o.kind === 'ER' ? 'hard' : 'soft'}"><b>${link(x.d.id)} · ${esc(x.d.status)}</b></li>`).join('')}</ul>${o.kind === 'ER' ? '<p class="notice-warn">Energisation cannot be approved while a safety document on this equipment is in force.</p>' : ''}` : '<p>No safety document in force on this equipment.</p>'}</div>`;
  let act = '';
  if(STAFF && o.status === 'New') act = `<div class="panel action"><h3>AP office</h3><p>Start the review as ${esc(ME.name)}.</p><button type="button" class="btn primary small" id="oStart">Start review</button></div>`;
  if(STAFF && o.status === 'Under review'){
    const checks = o.kind === 'IR' ? ['The equipment is correctly identified', 'The programme check has been reviewed', 'Safety documents on the equipment have been reviewed', 'The isolation can be made with the dedicated locks shown on the drawings']
      : ['The equipment is correctly identified', 'The programme check has been reviewed', 'The requester\'s declarations and test certificates have been checked', 'No safety document on the equipment is in force'];
    act = `<div class="panel action" id="oRev"><h3>Review</h3>${rulesList(checks.map(t => ['', t]))}
      <label class="f"><span>Comment <small>Required unless recommending</small></span><textarea id="oNote" rows="2" maxlength="400"></textarea></label>
      ${sigHtml('review', 'Reviewed by', ME.name)}<p class="errors" id="oErr" hidden></p>
      <div class="decision"><button type="button" class="btn primary small" data-od="Recommended"${erBlock ? ' disabled' : ''}>Recommend for approval</button><button type="button" class="btn ghost small" data-od="Information required">Request information</button><button type="button" class="btn ghost small" data-od="Declined">Decline</button></div></div>`;
  }
  if(o.status === 'Recommended') act = IS_LEAD ? `<div class="panel action" id="oApp"><h3>Approval</h3><p>Approving adds this request to the draft programme for ${esc(dayLabel(o.from.slice(0, 10)))}.</p>
      <label class="f"><span>Comment</span><textarea id="oNote" rows="2" maxlength="400"></textarea></label>${sigHtml('approve', 'Lead SAP / Control Engineer', ME.name)}<p class="errors" id="oErr" hidden></p>
      <div class="decision"><button type="button" class="btn primary small" data-oa="Approved"${erBlock ? ' disabled' : ''}>Approve</button><button type="button" class="btn ghost small" data-oa="Declined">Decline</button></div></div>`
    : `<div class="panel"><h3>Approval</h3><p>Waiting for the Lead SAP or Control Engineer.</p></div>`;
  if(o.status === 'Approved') act = IS_SAP ? `<div class="panel action" id="oDone"><h3>${o.kind === 'IR' ? 'Isolation carried out' : 'Energisation carried out'}</h3>
      ${o.kind === 'ER' && erBlock ? '<p class="notice-warn">A safety document on this equipment is now in force. It must be cancelled first.</p>' : ''}
      ${o.kind === 'IR' && o.zone && o.zone.length ? (z => `<p class="hint">Select the points you isolated from the potential infeeds requested.</p><h5 class="zone-h">Points of isolation *</h5><ul class="checks cancel-checks">${z.poi.map(id => `<li><label><input type="checkbox" class="opoi" value="${id}"><span>${lockLine(id)}</span></label></li>`).join('')}</ul>${z.cme.length ? `<h5 class="zone-h">Circuit main earths, if applied</h5><ul class="checks cancel-checks">${z.cme.map(id => `<li><label><input type="checkbox" class="ocme" value="${id}"><span>${lockLine(id)}</span></label></li>`).join('')}</ul>` : ''}`)(zoneLocks(o.zone)) : ''}
      <label class="f"><span>Record *</span><textarea id="oNote" rows="2" maxlength="400" placeholder="${o.kind === 'IR' ? 'Safety document reference and any other points' : 'Switching carried out'}"></textarea></label>${sigHtml('complete', 'SAP', ME.name)}<p class="errors" id="oErr" hidden></p>
      <button type="button" class="btn primary small" id="oComplete"${o.kind === 'ER' && erBlock ? ' disabled' : ''}>Record as carried out</button></div>` : `<div class="panel"><h3>Approved</h3><p>An SAP records when it has been carried out.</p></div>`;
  if(mine && o.status === 'Information required') act += `<div class="panel action"><h3>Reply to the AP office</h3><label class="f"><span>Your reply *</span><textarea id="oReply" rows="3" maxlength="400"></textarea></label><p class="errors" id="oErr2" hidden></p><button type="button" class="btn primary small" id="oSend" style="margin-top:10px">Send reply</button></div>`;
  if((mine || STAFF) && OP_OPEN.includes(o.status)) act += `<div class="panel"><button type="button" class="btn ghost small" id="oWithdraw">Withdraw request</button></div>`;
  const hero = `<section class="hero"><span class="orb" aria-hidden="true"></span><div class="wrap">
    <nav class="crumbs"><a href="${U('index.html')}">Home</a><span>/</span><a href="${U(K.file)}">${K.plural}</a><span>/</span><span>${esc(o.id)}</span></nav>
    <div class="rec-head"><div><div class="rec-id">${esc(o.id)}</div><h1 style="font-size:clamp(26px,4vw,40px)">${esc(o.activity)}</h1></div>${chip(o.status)}</div>
    ${qs.get('created') ? `<p class="saved">${esc(o.id)} submitted to the AP office.</p>` : ''}</div></section>`;
  const main = `<section class="block"><div class="wrap"><div class="rec-grid"><div><div class="doc-tools">${a4Button()}</div>${o.kind === 'IR' && o.zone && o.zone.length ? '<div class="panel zone-panel" style="margin:0 0 18px"><h3>Where the isolation is needed, with every potential infeed</h3><div id="opZone"></div></div>' : ''}${(A4_SHEET = {html:opSheet(o), title:`${o.id} · ${K.name}`}).html}</div>
    <aside class="side">${act}${progPanel}<div class="panel"><h3>Activity log</h3><ol class="log">${o.log.map(([t, w, m]) => `<li><time>${esc(shortStamp(t))}</time><span><b>${esc(w)}</b> · ${esc(m)}</span></li>`).join('')}</ol></div></aside></div>
    <a class="back" href="${U(K.file)}">← Back to ${K.plural.toLowerCase()}</a></div></section>`;
  shell(K.page, hero, main);
  const $ = id => document.getElementById(id), rerun = () => location.replace(opUrl(o.id)), pads = wireSigs();
  if($('opZone')) zoneWidget($('opZone'), [...o.zone]);
  const fail = m => { const e = $('oErr'); e.textContent = m; e.hidden = false; };
  const save = () => { if(saveState()) rerun(); else fail('This browser is blocking storage.'); };
  if($('oStart')) $('oStart').addEventListener('click', () => { o.status = 'Under review'; o.log.push([stamp(), ME.name, 'Review started']); save(); });
  document.querySelectorAll('[data-od]').forEach(b => b.addEventListener('click', () => {
    const d = b.dataset.od, note = $('oNote').value.trim();
    if(d === 'Recommended' && ![...$('oRev').querySelectorAll('.achk')].every(c => c.checked)) return fail('Tick every check.');
    if(d !== 'Recommended' && !note) return fail('Add a comment for the requester.');
    const img = pads.review(); if(!img) return fail('Sign the review.');
    o.status = d; o.review = {by:ME.id, at:stamp(), comment:note}; o.sigs.review = mySig(img); o.log.push([stamp(), ME.name, d === 'Recommended' ? `Review complete. Recommended for approval${note ? `: ${note}` : ''}` : `${d}: ${note}`]); save();
  }));
  document.querySelectorAll('[data-oa]').forEach(b => b.addEventListener('click', () => {
    const d = b.dataset.oa, note = $('oNote').value.trim();
    if(d === 'Declined' && !note) return fail('Give the reason for declining.');
    const img = pads.approve(); if(!img) return fail('Sign the decision.');
    const now = stamp();
    o.status = d; o.approval = {by:ME.id, at:now, decision:d, comment:note}; o.sigs.approve = mySig(img);
    if(d === 'Approved'){
      const day = o.from.slice(0, 10);
      if(!STATE.programmes[day]) STATE.programmes[day] = {draft:[], published:[], rev:0, by:'', at:'', log:[]};
      const p = STATE.programmes[day], all = [...p.draft, ...p.published], max = all.map(a => +String(a.id).split('-')[1] || 0).reduce((a, b) => Math.max(a, b), 0);
      const a = {id:`ACT-${String(max + 1).padStart(3, '0')}`, ref:o.id, type:OPK[o.kind].type, status:'Planned', reqBy:o.company, title:o.activity, equip:[...o.equip], at:o.from, clearBy:o.kind === 'ER' ? o.from : '', until:o.until, owner:ME.name, notes:`Added on approval of ${o.id}`};
      p.draft.push(a); o.actId = a.id;
      o.log.push([now, ME.name, `Approved${note ? `: ${note}` : ''}. Added to the draft programme for ${dayLabel(day)}; publish the programme to show it to everyone`]);
    } else o.log.push([now, ME.name, `Declined: ${note}`]);
    save();
  }));
  if($('oComplete')) $('oComplete').addEventListener('click', () => {
    const note = $('oNote').value.trim(), img = pads.complete();
    if(!note || !img) return fail('Enter the record and sign.');
    const ticked = cls => [...document.querySelectorAll(`.${cls}:checked`)].map(c => c.value), cpoi = ticked('opoi'), ccme = ticked('ocme');
    if(document.querySelector('.opoi') && !cpoi.length) return fail('Select the points of isolation.');
    const now = stamp(); o.status = 'Completed'; o.completion = {by:ME.id, at:now, notes:note, poi:cpoi, cme:ccme}; o.sigs.complete = mySig(img);
    Object.values(STATE.programmes).forEach(p => [...p.draft, ...p.published].forEach(a => { if(a.ref === o.id) a.status = 'Complete'; }));
    o.log.push([now, ME.name, `${o.kind === 'IR' ? 'Isolation' : 'Energisation'} carried out: ${note}`]); save();
  });
  if($('oSend')) $('oSend').addEventListener('click', () => { const v = $('oReply').value.trim(); if(!v){ const e = $('oErr2'); e.textContent = 'Enter your reply.'; e.hidden = false; return; } o.status = 'New'; o.log.push([stamp(), ME.name, `Information provided: ${v}`]); saveState(); rerun(); });
  if($('oWithdraw')) $('oWithdraw').addEventListener('click', () => { o.status = 'Withdrawn'; o.log.push([stamp(), ME.name, 'Request withdrawn']); saveState(); rerun(); });
}

/* ---------- Print (A4) ---------- */
function printPage(){
  const id = new URLSearchParams(location.search).get('id') || '', hit = find(id), o = opById(id);
  const sheet = hit && DOC_SETS.includes(hit.set) ? docSheet(hit.r, hit.set) : o ? opSheet(o) : '<p>Record not found.</p>';
  document.title = `${id} · Controllink by Powertec`;
  document.body.className = 'print-view a4';
  const fit = () => document.body.style.setProperty('--z', Math.min(1, (window.innerWidth - 32) / 794).toFixed(3)); fit(); window.addEventListener('resize', fit);
  document.body.innerHTML = `<div class="print-bar no-print"><button type="button" class="btn primary small" id="doPrint">Print</button><a class="btn ghost small" href="${hit ? recUrl(id) : o ? opUrl(id) : U('index.html')}">Back to the record</a><span>A4, portrait. Turn on background graphics if signatures do not show.</span></div>${sheet}`;
  document.getElementById('doPrint').addEventListener('click', () => window.print());
}

/* ---------- Additional precautions register ---------- */
function precautionsPage(){
  const hero = pageHero(crumbs('<span>Additional precautions</span>'), 'Register', 'Additional precautions', 'The list offered on every safety document. An SAP can add a precaution that is not listed, and it is then offered on future documents.');
  const list = STATE.precautions;
  const main = `<section class="block"><div class="wrap">
    ${IS_SAP ? `<form class="fgroup" id="pform" novalidate><h3>Add a precaution</h3><div class="fgrid">
      <label class="f wide"><span>Precaution *</span><textarea id="p-text" rows="2" maxlength="300"></textarea></label>
      <label class="f"><span>Site rule reference</span><input id="p-ref" type="text" maxlength="40"></label>
      <label class="inline-check"><input type="checkbox" id="p-ce"><span>The Control Engineer must be informed when this precaution is used</span></label></div>
      <p class="errors" id="pErr" hidden></p><button type="submit" class="btn primary small" style="margin-top:12px">Add to the list</button></form>` : '<p class="hint">Only an SAP can add or retire precautions.</p>'}
    <div class="tablebox compact"><table><thead><tr><th>No.</th><th>Precaution</th><th>Rule</th><th>Control Engineer</th><th>Added by</th><th>Status</th>${IS_SAP ? '<th></th>' : ''}</tr></thead><tbody>
    ${list.map(p => `<tr><td data-label="No." class="mono">${esc(p.id)}</td><td data-label="Precaution">${esc(p.text)}</td><td data-label="Rule">${esc(p.ref || '—')}</td><td data-label="Control Engineer">${p.ce ? 'Inform' : '—'}</td><td data-label="Added by">${esc(p.by)}${p.at ? ` · ${esc(shortStamp(p.at))}` : ''}</td><td data-label="Status">${chip(p.status)}</td>${IS_SAP ? `<td><button type="button" class="btn ghost small" data-pr="${esc(p.id)}">${p.status === 'Retired' ? 'Restore' : 'Retire'}</button></td>` : ''}</tr>`).join('')}
    </tbody></table></div></div></section>`;
  shell('precautions', hero, main);
  const f = document.getElementById('pform');
  if(f) f.addEventListener('submit', e => {
    e.preventDefault(); const t = document.getElementById('p-text').value.trim();
    if(!t){ const x = document.getElementById('pErr'); x.textContent = 'Enter the precaution.'; x.hidden = false; return; }
    addPrecaution(t, document.getElementById('p-ref').value.trim(), document.getElementById('p-ce').checked); location.reload();
  });
  document.querySelectorAll('[data-pr]').forEach(b => b.addEventListener('click', () => { const p = precById(b.dataset.pr); p.status = p.status === 'Retired' ? 'Active' : 'Retired'; saveState(); location.reload(); }));
}
function addPrecaution(text, ref, ce){
  const max = STATE.precautions.map(p => +p.id.slice(3) || 0).reduce((a, b) => Math.max(a, b), 0);
  const p = {id:`PR-${String(max + 1).padStart(3, '0')}`, text, ref, ce, by:ME.name, at:stamp(), status:'Active'};
  STATE.precautions.push(p); saveState(); return p;
}

/* ---------- Site safety rules ---------- */
function rulesPage(){
  const hero = pageHero(crumbs('<span>Site safety rules</span>'), 'Settings', 'Site safety rules', 'The checks Controllink applies, and the clause in the site\'s own safety rules that each one comes from.');
  const main = `<section class="block"><div class="wrap">
    <p class="notice-warn">The default clause numbers follow the DNO safety rules supplied for this demonstration. Replace them with the clause numbers in the site's own electrical safety rules. The check wording is Powertec's own and does not reproduce any published rule book.</p>
    <div class="tablebox compact"><table><thead><tr><th>Check</th><th>Site rule clause</th></tr></thead><tbody>
    ${RULES.map(r => `<tr><td data-label="Check">${esc(r.text)}</td><td data-label="Site rule clause">${IS_SAP ? `<input class="rule-in" data-k="${r.k}" type="text" maxlength="40" value="${esc(ruleRef(r.k))}" aria-label="Clause for: ${esc(r.text)}">` : esc(ruleRef(r.k))}</td></tr>`).join('')}
    </tbody></table></div>
    ${IS_SAP ? '<button type="button" class="btn primary small" id="rSave" style="margin-top:14px">Save clause numbers</button><p class="saved" id="rOk" hidden>Saved on this device.</p>' : '<p class="hint">Only an SAP can change the clause numbers.</p>'}
  </div></section>`;
  shell('rules', hero, main);
  const s = document.getElementById('rSave');
  if(s) s.addEventListener('click', () => { document.querySelectorAll('.rule-in').forEach(i => { STATE.ruleRefs[i.dataset.k] = i.value.trim(); }); saveState(); document.getElementById('rOk').hidden = false; });
}

/* ---------- First aid ---------- */
function firstAidPage(){
  const hero = pageHero(crumbs('<span>First aid</span>'), 'Emergency', 'Electric shock: first aid', 'Follow the site emergency arrangements and your first aid training. This page is a reminder, not a substitute for training.');
  const main = `<section class="block"><div class="wrap gc">
    <div class="warning"><strong>Make it safe first</strong><ul>
      <li>Do not touch the casualty with bare hands while they may still be in contact with the supply.</li>
      <li>Switch off and isolate the supply, or send someone to do it straight away.</li>
      <li><b>High voltage:</b> do not approach or attempt a rescue until an SAP confirms it is safe to do so.</li>
      <li><b>Low voltage, if the supply cannot be switched off:</b> stand on dry insulating material and use insulating gloves or a dry non-conducting object, such as wood, plastic or dry rope, to move the casualty clear.</li></ul></div>
    <h2>Once the danger is removed</h2><ul>
      <li>Call for help: the site emergency number, and the emergency services (999 in the UK, 112 across Europe).</li>
      <li>Check for a response. If there is none, shout for help, open the airway and check for normal breathing.</li>
      <li>If they are not breathing normally, start CPR and send for the nearest defibrillator (AED).</li>
      <li>Cool burns under cool running water for at least 20 minutes.</li>
      <li>Anyone who has had an electric shock should be checked by a medical professional, even if they feel well.</li></ul>
  </div></section>`;
  shell('firstaid', hero, main);
}

/* ---------- Controllink identity, greeting, photographs and who is on ---------- */
const CTL_MARK = `<span class="ctl-mark" aria-hidden="true"><img src="mark.png" alt=""><svg class="ctl-key" viewBox="0 0 24 32"><path d="M12 2a8 8 0 0 1 4.4 14.7l2.8 13.3H4.8l2.8-13.3A8 8 0 0 1 12 2z" fill="#F2F2F2"/></svg></span>`;
const CTL_LOCKUP = `<span class="ctl-lockup">${CTL_MARK}<span class="ctl-word">controllink</span><span class="ctl-by">by powertec</span></span>`;
const shortName = p => String((p || {}).name || '').replace(/\s*\(placeholder\)/i, '');
const greeting = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; };
const PHOTO_KEY = 'ctl-photos-v15';
function photos(){ try { return JSON.parse(localStorage.getItem(PHOTO_KEY) || '{}'); } catch(_) { return {}; } }
const photoOf = id => photos()[id] || '';
const SILHOUETTE = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="#2A3542"/><circle cx="32" cy="25" r="11" fill="#7D8792"/><path d="M10 64c2-14 11-21 22-21s20 7 22 21z" fill="#7D8792"/></svg>';
const avatar = id => { const p = photoOf(id); return p ? `<img src="${p}" alt="">` : SILHOUETTE; };
function wirePhoto(el, id){
  el = typeof el === 'string' ? document.getElementById(el) : el; if(!el) return;
  el.addEventListener('click', () => {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
    inp.addEventListener('change', () => {
      const f = inp.files && inp.files[0]; if(!f) return;
      const img = new Image(), url = URL.createObjectURL(f);
      img.onload = () => {
        const c = document.createElement('canvas'); c.width = c.height = 320; const x = c.getContext('2d');
        const side = Math.min(img.width, img.height), sx = (img.width - side) / 2, sy = Math.max(0, (img.height - side) * 0.25);
        x.drawImage(img, sx, sy, side, side, 0, 0, 320, 320); URL.revokeObjectURL(url);
        const all = photos(); all[id] = c.toDataURL('image/jpeg', 0.85);
        try { localStorage.setItem(PHOTO_KEY, JSON.stringify(all)); location.reload(); } catch(_) { alert('This browser could not save the photograph.'); }
      };
      img.src = url;
    });
    inp.click();
  });
}
/* Who is on. Only the signed-in person's status is real here: each device keeps its own records,
   so other people's statuses are example values until the shared server is in place. */
const PRESENCE_DEMO = {AP02:true, AP04:true, RQ04:true};
function presencePanel(){
  const people = [...AP_LIST.filter(a => a.status === 'Active'), ...REQUESTERS];
  const on = p => p.id === ME.id || Boolean(PRESENCE_DEMO[p.id]);
  const row = p => `<li class="${on(p) ? 'on' : 'off'}"><span class="avatar sm">${avatar(p.id)}<i class="pdot"></i></span><span><b>${esc(shortName(p))}${p.id === ME.id ? ' (you)' : ''}</b><small>${esc(p.role ? (p.lead ? 'SAP · Lead / CE' : p.role) : p.company)} · ${on(p) ? 'Online' : 'Offline'}</small></span></li>`;
  const online = people.filter(on), offline = people.filter(p => !on(p));
  return `<section class="presence"><div class="presence-head"><h3>Who's on</h3><span><i class="pdot on"></i>${online.length} online <i class="pdot"></i>${offline.length} offline</span></div>
    <ul>${online.map(row).join('')}</ul>${offline.length ? `<details class="offline"><summary>Show ${offline.length} offline</summary><ul>${offline.map(row).join('')}</ul></details>` : ''}
    <p class="hint">Demonstration: only your own status is real. Live online and offline status needs the shared server.</p></section>`;
}

/* ---------- Import a drawing: find the Controllink legend marks and number them ----------
   The legend: a hexagon marked HVI (HV point of isolation), HVE (HV earth switch) or LVI (LV point
   of isolation), with the plant and switch name written beside it as "Plant · Switch".
   Works on SVG drawings and PDF drawings exported from CAD, where the marks are stored as text.
   Nothing is numbered until an SAP checks the list and confirms it. */
const LEGEND = {HVI:{sys:'HV', kind:'Point of isolation'}, HVE:{sys:'HV', kind:'Earth switch'}, LVI:{sys:'LV', kind:'Point of isolation'}};
function pairMarks(items){
  const codes = items.filter(t => LEGEND[t.str.trim()]), others = items.filter(t => !LEGEND[t.str.trim()] && t.str.trim());
  const used = new Set(), out = [];
  codes.forEach(c => {
    let best = null, bd = Infinity;
    others.forEach((t, i) => { if(used.has(i)) return; const dx = t.x0 - c.x1, dy = Math.abs(t.cy - c.cy);
      if(dx >= -2 && dx < c.h * 8 && dy < c.h * 1.2){ const d = dx + dy * 3; if(d < bd){ bd = d; best = i; } } });
    if(best != null) used.add(best);
    const label = best != null ? others[best].str.trim() : '';
    const [board, point] = label.includes(' · ') ? label.split(' · ').map(x => x.trim()) : ['', label];
    out.push({code:c.str.trim(), x:c.cx, y:c.cy, label, board, point});
  });
  const expected = (items.map(t => (t.str.match(/legend marks:\s*(\d+)/i) || [])[1]).find(Boolean)) || '';
  return {marks:out.sort((a, b) => a.y - b.y || a.x - b.x), expected};
}
async function readSvg(file){
  const text = await file.text();
  const holder = document.createElement('div'); holder.style.cssText = 'position:absolute;left:-99999px;top:0;width:2400px';
  holder.innerHTML = text; document.body.appendChild(holder);
  const svg = holder.querySelector('svg'); if(!svg){ holder.remove(); throw new Error('This file has no drawing in it.'); }
  const vb = svg.viewBox && svg.viewBox.baseVal && svg.viewBox.baseVal.width ? svg.viewBox.baseVal : {x:0, y:0, width:+svg.getAttribute('width') || 2000, height:+svg.getAttribute('height') || 1200};
  svg.setAttribute('width', vb.width); svg.setAttribute('height', vb.height);
  const sr = svg.getBoundingClientRect(), kx = vb.width / sr.width, ky = vb.height / sr.height;
  const items = [...svg.querySelectorAll('text')].map(t => { const r = t.getBoundingClientRect(); return {str:t.textContent || '', x0:(r.left - sr.left) * kx, x1:(r.right - sr.left) * kx, cx:(r.left + r.width / 2 - sr.left) * kx, cy:(r.top + r.height / 2 - sr.top) * ky, h:r.height * ky}; });
  holder.remove();
  const img = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(text)));
  return {img, w:vb.width, h:vb.height, items};
}
async function readPdf(file){
  const lib = await import('./pdfjs.min.mjs');
  lib.GlobalWorkerOptions.workerSrc = new URL('pdfjs.worker.min.mjs', location.href).href;
  const pdf = await lib.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise, page = await pdf.getPage(1);
  const base = page.getViewport({scale:1}), scale = Math.min(4, 2400 / base.width), vp = page.getViewport({scale});
  const c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
  await page.render({canvasContext:c.getContext('2d'), viewport:vp}).promise;
  const tc = await page.getTextContent();
  const items = tc.items.filter(t => t.str).map(t => { const [a, b, , , e, f] = lib.Util.transform(vp.transform, t.transform); const h = Math.hypot(a, b) || 10, w = t.width * scale;
    return {str:t.str, x0:e, x1:e + w, cx:e + w / 2, cy:f - h * 0.35, h}; });
  return {img:c.toDataURL('image/jpeg', 0.82), w:c.width, h:c.height, items, pages:pdf.numPages};
}
function importPage(){
  if(!IS_SAP){ restrictedPage(); return; }
  const hero = pageHero(crumbs(`<a href="${U('lv-schematic.html')}">Drawings</a>`, '<span>Import</span>'), 'Drawings', 'Import a drawing', 'Upload a drawing marked with the Controllink legend. The app finds every mark, gives each point a lock number and adds the drawing to the system once an SAP has checked the list.');
  const nextNo = sys => DATA.keys.filter(k => k.sys === sys).reduce((m, k) => Math.max(m, k.n), 0) + 1;
  const main = `<section class="block"><div class="wrap">
    <div class="fgroup"><h3>The legend</h3><ul class="legend-key"><li><i class="hx hv">HVI</i>HV point of isolation</li><li><i class="hx hv">HVE</i>HV earth switch</li><li><i class="hx lv">LVI</i>LV point of isolation</li></ul>
      <p class="hint">Write the plant and switch name next to each mark as <b>Plant · Switch</b>, for example "RMU Alpha · Ring switch 1". Add "Legend marks: <i>number</i>" to the title block so the app can check nothing was missed. Works with SVG drawings and PDF drawings exported from CAD. A scanned or photographed drawing cannot be read this way.</p>
      <p class="hint">Demonstration drawing: <a class="plink txt" href="demo-drawing.pdf" download>PDF</a> · <a class="plink txt" href="demo-drawing.svg" download>SVG</a> (an invented network).</p></div>
    <div class="fgroup"><h3>Upload</h3><div class="fgrid">
      <label class="f"><span>Drawing file (PDF or SVG) *</span><input id="i-file" type="file" accept=".pdf,.svg,application/pdf,image/svg+xml"></label>
      <label class="f"><span>Drawing title *</span><input id="i-title" type="text" maxlength="80"></label>
      <label class="f"><span>Number of marks expected <small>From the title block if it is there</small></span><input id="i-exp" type="number" min="0" inputmode="numeric"></label>
    </div><p class="errors" id="iErr" hidden></p><p class="hint" id="iBusy" hidden>Reading the drawing…</p></div>
    <div id="iResult"></div>
    <div class="fgroup"><h3>Imported drawings on this device</h3>${IMPORTED.length ? `<ul class="imp-list">${IMPORTED.map(d => { const inUse = DATA.keys.some(k => k.dw === d.key && k.doc); return `<li><b>${esc(d.title)}</b><span>${d.locks.length} locks · ${esc(shortStampFull(d.at))}</span><a class="btn ghost small" href="${U('lv-schematic.html')}#dwg-${esc(d.key)}">View</a>${inUse ? '<span class="hint">Locks in use</span>' : `<button type="button" class="btn ghost small" data-del="${esc(d.key)}">Remove</button>`}</li>`; }).join('')}</ul>` : '<p class="hint">None yet.</p>'}</div>
  </div></section>`;
  shell('import', hero, main);
  const $ = id => document.getElementById(id);
  let found = null;
  document.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => {
    if(!confirm('Remove this drawing and its lock numbers from this device?')) return;
    try { localStorage.setItem(IMPORT_KEY, JSON.stringify(IMPORTED.filter(d => d.key !== b.dataset.del))); } catch(_){}
    location.reload();
  }));
  $('i-file').addEventListener('change', async () => {
    const f = $('i-file').files[0], err = $('iErr'); err.hidden = true; $('iResult').innerHTML = ''; if(!f) return;
    $('i-title').value = $('i-title').value || f.name.replace(/\.(pdf|svg)$/i, '').replace(/[-_]+/g, ' ');
    $('iBusy').hidden = false;
    try {
      const isPdf = /pdf$/i.test(f.type) || /\.pdf$/i.test(f.name);
      const d = isPdf ? await readPdf(f) : await readSvg(f);
      const p = pairMarks(d.items);
      if(p.expected && !$('i-exp').value) $('i-exp').value = p.expected;
      found = {...d, ...p, name:f.name};
      drawResult();
    } catch(e) { err.textContent = `The drawing could not be read: ${e.message || e}`; err.hidden = false; }
    $('iBusy').hidden = true;
  });
  $('i-exp').addEventListener('input', () => { if(found) drawResult(); });
  function numbered(){
    const n = {HV:nextNo('HV'), LV:nextNo('LV')};
    return found.marks.map(m => { const sys = LEGEND[m.code].sys, num = n[sys]++; return {...m, sys, n:num, id:`${sys === 'HV' ? 'H' : 'L'}-${String(num).padStart(3, '0')}`}; });
  }
  function drawResult(){
    const list = numbered(), exp = +$('i-exp').value || 0;
    const noLabel = list.filter(m => !m.label), dup = list.filter((m, i) => m.label && list.findIndex(x => x.label === m.label && x.code === m.code) !== i);
    const count = {HVI:0, HVE:0, LVI:0}; list.forEach(m => count[m.code]++);
    const okCount = !exp || exp === list.length;
    const issues = [...(okCount ? [] : [`${list.length} marks found but ${exp} expected. Check the drawing for missed or extra marks before confirming.`]),
      ...noLabel.map(m => `${m.id} (${m.code}) has no name beside it.`), ...dup.map(m => `${m.id}: "${esc(m.label)}" appears more than once.`)];
    $('iResult').innerHTML = `<div class="fgroup"><h3>Found on the drawing</h3>
      <p class="imp-count"><b>${list.length}</b> marks · HV isolation ${count.HVI} · HV earth ${count.HVE} · LV isolation ${count.LVI}${exp ? ` · expected ${exp} ${okCount ? '<span class="chip s-good">Count matches</span>' : '<span class="chip s-crit">Count does not match</span>'}` : ''}</p>
      ${issues.length ? `<div class="notice-warn"><b>Check before confirming:</b><ul>${issues.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}
      <div class="imp-preview">${previewHtml(list)}</div>
      <div class="tablebox compact"><table><thead><tr><th>Lock</th><th>Mark</th><th>Plant</th><th>Switch</th></tr></thead><tbody>${list.map(m => `<tr><td>${pill(m.id)}</td><td>${esc(LEGEND[m.code].kind)}</td><td>${esc(m.board || '—')}</td><td>${esc(m.point || '—')}</td></tr>`).join('')}</tbody></table></div>
      ${rulesList([['', 'I have checked the list against the drawing. Every point of isolation and earth switch is marked, named and numbered correctly.']])}
      <p class="errors" id="cErr" hidden></p><button type="button" class="btn primary" id="iSave"${list.length ? '' : ' disabled'}>Confirm and add ${list.length} locks</button></div>`;
    $('iSave').addEventListener('click', () => {
      const e2 = $('cErr'), fail = m => { e2.textContent = m; e2.hidden = false; };
      if(!$('i-title').value.trim()) return fail('Enter the drawing title.');
      if(!document.querySelector('#iResult .achk').checked) return fail('Confirm you have checked the list.');
      if(!okCount) return fail('The number of marks does not match. Correct the drawing or the expected number.');
      if(noLabel.length) return fail('Every mark needs a name beside it.');
      const key = 'imp' + Date.now().toString(36), title = $('i-title').value.trim();
      const sysSet = [...new Set(list.map(m => m.sys))];
      const rec = {key, title, at:stamp(), by:ME.id, img:found.img, w:found.w, h:found.h, r:0.011, view:Math.max(1600, Math.round(found.w)), sys:sysSet.length > 1 ? 'HV & LV' : sysSet[0],
        locks:list.map(m => ({id:m.id, n:m.n, sys:m.sys, board:m.board || title, point:m.code === 'HVE' ? `${m.point || m.label} · earth switch` : (m.point || m.label), x:Math.round(m.x), y:Math.round(m.y), kind:m.code}))};
      try { localStorage.setItem(IMPORT_KEY, JSON.stringify([...IMPORTED, rec])); }
      catch(_) { return fail('This device has no room left to store the drawing. Remove an imported drawing and try again.'); }
      location.href = U('lv-schematic.html') + '#dwg-' + key;
    });
  }
  function previewHtml(list){
    const D = {w:found.w, h:found.h};
    return `<div class="dwgscroll"><div class="dwgbox" data-dw="_preview" style="--dw:${Math.max(1600, Math.round(found.w))}px;--r:0.011;aspect-ratio:${D.w}/${D.h}"><img src="${found.img}" alt="Drawing preview">${list.map(m => `<span class="lk ${m.sys === 'HV' ? 'hv' : 'lv'}" style="left:${(m.x / D.w * 100).toFixed(3)}%;top:${(m.y / D.h * 100).toFixed(3)}%">${m.n}</span>`).join('')}</div></div>`;
  }
}
/* ---------- Sign-in ---------- */
function signInPage(){
  document.title = 'Sign in · Controllink by Powertec';
  const grp = (label, list) => `<optgroup label="${label}">${list.map(u => `<option value="${esc(u.id)}">${esc(u.name)} · ${esc(u.id)}${u.company && u.id.startsWith('RQ') ? ` · ${esc(u.company)}` : ''}</option>`).join('')}</optgroup>`;
  document.body.innerHTML = `<main class="signin"><div class="signin-card">
    <div class="signin-flip" role="img" aria-label="Controllink by Powertec"><div class="sf-inner">
      <div class="sf-face sf-front"><img src="logo-stack.png" alt="" class="signin-logo"></div>
      <div class="sf-face sf-back"><div class="ctl-intro static">${CTL_LOCKUP}</div></div>
    </div></div>
    <p>Sign in with your own number and PIN.</p>
    <form id="sform" novalidate>
      <label class="f"><span>Person</span><select id="s-user"><option value="">Choose your name</option>
        ${grp('SAPs', AP_LIST.filter(a => a.role === 'SAP' && a.status === 'Active'))}${grp('APs', AP_LIST.filter(a => a.role === 'AP' && a.status === 'Active'))}${grp('Competent persons', CP_LIST.filter(c => c.status === 'Active'))}${grp('Requesters and subcontractors', REQUESTERS)}</select></label>
      <label class="f"><span>PIN</span><input id="s-pin" type="password" inputmode="numeric" autocomplete="current-password" maxlength="8"></label>
      <p class="errors" id="sErr" hidden></p>
      <button type="submit" class="btn primary">Sign in</button>
    </form>
    <p class="hint">Demonstration: every PIN is ${DEMO_PIN}. This sign-in only shows how access is limited by role. It is not security: a live system needs individual accounts checked on a server.</p>
  </div></main>`;
  document.getElementById('sform').addEventListener('submit', e => {
    e.preventDefault();
    const u = document.getElementById('s-user').value, p = document.getElementById('s-pin').value, err = document.getElementById('sErr');
    if(!u || p !== DEMO_PIN){ err.textContent = !u ? 'Choose your name.' : 'The PIN is not correct.'; err.hidden = false; return; }
    try { localStorage.setItem(USER_KEY, u); } catch(_){ err.textContent = 'This browser is blocking storage, for example in a private window.'; err.hidden = false; return; }
    location.reload();
  });
}


/* ---------- Work equipment register, QR stickers and equipment amendments ----------
   Every subcontractor item has its own number and QR sticker. The sticker opens the item page.
   Default check intervals are starting values only: set them to the site rules and the
   manufacturer's instructions. In this demo the register is kept on this device. */
const TOOL_CATS = {
  liftacc:{name:'Lifting accessories (LOLER)', check:'Thorough examination', months:6, hz:['Lifting operations'], ctl:['Lift planned by a competent person; LOLER thorough examination report and tag in date','Exclusion zone kept below and around the load']},
  lift:{name:'Lifting equipment (LOLER)', check:'Thorough examination', months:12, hz:['Lifting operations'], ctl:['Lift planned by a competent person; LOLER thorough examination report and tag in date','Exclusion zone kept below and around the load']},
  access:{name:'Access equipment (ladders, stepladders, podiums)', check:'Inspection tag', months:3, hz:['Working at height'], ctl:['Equipment inspected before use and inspection tag in date','Three points of contact kept; stepladder fully opened and locked','Short-duration, light work only; area below kept clear']},
  test:{name:'Test equipment', check:'Calibration', months:12, hz:['Testing with test instruments'], ctl:['Instrument in calibration and proved on a known source before and after use','Leads and probes fused, shrouded and undamaged']},
  power:{name:'Portable electric tools', check:'Portable appliance test (PAT)', months:3, hz:['Use of portable electric tools'], ctl:['PAT in date and visual check before use','Leads routed clear of walkways and sharp edges']},
  gloves:{name:'Insulating gloves', check:'Dielectric test', months:6, hz:['Work near exposed conductors'], ctl:['Gloves of the correct class, test date in date and air-tested before use']},
  earths:{name:'Portable earths', check:'Inspection and test', months:12, hz:['Application of additional earths'], ctl:['Earths rated for the fault level, inspected and in date; applied as instructed by the SAP']}
};
const TOOL_STATUSES = ['In date','Due soon','Expired','Quarantined'];
const addMonths = (d, m) => { const x = new Date(`${d}T12:00:00`); x.setMonth(x.getMonth() + Number(m)); return x.toISOString().slice(0,10); };
const dayShift = n => new Date(Date.now() + n * 864e5).toISOString().slice(0,10);
function seedTools(){
  const L = [
    ['liftacc','Chain sling, 2 leg, 2 t','Contractor A','CS-2T-0193',-150,'TE-A-5521'],['lift','Chain hoist, 1 t','Contractor A','HO-1T-0042',-200,'TE-A-5522'],
    ['access','Stepladder, 6 tread, glass fibre','Contractor A','SL-6-118',-20,''],['access','Stepladder, 4 tread, glass fibre','Contractor B','SL-4-077',-95,''],
    ['test','Insulation resistance tester','Contractor A','IR-5KV-2210',-300,'CAL-88431'],['test','Two-pole voltage indicator','Contractor B','VI-2P-6612',-380,'CAL-88102'],
    ['test','Proving unit','Contractor C','PU-1190',-100,'CAL-88550'],['power','Cordless drill, 18 V','Contractor B','CD-18-332',-30,''],
    ['power','Cable cutter, hydraulic','Contractor C','HC-0921',-80,''],['gloves','Insulating gloves, class 0','Contractor A','IG0-2231',-60,'DT-7741'],
    ['gloves','Insulating gloves, class 2','Commissioning team','IG2-0457',-200,'DT-7650'],['earths','Portable earth set, 3 phase','Commissioning team','PE-3P-012',-120,'TR-3390'],
    ['access','Podium step, 2 tread','Contractor C','PS-2-019',-10,''],['test','Phase rotation meter','Commissioning team','PR-0081',-60,'CAL-88620']
  ];
  return L.map(([cat, desc, company, serial, ago, cert], i) => {
    const last = dayShift(ago), c = TOOL_CATS[cat];
    return {id:`WE-${String(i + 1).padStart(4,'0')}`, cat, desc, company, serial, owner:'', tag:`T-${String(4100 + i)}`, cert, last, due:addMonths(last, c.months), quarantine:i === 8 ? 'Damaged hose, withdrawn' : '', log:[[stamp(), 'Register', 'Item added to the register']]};
  });
}
const toolById = id => (STATE.tools || []).find(t => t.id === String(id || '').toUpperCase());
function toolStatus(t){
  if(t.quarantine) return 'Quarantined';
  const today = dayShift(0); if(!t.due || t.due < today) return 'Expired';
  return t.due <= dayShift(14) ? 'Due soon' : 'In date';
}
const toolUsable = t => ['In date','Due soon'].includes(toolStatus(t));
const toolUrl = id => U(`tool.html?id=${encodeURIComponent(id)}`);
const toolAbs = id => new URL(toolUrl(id), location.href).href;
const toolLink = id => `<a class="mono" href="${toolUrl(id)}">${esc(id)}</a>`;
const canEditTool = t => STAFF || (ROLE === 'requester' && (!t || t.company === MY_COMPANY));
const qrSvg = text => typeof window.QRGen === 'function' ? window.QRGen(text) : '';
function stickerHtml(t){
  const c = TOOL_CATS[t.cat];
  return `<div class="tsticker"><div class="tst-qr">${qrSvg(toolAbs(t.id))}</div><div class="tst-txt"><b>${esc(t.id)}</b><span>${esc(t.desc)}</span><span>${esc(t.company)}</span><span>${esc(c.check)} due ${esc(fmtDate(t.due))}</span><small>Scan to check before use · Controllink</small></div></div>`;
}
const stickerSheet = list => `<div class="sheets"><article class="sheet tsheet"><div class="tstickers">${list.map(stickerHtml).join('')}</div></article></div>`;

/* Equipment amendment draft: kept while the CP scans the items, then submitted. */
const AM_KEY = 'ctl-amend-v1';
const amDraft = () => { try { return JSON.parse(localStorage.getItem(AM_KEY) || 'null'); } catch(_) { return null; } };
const amSave = d => { try { d ? localStorage.setItem(AM_KEY, JSON.stringify(d)) : localStorage.removeItem(AM_KEY); } catch(_){} };
const pendingAmend = r => (r.amendments || []).find(a => ['Awaiting review','Attending point of work'].includes(a.state));
const canAmend = r => ROLE === 'cp' && recipientId(r) === ME.id && r.status === 'Live' && !pendingAmend(r);
const canReviewAmend = r => STAFF && (IS_SAP || r.ap === ME.id || (pendingAmend(r) || {}).to === ME.id);
function ramsFor(items, r){
  const have = new Set((r.ramsAdd || []).map(x => x.text)), hz = [], ctl = [];
  items.map(toolById).filter(Boolean).forEach(t => { const c = TOOL_CATS[t.cat];
    c.hz.forEach(h => { if(!have.has(h) && !hz.includes(h)) hz.push(h); }); c.ctl.forEach(x => { if(!have.has(x) && !ctl.includes(x)) ctl.push(x); }); });
  return {hz, ctl};
}
function notify(to, doc, text){
  STATE.notes = STATE.notes || [];
  [].concat(to).filter(Boolean).forEach(id => STATE.notes.unshift({id:`N${Date.now()}${Math.random().toString(36).slice(2,6)}`, to:id, doc, text, at:stamp(), read:false}));
  saveState();
}
const myNotes = () => ME ? (STATE.notes || []).filter(n => n.to === ME.id) : [];
function notesBell(){
  if(!ME) return '';
  const list = myNotes(), unread = list.filter(n => !n.read).length;
  return `<details class="nbell"><summary aria-label="Notifications${unread ? `, ${unread} unread` : ''}">Alerts${unread ? `<b>${unread}</b>` : ''}</summary><div class="nlist">${list.length ? list.slice(0,20).map(n => `<a href="${recUrl(n.doc)}" data-note="${esc(n.id)}" class="${n.read ? '' : 'unread'}"><time>${esc(shortStampFull(n.at))}</time><span>${esc(n.text)}</span></a>`).join('') : '<p>No notifications.</p>'}</div></details>`;
}
document.addEventListener('click', e => { const a = e.target.closest('[data-note]'); if(!a) return; const n = (STATE.notes || []).find(x => x.id === a.dataset.note); if(n){ n.read = true; saveState(); } });

function toolRow(t){
  const c = TOOL_CATS[t.cat];
  return `<tr data-href="${toolUrl(t.id)}"><td>${toolLink(t.id)}</td><td>${chip(toolStatus(t))}</td><td>${esc(t.desc)}</td><td>${esc(c.name)}</td><td>${esc(t.company)}</td><td>${esc(c.check)}</td><td class="mono">${esc(fmtDate(t.due))}</td><td>${(t.docs || []).map(link).join(' ') || '—'}</td></tr>`;
}
function toolsPage(){
  document.title = 'Work equipment · Controllink by Powertec';
  const qs = new URLSearchParams(location.search);
  const coOpts = [...new Set([...CONTRACTORS, ...STATE.tools.map(t => t.company)])];
  const catOpts = Object.entries(TOOL_CATS).map(([k, c]) => [c.name, k]);
  const addForm = canEditTool() ? `<details class="panel action"><summary class="btn primary small">Add an item</summary>
    <div class="fgrid" style="margin-top:12px">
      <label class="f"><span>Type *</span><select id="t-cat">${opts(catOpts, 'Choose the type')}</select></label>
      <label class="f"><span>Description *</span><input id="t-desc" maxlength="80"></label>
      <label class="f"><span>Company *</span><select id="t-co"${MY_COMPANY ? ' disabled' : ''}>${opts(coOpts, 'Choose the company')}</select></label>
      <label class="f"><span>Operative or holder</span><input id="t-owner" maxlength="60"></label>
      <label class="f"><span>Serial number *</span><input id="t-serial" maxlength="40"></label>
      <label class="f"><span>Tag number</span><input id="t-tag" maxlength="30"></label>
      <label class="f"><span>Date of last check *</span><input id="t-last" type="date" max="${dayShift(0)}"></label>
      <label class="f"><span>Certificate or report no.</span><input id="t-cert" maxlength="40"></label>
      <label class="f"><span>Interval, months * <small id="t-hint"></small></span><input id="t-months" type="number" min="1" max="60"></label>
    </div><p class="errors" id="tErr" hidden></p><button type="button" class="btn primary small" id="tAdd">Add and show the QR sticker</button></details>` : '';
  const hero = pageHero(crumbs('<span>Work equipment</span>'), 'Register', 'Work equipment', 'Every subcontractor item with its test, examination or calibration date. Each item has a QR sticker; scanning it opens the item here. Expired or quarantined items cannot be added to a safety document.');
  shell('tools', hero, `<section class="wrap reg-wrap">
    <div class="tfilters"><label class="f"><span>Search</span><input id="tq" type="search" placeholder="Number, description, serial" value="${esc(qs.get('q') || '')}"></label>
      <label class="f"><span>Company</span><select id="tco">${opts(coOpts, 'All companies')}</select></label>
      <label class="f"><span>Type</span><select id="tcat">${opts(catOpts, 'All types')}</select></label>
      <label class="f"><span>Status</span><select id="tst">${opts(TOOL_STATUSES, 'All statuses')}</select></label></div>
    <div class="doc-tools"><button type="button" class="btn ghost small" id="tPrint">Print QR stickers for the list shown</button><span class="tcount" id="tCount"></span></div>
    ${addForm}
    <div class="tablebox"><table class="reg tools-table"><thead><tr><th>Item no.</th><th>Status</th><th>Description</th><th>Type</th><th>Company</th><th>Check</th><th>Due</th><th>In use on</th></tr></thead><tbody id="tBody"></tbody></table></div></section>`);
  if(MY_COMPANY) document.getElementById('tco').value = MY_COMPANY;
  const g = id => document.getElementById(id);
  let shown = [];
  const draw = () => {
    const q = g('tq').value.trim().toLowerCase(), co = g('tco').value, cat = g('tcat').value, st = g('tst').value;
    const rank = t => ['Expired','Quarantined','Due soon','In date'].indexOf(toolStatus(t));
    shown = STATE.tools.filter(t => (!co || t.company === co) && (!cat || t.cat === cat) && (!st || toolStatus(t) === st) && (!q || [t.id, t.desc, t.serial, t.tag, t.owner, t.cert].join(' ').toLowerCase().includes(q))).sort((a, b) => rank(a) - rank(b) || a.id.localeCompare(b.id));
    g('tBody').innerHTML = shown.map(toolRow).join('') || '<tr><td colspan="8">No items match.</td></tr>';
    g('tCount').textContent = `${shown.length} of ${STATE.tools.length} items`;
  };
  ['tq','tco','tcat','tst'].forEach(id => g(id).addEventListener('input', draw)); draw();
  g('tBody').addEventListener('click', e => { if(e.target.closest('a')) return; const tr = e.target.closest('tr[data-href]'); if(tr) location.href = tr.dataset.href; });
  g('tPrint').addEventListener('click', () => { if(shown.length) a4Open(stickerSheet(shown), `QR stickers · ${shown.length} items`); });
  if(!g('tAdd')) return;
  if(MY_COMPANY) g('t-co').value = MY_COMPANY;
  g('t-cat').addEventListener('change', () => { const c = TOOL_CATS[g('t-cat').value]; g('t-months').value = c ? c.months : ''; g('t-hint').textContent = c ? `${c.check}; default ${c.months}` : ''; });
  g('tAdd').addEventListener('click', () => {
    const v = id => g(id).value.trim(), err = g('tErr');
    const miss = [['t-cat','type'],['t-desc','description'],['t-co','company'],['t-serial','serial number'],['t-last','date of last check'],['t-months','interval']].filter(([id]) => !v(id)).map(x => x[1]);
    if(miss.length){ err.textContent = `Enter the ${miss.join(', ')}.`; err.hidden = false; return; }
    const id = `WE-${String(Math.max(0, ...STATE.tools.map(t => Number(t.id.slice(3)))) + 1).padStart(4,'0')}`;
    STATE.tools.push({id, cat:v('t-cat'), desc:v('t-desc'), company:v('t-co'), owner:v('t-owner'), serial:v('t-serial'), tag:v('t-tag'), cert:v('t-cert'), last:v('t-last'), due:addMonths(v('t-last'), v('t-months')), quarantine:'', log:[[stamp(), ME.name, 'Item added to the register']]});
    saveState(); location.href = toolUrl(id);
  });
}

function toolPage(){
  const t = toolById(new URLSearchParams(location.search).get('id'));
  if(!t){ shell('tools', pageHero(crumbs(`<a href="${U('tools.html')}">Work equipment</a>`, '<span>Not found</span>'), 'Work equipment', 'Item not found', 'No item matches this number. Check the sticker or search the register.'), ''); return; }
  document.title = `${t.id} · Work equipment`;
  const c = TOOL_CATS[t.cat], st = toolStatus(t), dr = amDraft(), hit = dr && find(dr.doc), already = dr && dr.items.includes(t.id);
  const addBox = hit && canAmend(hit.r) ? `<div class="panel action tadd"><h3>Amendment to ${esc(dr.doc)}</h3>
    ${already ? `<p>This item is already on the amendment.</p>` : toolUsable(t) ? `<p>Add this item to the equipment amendment for ${esc(dr.doc)}.</p><button type="button" class="btn primary" id="tToDoc">Add to ${esc(dr.doc)}</button>` : `<p class="errors">This item is ${esc(st.toLowerCase())} and cannot be used. Choose another item.</p>`}
    <a class="btn ghost small" href="${recUrl(dr.doc)}">Back to ${esc(dr.doc)}</a></div>` : '';
  const edit = canEditTool(t) ? `<details class="panel action"><summary class="btn ghost small">Record a new check or quarantine</summary>
    <div class="fgrid" style="margin-top:12px"><label class="f"><span>Date of check *</span><input id="e-last" type="date" max="${dayShift(0)}"></label>
    <label class="f"><span>Interval, months *</span><input id="e-months" type="number" min="1" max="60" value="${c.months}"></label>
    <label class="f"><span>Certificate or report no.</span><input id="e-cert" maxlength="40" value="${esc(t.cert)}"></label>
    <label class="f"><span>Tag number</span><input id="e-tag" maxlength="30" value="${esc(t.tag)}"></label></div>
    <button type="button" class="btn primary small" id="eSave">Save check</button>
    <label class="f" style="margin-top:14px"><span>Quarantine reason</span><input id="e-q" maxlength="120" value="${esc(t.quarantine)}"></label>
    <button type="button" class="btn ghost small" id="eQ">${t.quarantine ? 'Update quarantine' : 'Quarantine item'}</button>${t.quarantine ? ' <button type="button" class="btn ghost small" id="eRel">Return to service</button>' : ''}
    <p class="errors" id="eErr" hidden></p></details>` : '';
  const hero = pageHero(crumbs(`<a href="${U('tools.html')}">Work equipment</a>`, `<span>${esc(t.id)}</span>`), c.name, `${t.id} · ${t.desc}`, '');
  shell('tools', hero, `<section class="wrap rec-grid"><div>
    ${addBox}<div class="panel tstat ${st === 'In date' ? 'ok' : st === 'Due soon' ? 'warn' : 'bad'}"><b>${esc(st)}</b><span>${st === 'Expired' ? `${esc(c.check)} was due ${esc(fmtDate(t.due))}. Do not use.` : st === 'Quarantined' ? `Withdrawn: ${esc(t.quarantine)}. Do not use.` : `${esc(c.check)} due ${esc(fmtDate(t.due))}.`}</span></div>
    ${fields([['Item no.', mono(t.id)], ['Status', chip(st)], ['Type', esc(c.name)], ['Description', esc(t.desc)], ['Company', esc(t.company)], ['Operative or holder', esc(t.owner)], ['Serial number', mono(t.serial)], ['Tag number', mono(t.tag)], ['Check required', esc(c.check)], ['Certificate or report no.', mono(t.cert)], ['Last check', esc(fmtDate(t.last))], ['Next due', esc(fmtDate(t.due))], ['In use on', (t.docs || []).map(link).join(' ')], ['Hazards added to the RAMS when used', esc(c.hz.join('; ')), 1]])}
    ${edit}</div><aside>
    <div class="panel"><h3>QR sticker</h3>${stickerHtml(t)}<button type="button" class="btn ghost small" id="tSticker" style="margin-top:12px">Print sticker</button></div>
    <div class="panel"><h3>History</h3><ol class="log">${t.log.map(([at, who, m]) => `<li><time>${esc(shortStampFull(at))}</time><span>${esc(m)} · ${esc(who)}</span></li>`).join('')}</ol></div></aside></section>`);
  const g = id => document.getElementById(id);
  g('tSticker').addEventListener('click', () => a4Open(stickerSheet([t]), `QR sticker · ${t.id}`));
  if(g('tToDoc')) g('tToDoc').addEventListener('click', () => { dr.items.push(t.id); amSave(dr); location.href = recUrl(dr.doc); });
  const log = m => { t.log.push([stamp(), ME.name, m]); saveState(); location.reload(); };
  if(g('eSave')) g('eSave').addEventListener('click', () => {
    const d = g('e-last').value, m = g('e-months').value;
    if(!d || !m){ g('eErr').textContent = 'Enter the date of the check and the interval.'; g('eErr').hidden = false; return; }
    Object.assign(t, {last:d, due:addMonths(d, m), cert:g('e-cert').value.trim(), tag:g('e-tag').value.trim()});
    log(`${c.check} recorded ${fmtDate(d)}, next due ${fmtDate(t.due)}${t.cert ? `, certificate ${t.cert}` : ''}`);
  });
  if(g('eQ')) g('eQ').addEventListener('click', () => { const q = g('e-q').value.trim(); if(!q){ g('eErr').textContent = 'Enter the quarantine reason.'; g('eErr').hidden = false; return; } t.quarantine = q; log(`Quarantined: ${q}`); });
  if(g('eRel')) g('eRel').addEventListener('click', () => { t.quarantine = ''; log('Returned to service'); });
}

/* Panels on the safety document */
function amendPanel(r){
  const dr = amDraft(), mine = dr && dr.doc === r.id;
  if(!canAmend(r)) return '';
  if(!mine) return `<div class="panel action" id="amPanel"><h3>Need more equipment?</h3><p>Add work equipment to this document. The document is suspended until the issuing AP or SAP approves the change.</p><button type="button" class="btn primary small" id="amStart">Amend: add equipment</button></div>`;
  const items = dr.items.map(toolById).filter(Boolean), {hz, ctl} = ramsFor(dr.items, r);
  return `<div class="panel action" id="amPanel"><h3>Amendment: add equipment</h3>
    <p>Scan each item's QR sticker with your phone camera, or enter its number.</p>
    <div class="am-add"><input id="amId" placeholder="WE-0001" maxlength="12" autocomplete="off" inputmode="text"><button type="button" class="btn ghost small" id="amAdd">Add</button>${'BarcodeDetector' in window ? '<button type="button" class="btn ghost small" id="amScan">Scan in the app</button>' : ''}</div>
    <video id="amVid" playsinline muted hidden></video><p class="errors" id="amErr" hidden></p>
    ${items.length ? `<ul class="am-items">${items.map(t => `<li><span>${toolLink(t.id)} ${esc(t.desc)} · ${esc(t.company)}</span>${chip(toolStatus(t))}<button type="button" class="btn ghost small" data-amdel="${esc(t.id)}">Remove</button></li>`).join('')}</ul>` : '<p class="sh-none">No items added yet.</p>'}
    ${hz.length ? `<h4 class="am-h">RAMS additions</h4><p><b>Hazards:</b> ${esc(hz.join('; '))}</p><ul class="am-ctl">${ctl.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : items.length ? '<p>No new hazards: the RAMS additions already cover these items.</p>' : ''}
    <label class="f"><span>Why is the equipment needed? *</span><textarea id="amWhy" rows="2" maxlength="300"></textarea></label>
    ${sigHtml('am', 'Competent person', ME.name)}
    <div class="am-go"><button type="button" class="btn primary small" id="amSubmit">Submit and suspend the document</button><button type="button" class="btn ghost small" id="amCancel">Discard amendment</button></div></div>`;
}
function amendReview(r){
  const a = pendingAmend(r); if(!a) return '';
  const items = a.items.map(id => toolById(id) || {id, desc:'Not in the register', company:'', cat:''});
  const list = `<ul class="am-items">${items.map(t => `<li><span>${toolLink(t.id)} ${esc(t.desc)}${t.company ? ` · ${esc(t.company)}` : ''}${t.cat ? ` · ${esc(TOOL_CATS[t.cat].check)} due ${esc(fmtDate(t.due))}${t.cert ? `, cert ${esc(t.cert)}` : ''}` : ''}</span>${t.cat ? chip(toolStatus(t)) : ''}</li>`).join('')}</ul>
    ${a.hz.length ? `<p><b>RAMS additions, hazards:</b> ${esc(a.hz.join('; '))}</p><ul class="am-ctl">${a.ctl.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
    <p><b>Reason:</b> ${esc(a.reason)}</p><p class="saved">Requested by ${esc(personName(a.by))} at ${esc(shortStampFull(a.at))}.${a.state === 'Attending point of work' ? ` ${esc(personName(a.attendBy))} is attending the point of work (${esc(shortStampFull(a.attendAt))}).` : ''}</p>`;
  if(!canReviewAmend(r)) return `<div class="panel"><h3>Equipment amendment: ${esc(a.state.toLowerCase())}</h3><p>The document is suspended until the issuing AP or SAP reviews the change. Do not use the new equipment until it is approved.</p>${list}</div>`;
  const bad = items.filter(t => !t.cat || !toolUsable(t));
  return `<div class="panel action" id="amRev"><h3>Review equipment amendment ${esc(a.id)}</h3>${list}
    ${bad.length ? `<p class="errors">${bad.map(t => esc(t.id)).join(', ')} ${bad.length === 1 ? 'is' : 'are'} no longer in date. Decline, or ask for a replacement.</p>` : ''}
    <label class="f"><span>Comment</span><textarea id="amNote" rows="2" maxlength="300"></textarea></label>
    ${sigHtml('amR', roleName(), ME.name)}<p class="errors" id="amRErr" hidden></p>
    <div class="am-go">${bad.length ? '' : '<button type="button" class="btn primary small" data-amr="approve">Approve and re-release</button>'}${a.state === 'Awaiting review' ? '<button type="button" class="btn ghost small" data-amr="attend">Investigate at point of work</button>' : ''}<button type="button" class="btn ghost small" data-amr="decline">Decline</button></div></div>`;
}
function wireAmend(r){
  const g = id => document.getElementById(id), err = g('amErr');
  if(g('amStart')) g('amStart').addEventListener('click', () => { amSave({doc:r.id, items:[]}); location.reload(); });
  const add = raw => {
    const m = String(raw || '').match(/WE-\d{4}/i), t = m && toolById(m[0]);
    if(!t){ err.textContent = 'No item with that number.'; err.hidden = false; return false; }
    if(!toolUsable(t)){ err.textContent = `${t.id} is ${toolStatus(t).toLowerCase()} and cannot be used.`; err.hidden = false; return false; }
    const dr = amDraft(); if(!dr.items.includes(t.id)) dr.items.push(t.id); amSave(dr); location.reload(); return true;
  };
  if(g('amAdd')) g('amAdd').addEventListener('click', () => add(g('amId').value));
  if(g('amId')) g('amId').addEventListener('keydown', e => { if(e.key === 'Enter'){ e.preventDefault(); add(g('amId').value); } });
  if(g('amScan')) g('amScan').addEventListener('click', async () => {
    const v = g('amVid');
    try {
      const s = await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}}); v.srcObject = s; v.hidden = false; await v.play();
      const det = new BarcodeDetector({formats:['qr_code']});
      const tick = async () => { const c = await det.detect(v).catch(() => []); if(c.length){ s.getTracks().forEach(x => x.stop()); v.hidden = true; add(c[0].rawValue); } else requestAnimationFrame(tick); };
      tick();
    } catch(_){ err.textContent = 'The camera is not available. Use the phone camera or enter the number.'; err.hidden = false; }
  });
  document.querySelectorAll('[data-amdel]').forEach(b => b.addEventListener('click', () => { const dr = amDraft(); dr.items = dr.items.filter(x => x !== b.dataset.amdel); amSave(dr); location.reload(); }));
  if(g('amCancel')) g('amCancel').addEventListener('click', () => { amSave(null); location.reload(); });
  if(g('amSubmit')){
    const pads = wireSigs(g('amPanel'));
    g('amSubmit').addEventListener('click', () => {
      const dr = amDraft(), why = g('amWhy').value.trim(), img = pads.am();
      if(!dr.items.length || !why || !img){ err.textContent = !dr.items.length ? 'Add at least one item.' : 'Enter the reason and sign.'; err.hidden = false; return; }
      const now = stamp(), {hz, ctl} = ramsFor(dr.items, r), to = r.ap || '';
      const a = {id:`AM-${(r.amendments || []).length + 1}`, at:now, by:ME.id, items:dr.items, hz, ctl, reason:why, img, to, state:'Awaiting review'};
      addEvent({op:'update', id:r.id, at:now, set:{status:'Suspended', amendments:[...(r.amendments || []), a], suspensions:[...(r.suspensions || []), {at:now, by:ME.id, action:'Suspended', reason:`Equipment amendment ${a.id}: ${dr.items.join(', ')}`}]}, lines:[`Suspended for equipment amendment ${a.id} by ${ME.name}: ${dr.items.join(', ')}. ${why}`]});
      const saps = AP_LIST.filter(x => x.role === 'SAP' && x.status === 'Active').map(x => x.id);
      notify(to ? [to] : saps, r.id, `${r.id} suspended: ${shortName(ME)} asks to add ${dr.items.join(', ')}. Review needed.`);
      amSave(null); location.replace(recUrl(r.id));
    });
  }
  const rev = g('amRev'); if(!rev) return;
  const pads = wireSigs(rev);
  rev.querySelectorAll('[data-amr]').forEach(b => b.addEventListener('click', () => {
    const act = b.dataset.amr, note = g('amNote').value.trim(), img = pads.amR(), e2 = g('amRErr'), now = stamp(), a = pendingAmend(r);
    if(!img){ e2.textContent = 'Sign to record your decision.'; e2.hidden = false; return; }
    if(act === 'decline' && !note){ e2.textContent = 'Enter the reason for declining in the comment.'; e2.hidden = false; return; }
    const upd = x => r.amendments.map(y => y.id === a.id ? {...y, ...x} : y);
    if(act === 'attend'){
      addEvent({op:'update', id:r.id, at:now, set:{amendments:upd({state:'Attending point of work', attendBy:ME.id, attendAt:now, attendNote:note})}, lines:[`${a.id}: ${ME.name} attending the point of work before deciding${note ? `. ${note}` : ''}`]});
      notify(a.by, r.id, `${r.id}: ${shortName(ME)} is coming to the point of work to check the equipment. The document stays suspended.`);
    } else {
      const ok = act === 'approve';
      const set = {status:'Live', amendments:upd({state: ok ? 'Approved' : 'Declined', decBy:ME.id, decAt:now, decNote:note, decImg:img}), suspensions:[...(r.suspensions || []), {at:now, by:ME.id, action:'Reinstated', reason:`Equipment amendment ${a.id} ${ok ? 'approved' : 'declined'}${note ? `: ${note}` : ''}`}]};
      if(ok){ set.tools = [...new Set([...(r.tools || []), ...a.items])]; set.ramsAdd = [...(r.ramsAdd || []), ...a.hz.map(text => ({kind:'Hazard', text, am:a.id})), ...a.ctl.map(text => ({kind:'Control', text, am:a.id}))]; }
      if(ok){ a.items.forEach(id => { const t = toolById(id); if(t) t.log.push([now, ME.name, `Approved for use on ${r.id} (${a.id})`]); }); saveState(); }
      addEvent({op:'update', id:r.id, at:now, set, lines:[`${a.id} ${ok ? 'approved' : 'declined'} by ${ME.name}${note ? `: ${note}` : ''}. Document re-released${ok ? ` with ${a.items.join(', ')}` : ' without the extra equipment'}`]});
      notify(a.by, r.id, ok ? `${r.id} re-released. ${a.items.join(', ')} approved for use.` : `${r.id} re-released without the extra equipment. Declined: ${note}`);
    }
    location.replace(recUrl(r.id));
  }));
}
/* Section on page 2 of the printed document */
function equipSheet(r){
  const ts = (r.tools || []).map(id => toolById(id) || {id, desc:'', cat:''}), am = (r.amendments || []).filter(a => a.state === 'Approved');
  if(!ts.length && !(r.ramsAdd || []).length) return '';
  return `<h5>Work equipment (from the request and approved amendments)</h5><table class="sh-table"><thead><tr><th>Item</th><th>Description</th><th>Check due</th><th>Certificate</th></tr></thead><tbody>${ts.map(t => `<tr><td><b>${esc(t.id)}</b></td><td>${esc(t.desc)}</td><td>${esc(fmtDate(t.due))}</td><td>${esc(t.cert || '—')}</td></tr>`).join('')}</tbody></table>
    ${(r.ramsAdd || []).length ? `<h5>RAMS additions</h5><ul class="sh-prec">${r.ramsAdd.map(x => `<li>${esc(x.kind)}: ${esc(x.text)} <small>(${esc(x.am)})</small></li>`).join('')}</ul>` : ''}
    ${am.map(a => `<p class="sh-ce">${esc(a.id)} approved by <b>${esc(personName(a.decBy))}</b> at ${esc(shortStampFull(a.decAt))}${a.decNote ? `: ${esc(a.decNote)}` : ''}</p>`).join('')}`;
}

/* ---------- Start ---------- */
window.addEventListener('error', ev => {
  let t = document.getElementById('appErr');
  if(!t){ t = document.createElement('div'); t.id = 'appErr'; t.className = 'app-err'; document.body.appendChild(t); }
  t.textContent = `Something went wrong: ${ev.message || 'unknown error'}. Please send a screenshot of this message.`;
});

loadState();
if(!STATE.precautions) STATE.precautions = PREC_SEED.map(p => ({...p}));
if(!STATE.ruleRefs) STATE.ruleRefs = {};
if(!STATE.opRequests) STATE.opRequests = seedOps();
if(!STATE.tools) STATE.tools = seedTools();
if(!STATE.notes) STATE.notes = [];
saveState();
loadEvents().forEach(applyEvent);
normaliseDocs();
syncRegisters();
STATE.tools.forEach(t => { t.docs = allDocs().filter(d => HOLDING.includes(d.status) && (d.tools || []).includes(t.id)).map(d => d.id); });
const page = document.body.dataset.page;
if(page === 'print') printPage();
else if(!ME) signInPage();
else if(page === 'home') home();
else if(page === 'irlist') opListPage('IR');
else if(page === 'erlist') opListPage('ER');
else if(page === 'opnew') opNewPage();
else if(page === 'oprec') opRecPage();
else if(page === 'precautions') precautionsPage();
else if(page === 'rules') rulesPage();
else if(page === 'firstaid') firstAidPage();
else if(page === 'import') importPage();
else if(page.startsWith('guide')) guidePage();
else if(page === 'requests') requestsPage();
else if(page === 'requestnew') requestNewPage();
else if(page === 'requestrec') requestRecPage();
else if(page === 'programme') programmePage();
else if(page === 'clearance') clearancePage();
else if(page === 'equipment') equipmentPage();
else if(page === 'tools') toolsPage();
else if(page === 'tool') toolPage();
else if(page === 'registers') registersPage();
else if(page === 'security') securityPage();
else if(page === 'staff') staffPage();
else if(page === 'expired') expiredPage();
else if(page === 'ptw') ptwChooser();
else if(PAGES[page]) tracker(page);
else if(page === 'record') record();
else if(page === 'schematic') schematic();
else if(page === 'references') references();
else if(page === 'procedure') procedure();
else if(page === 'new') newDoc();
/* Opening the alerts list marks them as read */
document.addEventListener('toggle', e => {
  const d = e.target; if(!d.classList || !d.classList.contains('nbell') || !d.open) return;
  let changed = false; myNotes().forEach(n => { if(!n.read){ n.read = true; changed = true; } });
  if(changed){ saveState(); const b = d.querySelector('summary b'); if(b) b.remove(); }
}, true);
