import { createContext, useContext, useState, useMemo } from "react";

const HostelContext = createContext(null);

const INITIAL_ROOMS = [
  {
    id: "101",
    number: "101",
    floor: "1st Floor",
    type: "4-Bed AC Bunk Dorm",
    ac: true,
    windowView: "Garden Courtyard",
    beds: [
      { id: "101-A1", label: "101-A1", bunkType: "Lower Bunk", status: "available", monthlyPrice: 6500, nightlyPrice: 450, position: "left-lower" },
      { id: "101-A2", label: "101-A2", bunkType: "Upper Bunk", status: "occupied", monthlyPrice: 6000, nightlyPrice: 400, resident: "Aarav Sharma", checkout: "2027-03-15", rentPaid: true, position: "left-upper" },
      { id: "101-B1", label: "101-B1", bunkType: "Lower Bunk", status: "occupied", monthlyPrice: 6500, nightlyPrice: 450, resident: "Rohan Verma", checkout: "2027-02-28", rentPaid: false, dueAmount: 6500, position: "right-lower" },
      { id: "101-B2", label: "101-B2", bunkType: "Upper Bunk", status: "available", monthlyPrice: 6000, nightlyPrice: 400, position: "right-upper" },
    ],
  },
  {
    id: "102",
    number: "102",
    floor: "1st Floor",
    type: "4-Bed Non-AC Bunk Dorm",
    ac: false,
    windowView: "Street Balcony",
    beds: [
      { id: "102-A1", label: "102-A1", bunkType: "Lower Bunk", status: "available", monthlyPrice: 4800, nightlyPrice: 320, position: "left-lower" },
      { id: "102-A2", label: "102-A2", bunkType: "Upper Bunk", status: "available", monthlyPrice: 4500, nightlyPrice: 300, position: "left-upper" },
      { id: "102-B1", label: "102-B1", bunkType: "Lower Bunk", status: "occupied", monthlyPrice: 4800, nightlyPrice: 320, resident: "Kabir Mehta", checkout: "2027-04-10", rentPaid: true, position: "right-lower" },
      { id: "102-B2", label: "102-B2", bunkType: "Upper Bunk", status: "occupied", monthlyPrice: 4500, nightlyPrice: 300, resident: "Vikram Nair", checkout: "2027-01-30", rentPaid: false, dueAmount: 4500, position: "right-upper" },
    ],
  },
  {
    id: "201",
    number: "201",
    floor: "2nd Floor",
    type: "2-Bed AC Twin Studio",
    ac: true,
    windowView: "City Skyline",
    beds: [
      { id: "201-S1", label: "201-S1", bunkType: "Single Bed", status: "available", monthlyPrice: 9500, nightlyPrice: 650, position: "left-single" },
      { id: "201-S2", label: "201-S2", bunkType: "Single Bed", status: "occupied", monthlyPrice: 9500, nightlyPrice: 650, resident: "Siddharth Rao", checkout: "2027-05-01", rentPaid: true, position: "right-single" },
    ],
  },
];

const INITIAL_TICKETS = [
  {
    id: "#TKT-104",
    title: "AC cooling low in Room 101",
    roomBed: "Room 101 - Bed 101-A1",
    category: "AC / Cooling",
    priority: "High",
    status: "In Progress",
    assignedTo: "Suresh - Electrician",
    wardenNote: "Technician inspecting compressor unit today at 4 PM.",
    createdAt: "2h ago",
  },
  {
    id: "#TKT-103",
    title: "Wi-Fi router drop on 2nd floor",
    roomBed: "Room 201 - Bed 201-S1",
    category: "Wi-Fi / Network",
    priority: "Medium",
    status: "Open",
    assignedTo: "Unassigned",
    wardenNote: "",
    createdAt: "5h ago",
  },
  {
    id: "#TKT-102",
    title: "Locker hinge loose on 102-B1",
    roomBed: "Room 102 - Bed 102-B1",
    category: "Furniture",
    priority: "Low",
    status: "Resolved",
    assignedTo: "Housekeeping Team",
    wardenNote: "Hinge replaced and tested.",
    createdAt: "1d ago",
  },
];

export function HostelProvider({ children }) {
  const [role, setRole] = useState("guest"); // 'guest' | 'admin'
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [selectedBedId, setSelectedBedId] = useState("101-A1");
  const [aiDrawerOpen, setAiDrawerOpen] = useState(false);

  const [messMenu] = useState({
    breakfast: "Aloo Paratha, Curd, Poha & Masala Chai (7:30–9:30 AM)",
    lunch: "Dal Tadka, Jeera Rice, Roti, Mix Veg & Salad (12:30–2:30 PM)",
    dinner: "Paneer Butter Masala, Naan, Pulao & Gulab Jamun (7:30–9:30 PM)",
  });

  const [messAttendance, setMessAttendance] = useState({
    breakfast: true,
    lunch: true,
    dinner: false,
  });

  const [messRating, setMessRating] = useState(4);
  const [tickets, setTickets] = useState(INITIAL_TICKETS);

  const [activeStay, setActiveStay] = useState({
    residentName: "Nafees (Guest)",
    bedId: "101-A1",
    roomNumber: "101",
    messPlan: "Standard 3-Meal Plan",
    feeStatus: "Paid (Valid till Jan 31)",
    wifiSsid: "HavenStay_5G",
    wifiPass: "Haven#2026!",
    gateCode: "HS-9942-101A1",
  });

  const toggleRole = () => setRole((prev) => (prev === "guest" ? "admin" : "guest"));

  const { availableBedsCount, totalBedsCount } = useMemo(() => {
    let avail = 0;
    let total = 0;
    rooms.forEach((r) => {
      r.beds.forEach((b) => {
        total += 1;
        if (b.status === "available") avail += 1;
      });
    });
    return { availableBedsCount: avail, totalBedsCount: total };
  }, [rooms]);

  const bookBed = (bedId, details) => {
    setRooms((prev) =>
      prev.map((room) => ({
        ...room,
        beds: room.beds.map((bed) =>
          bed.id === bedId
            ? {
                ...bed,
                status: "occupied",
                resident: details.fullName || "New Resident",
                checkout: details.checkoutDate || "2027-06-30",
                rentPaid: true,
              }
            : bed
        ),
      }))
    );
    const roomNum = bedId.split("-")[0];
    setActiveStay((prev) => ({
      ...prev,
      residentName: details.fullName || prev.residentName,
      bedId,
      roomNumber: roomNum,
      messPlan: details.messPlan || prev.messPlan,
      feeStatus: "Paid (Just Confirmed)",
      gateCode: `HS-${Math.floor(1000 + Math.random() * 9000)}-${bedId}`,
    }));
  };

  const addTicket = (ticket) => {
    const newTicket = {
      id: `#TKT-${Math.floor(105 + Math.random() * 890)}`,
      status: "Open",
      assignedTo: "Unassigned",
      wardenNote: "",
      createdAt: "Just now",
      ...ticket,
    };
    setTickets((prev) => [newTicket, ...prev]);
  };

  const updateTicket = (ticketId, updates) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, ...updates } : t))
    );
  };

  const cycleTicketStatus = (ticketId) => {
    const order = ["Open", "In Progress", "Resolved"];
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id !== ticketId) return t;
        const nextIdx = (order.indexOf(t.status) + 1) % order.length;
        return { ...t, status: order[nextIdx] };
      })
    );
  };

  const value = {
    role,
    setRole,
    toggleRole,
    rooms,
    availableBedsCount,
    totalBedsCount,
    selectedBedId,
    setSelectedBedId,
    bookBed,
    messMenu,
    messAttendance,
    setMessAttendance,
    messRating,
    setMessRating,
    tickets,
    addTicket,
    updateTicket,
    cycleTicketStatus,
    activeStay,
    aiDrawerOpen,
    setAiDrawerOpen,
  };

  return <HostelContext.Provider value={value}>{children}</HostelContext.Provider>;
}

export function useHostel() {
  const ctx = useContext(HostelContext);
  if (!ctx) throw new Error("useHostel must be used inside HostelProvider");
  return ctx;
}
