/**
 * 100% Client-Side Local Hostel Co-Pilot Engine
 * Zero external API keys or network calls required.
 */

function autoTriageTicket(text) {
  const q = text.toLowerCase();
  if (q.includes("ac") || q.includes("fan") || q.includes("heater") || q.includes("cool")) {
    return { category: "HVAC / Cooling", priority: "High" };
  }
  if (q.includes("water") || q.includes("leak") || q.includes("pipe")) {
    return { category: "Plumbing", priority: "High" };
  }
  if (q.includes("wifi") || q.includes("internet") || q.includes("network")) {
    return { category: "Network / IT", priority: "High" };
  }
  if (q.includes("clean") || q.includes("wash") || q.includes("trash")) {
    return { category: "Housekeeping", priority: "Medium" };
  }
  return { category: "General Maintenance", priority: "Medium" };
}

export function getHostelCoPilotReply(query, activeRole, hostelData) {
  const q = (query || "").toLowerCase().trim();
  const {
    rooms = [],
    availableBedsCount = 0,
    totalBedsCount = 0,
    messMenu = {},
    tickets = [],
    addTicket,
  } = hostelData || {};

  // 1. Maintenance / Complaint -> Auto-create ticket
  const maintenanceKeywords = ["water", "heater", "fan", "clean", "broken", "issue", "not working", "repair", "leak"];
  if (maintenanceKeywords.some((kw) => q.includes(kw))) {
    const { category, priority } = autoTriageTicket(query);
    const createdTicket = {
      title: query.trim(),
      room: "101",
      category,
      priority,
    };
    if (typeof addTicket === "function") {
      addTicket(createdTicket);
    }
    return {
      text: `I've logged a maintenance ticket for you and notified the hostel staff.`,
      ticketCreated: {
        ...createdTicket,
        status: "Open",
      },
    };
  }

  // 2. Exact Non-AC Query (must check BEFORE generic "ac"!)
  if (q.includes("non-ac") || q.includes("non ac") || q.includes("without ac")) {
    const nonAcRooms = rooms.filter((r) => r.ac === false);
    const matchedRooms = nonAcRooms.map((r) => ({
      ...r,
      availableBeds: r.beds.filter((b) => b.status === "available"),
    }));
    return {
      text:
        matchedRooms.length > 0
          ? `Here are our Non-AC rooms (${matchedRooms.reduce((s, r) => s + r.availableBeds.length, 0)} available beds):`
          : "No Non-AC rooms are currently configured.",
      matchedRooms,
    };
  }

  // 3. Exact AC Query
  if (q.includes("ac rooms") || q.includes("air conditioned") || q.includes("with ac") || /\bac\b/.test(q)) {
    const acRooms = rooms.filter((r) => r.ac === true);
    const matchedRooms = acRooms.map((r) => ({
      ...r,
      availableBeds: r.beds.filter((b) => b.status === "available"),
    }));
    return {
      text: `Here are our Air-Conditioned (AC) rooms (${matchedRooms.reduce((s, r) => s + r.availableBeds.length, 0)} available beds):`,
      matchedRooms,
    };
  }

  // 4. Budget / Room Type / Available Beds Queries
  const underMatch = q.match(/under\s*₹?\s*(\d+)/);
  if (underMatch || q.includes("available") || q.includes("bed") || q.includes("room") || q.includes("single") || q.includes("twin") || q.includes("bunk")) {
    const maxPrice = underMatch ? parseInt(underMatch[1], 10) : Infinity;
    const wantSingle = q.includes("single") || q.includes("private") || q.includes("twin");
    const wantBunk = q.includes("bunk") || q.includes("dorm");

    const matchedRooms = rooms
      .map((r) => {
        const availableBeds = r.beds.filter((b) => {
          if (b.status !== "available") return false;
          if (b.monthlyPrice > maxPrice) return false;
          if (wantSingle && !b.bunkType.toLowerCase().includes("single")) return false;
          if (wantBunk && !b.bunkType.toLowerCase().includes("bunk")) return false;
          return true;
        });
        return { ...r, availableBeds };
      })
      .filter((r) => r.availableBeds.length > 0);

    return {
      text:
        matchedRooms.length > 0
          ? `Found ${matchedRooms.reduce((s, r) => s + r.availableBeds.length, 0)} matching available bed(s):`
          : "No available beds matched those exact filters. Try increasing your budget or viewing all rooms in 3D.",
      matchedRooms,
    };
  }

  // 5. Mess / Food
  if (q.includes("mess") || q.includes("food") || q.includes("menu") || q.includes("breakfast") || q.includes("lunch") || q.includes("dinner")) {
    return {
      text: `Today's Mess Menu:\n• Breakfast: ${messMenu.breakfast || "Aloo Paratha & Chai (7:30–9:30 AM)"}\n• Lunch: ${messMenu.lunch || "Dal Tadka, Rice & Roti (12:30–2:30 PM)"}\n• Dinner: ${messMenu.dinner || "Paneer Butter Masala & Naan (7:30–9:30 PM)"}`,
    };
  }

  // 6. Wi-Fi / Rules / Check-in
  if (q.includes("wifi") || q.includes("password") || q.includes("rule") || q.includes("timing") || q.includes("check in") || q.includes("check-in")) {
    return {
      text: `Hostel Essentials:\n• Wi-Fi: HavenStay_5G (Password: Haven#2026!)\n• Check-in: 12:00 PM | Check-out: 11:00 AM\n• Gate Curfew: 10:30 PM (Digital QR Pass required after hours)\n• Quiet Hours: 11:00 PM – 6:00 AM`,
    };
  }

  // 7. Warden / Admin Queries
  if (q.includes("occupancy") || q.includes("dues") || q.includes("rent") || q.includes("warden") || q.includes("admin") || q.includes("briefing") || q.includes("ticket")) {
    if (activeRole !== "admin") {
      return {
        text: "Operational data (occupancy %, rent dues ledger, and resident details) is restricted to Warden / Admin mode. Use the Role Switcher pill in the top navbar to switch to Warden / Admin.",
      };
    }
    const occupiedBeds = rooms.flatMap((r) => r.beds.filter((b) => b.status === "occupied"));
    const totalDues = occupiedBeds.reduce((sum, b) => sum + (b.rentPaid ? 0 : b.dueAmount || b.monthlyPrice), 0);
    const occupancyPct = totalBedsCount > 0 ? Math.round(((totalBedsCount - availableBedsCount) / totalBedsCount) * 100) : 0;
    const openTickets = tickets.filter((t) => t.status !== "Resolved").length;

    return {
      text: `Warden Briefing:\n• Occupancy: ${occupancyPct}% (${totalBedsCount - availableBedsCount}/${totalBedsCount} beds occupied)\n• Pending Rent Dues: ₹${totalDues.toLocaleString()}\n• Active Maintenance Tickets: ${openTickets} open/in-progress`,
    };
  }

  // 8. Greetings / General Help
  return {
    text:
      activeRole === "admin"
        ? `Hello Warden! I'm HavenAI (100% local). Ask me for a daily briefing, occupancy %, pending rent dues, or filter rooms like "non-ac rooms" or "ac rooms".`
        : `Hi there! I'm HavenAI. You can ask me to filter rooms (e.g. "non-ac rooms", "ac rooms", "under 7000"), check today's mess menu, get Wi-Fi details, or report a maintenance issue!`,
  };
}
