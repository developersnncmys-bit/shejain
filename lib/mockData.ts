export type CustomerStatus = "active" | "blacklisted";
export type BookingStatus = "pending" | "confirmed" | "in_progress" | "completed" | "cancelled";
export type TicketStatus = "open" | "in_progress" | "resolved" | "closed";
export type TicketPriority = "low" | "medium" | "high";
export type ReviewStatus = "visible" | "hidden" | "flagged";

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  language: string;
  joinedOn: string;
  totalBookings: number;
  status: CustomerStatus;
  avatar?: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  minPrice: number;
  maxPrice: number;
  active: boolean;
  vendorCount: number;
  bookingCount: number;
}

export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  categoryId: string;
  categoryName: string;
  vendorName: string;
  bookingDate: string;
  scheduledFor: string;
  status: BookingStatus;
  amount: number;
  notes?: string;
  address: string;
}

export interface Review {
  id: string;
  customerId: string;
  customerName: string;
  vendorName: string;
  categoryName: string;
  bookingId: string;
  rating: number;
  comment: string;
  postedOn: string;
  status: ReviewStatus;
}

export interface SupportTicket {
  id: string;
  customerId: string;
  customerName: string;
  subject: string;
  message: string;
  category: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdOn: string;
  lastUpdate: string;
}

// ----- Customers -----
export const customers: Customer[] = [
  { id: "C-1001", name: "Priya Sharma", phone: "+91 98765 43210", email: "priya.sharma@example.com", city: "Bengaluru", language: "English", joinedOn: "2026-02-12", totalBookings: 12, status: "active" },
  { id: "C-1002", name: "Anjali Verma", phone: "+91 98765 11220", email: "anjali.v@example.com", city: "Mumbai", language: "Hindi", joinedOn: "2026-02-18", totalBookings: 7, status: "active" },
  { id: "C-1003", name: "Sneha Reddy", phone: "+91 97411 22330", email: "sneha.r@example.com", city: "Hyderabad", language: "Telugu", joinedOn: "2026-03-01", totalBookings: 4, status: "active" },
  { id: "C-1004", name: "Kavya Iyer", phone: "+91 90080 99887", email: "kavya.i@example.com", city: "Chennai", language: "Tamil", joinedOn: "2026-03-04", totalBookings: 15, status: "active" },
  { id: "C-1005", name: "Meera Nair", phone: "+91 87654 33210", email: "meera.n@example.com", city: "Kochi", language: "Malayalam", joinedOn: "2026-03-09", totalBookings: 2, status: "active" },
  { id: "C-1006", name: "Riya Patel", phone: "+91 99887 66554", email: "riya.p@example.com", city: "Ahmedabad", language: "Gujarati", joinedOn: "2026-03-15", totalBookings: 9, status: "active" },
  { id: "C-1007", name: "Neha Gupta", phone: "+91 90909 80808", email: "neha.g@example.com", city: "Delhi", language: "Hindi", joinedOn: "2026-03-22", totalBookings: 0, status: "blacklisted" },
  { id: "C-1008", name: "Pooja Singh", phone: "+91 98201 22110", email: "pooja.s@example.com", city: "Pune", language: "Marathi", joinedOn: "2026-04-01", totalBookings: 6, status: "active" },
  { id: "C-1009", name: "Divya Bhat", phone: "+91 95910 70809", email: "divya.b@example.com", city: "Mysuru", language: "Kannada", joinedOn: "2026-04-08", totalBookings: 3, status: "active" },
  { id: "C-1010", name: "Aisha Khan", phone: "+91 90000 11122", email: "aisha.k@example.com", city: "Bengaluru", language: "English", joinedOn: "2026-04-14", totalBookings: 11, status: "active" },
  { id: "C-1011", name: "Lakshmi Rao", phone: "+91 97777 88899", email: "lakshmi.r@example.com", city: "Bengaluru", language: "Kannada", joinedOn: "2026-04-20", totalBookings: 5, status: "active" },
  { id: "C-1012", name: "Shruti Mehta", phone: "+91 90011 22334", email: "shruti.m@example.com", city: "Mumbai", language: "Hindi", joinedOn: "2026-05-02", totalBookings: 8, status: "active" },
];

// ----- Service Categories -----
export const categories: ServiceCategory[] = [
  { id: "SC-1", name: "Plumber", icon: "🔧", description: "Pipe leaks, taps, drainage fixes", minPrice: 300, maxPrice: 1500, active: true, vendorCount: 42, bookingCount: 184 },
  { id: "SC-2", name: "Electrician", icon: "⚡", description: "Wiring, switches, fan installation", minPrice: 250, maxPrice: 1200, active: true, vendorCount: 38, bookingCount: 156 },
  { id: "SC-3", name: "AC Repair", icon: "❄️", description: "AC servicing, gas refill, installation", minPrice: 500, maxPrice: 3500, active: true, vendorCount: 27, bookingCount: 98 },
  { id: "SC-4", name: "Fan Repair", icon: "🌀", description: "Ceiling, table and exhaust fan repair", minPrice: 200, maxPrice: 800, active: true, vendorCount: 19, bookingCount: 64 },
  { id: "SC-5", name: "Water Purifier Service", icon: "💧", description: "Filter change, servicing, installation", minPrice: 400, maxPrice: 2000, active: true, vendorCount: 22, bookingCount: 71 },
  { id: "SC-6", name: "Geyser Repair", icon: "🚿", description: "Geyser servicing and installation", minPrice: 350, maxPrice: 1800, active: true, vendorCount: 16, bookingCount: 42 },
  { id: "SC-7", name: "Carpenter", icon: "🪚", description: "Furniture repair, fittings, polishing", minPrice: 400, maxPrice: 2500, active: true, vendorCount: 24, bookingCount: 82 },
  { id: "SC-8", name: "Painter", icon: "🎨", description: "Interior, exterior, touch-ups", minPrice: 1000, maxPrice: 15000, active: true, vendorCount: 18, bookingCount: 36 },
  { id: "SC-9", name: "Pest Control", icon: "🐜", description: "Cockroach, termite, rodent control", minPrice: 800, maxPrice: 4500, active: true, vendorCount: 12, bookingCount: 51 },
  { id: "SC-10", name: "House Cleaning", icon: "🧹", description: "Full home deep cleaning", minPrice: 1500, maxPrice: 6000, active: true, vendorCount: 31, bookingCount: 124 },
  { id: "SC-11", name: "Bathroom Cleaning", icon: "🧼", description: "Deep cleaning, descaling", minPrice: 400, maxPrice: 1500, active: true, vendorCount: 28, bookingCount: 97 },
  { id: "SC-12", name: "Sofa & Carpet Cleaning", icon: "🛋️", description: "Steam, shampoo, dry cleaning", minPrice: 600, maxPrice: 3500, active: true, vendorCount: 14, bookingCount: 46 },
  { id: "SC-13", name: "Salon at Home", icon: "💇‍♀️", description: "Hair, facial, mani-pedi at home", minPrice: 500, maxPrice: 4000, active: true, vendorCount: 35, bookingCount: 142 },
  { id: "SC-14", name: "Beautician at Home", icon: "💄", description: "Bridal, party makeup, threading", minPrice: 800, maxPrice: 8000, active: true, vendorCount: 26, bookingCount: 89 },
  { id: "SC-15", name: "Massage Therapist", icon: "💆‍♀️", description: "Relaxation, ayurveda, deep tissue", minPrice: 1000, maxPrice: 3500, active: true, vendorCount: 11, bookingCount: 38 },
  { id: "SC-16", name: "Tailor / Alterations", icon: "🧵", description: "Stitching, alterations, mending", minPrice: 200, maxPrice: 1500, active: true, vendorCount: 9, bookingCount: 27 },
  { id: "SC-17", name: "Driver / Chauffeur", icon: "🚗", description: "Hourly or daily driver service", minPrice: 600, maxPrice: 2500, active: true, vendorCount: 15, bookingCount: 53 },
  { id: "SC-18", name: "Cook at Home", icon: "👩‍🍳", description: "Meal prep, parties, regular cook", minPrice: 800, maxPrice: 4000, active: true, vendorCount: 13, bookingCount: 41 },
  { id: "SC-19", name: "Maid Service", icon: "🧺", description: "Daily cleaning, utensil washing", minPrice: 1500, maxPrice: 6000, active: true, vendorCount: 29, bookingCount: 118 },
  { id: "SC-20", name: "Car Wash / Detailing", icon: "🚙", description: "At-home car wash and detailing", minPrice: 350, maxPrice: 2500, active: true, vendorCount: 17, bookingCount: 62 },
  { id: "SC-21", name: "Appliance Repair", icon: "🔌", description: "Microwave, mixer, washing machine", minPrice: 300, maxPrice: 1800, active: true, vendorCount: 21, bookingCount: 75 },
  { id: "SC-22", name: "Tutor / Home Tuition", icon: "📚", description: "School subjects, music, coding", minPrice: 500, maxPrice: 3000, active: false, vendorCount: 8, bookingCount: 19 },
];

// ----- Bookings -----
export const bookings: Booking[] = [
  { id: "BK-5001", customerId: "C-1001", customerName: "Priya Sharma", categoryId: "SC-10", categoryName: "House Cleaning", vendorName: "Sparkle Pros", bookingDate: "2026-06-14", scheduledFor: "2026-06-18 10:00", status: "confirmed", amount: 2400, address: "Indiranagar, Bengaluru" },
  { id: "BK-5002", customerId: "C-1004", customerName: "Kavya Iyer", categoryId: "SC-13", categoryName: "Salon at Home", vendorName: "Glow Bar", bookingDate: "2026-06-15", scheduledFor: "2026-06-17 16:00", status: "completed", amount: 1800, address: "Anna Nagar, Chennai" },
  { id: "BK-5003", customerId: "C-1002", customerName: "Anjali Verma", categoryId: "SC-3", categoryName: "AC Repair", vendorName: "CoolFix", bookingDate: "2026-06-15", scheduledFor: "2026-06-16 11:00", status: "in_progress", amount: 1200, address: "Andheri W, Mumbai" },
  { id: "BK-5004", customerId: "C-1010", customerName: "Aisha Khan", categoryId: "SC-19", categoryName: "Maid Service", vendorName: "HomeHelp", bookingDate: "2026-06-15", scheduledFor: "2026-06-19 08:00", status: "pending", amount: 3000, address: "Koramangala, Bengaluru" },
  { id: "BK-5005", customerId: "C-1006", customerName: "Riya Patel", categoryId: "SC-1", categoryName: "Plumber", vendorName: "PipeMasters", bookingDate: "2026-06-14", scheduledFor: "2026-06-15 09:00", status: "completed", amount: 650, address: "Satellite, Ahmedabad" },
  { id: "BK-5006", customerId: "C-1003", customerName: "Sneha Reddy", categoryId: "SC-2", categoryName: "Electrician", vendorName: "Voltify", bookingDate: "2026-06-13", scheduledFor: "2026-06-14 14:00", status: "completed", amount: 800, address: "Jubilee Hills, Hyderabad" },
  { id: "BK-5007", customerId: "C-1008", customerName: "Pooja Singh", categoryId: "SC-14", categoryName: "Beautician at Home", vendorName: "Glam Up", bookingDate: "2026-06-15", scheduledFor: "2026-06-20 17:00", status: "confirmed", amount: 4500, address: "Baner, Pune" },
  { id: "BK-5008", customerId: "C-1012", customerName: "Shruti Mehta", categoryId: "SC-11", categoryName: "Bathroom Cleaning", vendorName: "Sparkle Pros", bookingDate: "2026-06-15", scheduledFor: "2026-06-16 10:30", status: "pending", amount: 900, address: "Bandra, Mumbai" },
  { id: "BK-5009", customerId: "C-1005", customerName: "Meera Nair", categoryId: "SC-7", categoryName: "Carpenter", vendorName: "Woodly", bookingDate: "2026-06-12", scheduledFor: "2026-06-13 15:00", status: "cancelled", amount: 1200, address: "Edappally, Kochi", notes: "Customer rescheduled to next month" },
  { id: "BK-5010", customerId: "C-1009", customerName: "Divya Bhat", categoryId: "SC-5", categoryName: "Water Purifier Service", vendorName: "AquaPure", bookingDate: "2026-06-14", scheduledFor: "2026-06-16 12:00", status: "confirmed", amount: 750, address: "Vijayanagar, Mysuru" },
  { id: "BK-5011", customerId: "C-1011", customerName: "Lakshmi Rao", categoryId: "SC-20", categoryName: "Car Wash / Detailing", vendorName: "ShineRide", bookingDate: "2026-06-15", scheduledFor: "2026-06-18 09:30", status: "pending", amount: 1100, address: "HSR Layout, Bengaluru" },
  { id: "BK-5012", customerId: "C-1001", customerName: "Priya Sharma", categoryId: "SC-15", categoryName: "Massage Therapist", vendorName: "Calm Hands", bookingDate: "2026-06-10", scheduledFor: "2026-06-11 19:00", status: "completed", amount: 1500, address: "Indiranagar, Bengaluru" },
  { id: "BK-5013", customerId: "C-1004", customerName: "Kavya Iyer", categoryId: "SC-18", categoryName: "Cook at Home", vendorName: "TasteAt Home", bookingDate: "2026-06-13", scheduledFor: "2026-06-14 18:00", status: "completed", amount: 2200, address: "Anna Nagar, Chennai" },
  { id: "BK-5014", customerId: "C-1002", customerName: "Anjali Verma", categoryId: "SC-9", categoryName: "Pest Control", vendorName: "BugStop", bookingDate: "2026-06-11", scheduledFor: "2026-06-12 10:00", status: "completed", amount: 1800, address: "Andheri W, Mumbai" },
  { id: "BK-5015", customerId: "C-1006", customerName: "Riya Patel", categoryId: "SC-21", categoryName: "Appliance Repair", vendorName: "FixIt", bookingDate: "2026-06-15", scheduledFor: "2026-06-17 13:00", status: "confirmed", amount: 950, address: "Satellite, Ahmedabad" },
];

// ----- Reviews -----
export const reviews: Review[] = [
  { id: "RV-3001", customerId: "C-1001", customerName: "Priya Sharma", vendorName: "Sparkle Pros", categoryName: "House Cleaning", bookingId: "BK-5001", rating: 5, comment: "Absolutely amazing service. Team was punctual and very thorough.", postedOn: "2026-06-15", status: "visible" },
  { id: "RV-3002", customerId: "C-1004", customerName: "Kavya Iyer", vendorName: "Glow Bar", categoryName: "Salon at Home", bookingId: "BK-5002", rating: 4, comment: "Great experience, would book again. Tiny delay in arrival.", postedOn: "2026-06-17", status: "visible" },
  { id: "RV-3003", customerId: "C-1006", customerName: "Riya Patel", vendorName: "PipeMasters", categoryName: "Plumber", bookingId: "BK-5005", rating: 5, comment: "Fixed the leak in 15 mins. Very professional.", postedOn: "2026-06-15", status: "visible" },
  { id: "RV-3004", customerId: "C-1003", customerName: "Sneha Reddy", vendorName: "Voltify", categoryName: "Electrician", bookingId: "BK-5006", rating: 3, comment: "Job done but overcharged me. Will think twice next time.", postedOn: "2026-06-14", status: "flagged" },
  { id: "RV-3005", customerId: "C-1001", customerName: "Priya Sharma", vendorName: "Calm Hands", categoryName: "Massage Therapist", bookingId: "BK-5012", rating: 5, comment: "Therapist was excellent, very relaxing.", postedOn: "2026-06-11", status: "visible" },
  { id: "RV-3006", customerId: "C-1004", customerName: "Kavya Iyer", vendorName: "TasteAt Home", categoryName: "Cook at Home", bookingId: "BK-5013", rating: 4, comment: "Good food, slightly oily but tasty.", postedOn: "2026-06-15", status: "visible" },
  { id: "RV-3007", customerId: "C-1002", customerName: "Anjali Verma", vendorName: "BugStop", categoryName: "Pest Control", bookingId: "BK-5014", rating: 2, comment: "Roaches came back within 3 days. Disappointed. Vendor is a SCAMMER.", postedOn: "2026-06-15", status: "flagged" },
  { id: "RV-3008", customerId: "C-1005", customerName: "Meera Nair", vendorName: "Woodly", categoryName: "Carpenter", bookingId: "BK-5009", rating: 1, comment: "Did not show up at all. Worst experience.", postedOn: "2026-06-13", status: "hidden" },
];

// ----- Support Tickets -----
export const tickets: SupportTicket[] = [
  { id: "TKT-7001", customerId: "C-1003", customerName: "Sneha Reddy", subject: "Refund for cancelled booking", message: "I cancelled BK-5006 but no refund yet. Please process.", category: "Refunds", status: "open", priority: "high", createdOn: "2026-06-15", lastUpdate: "2026-06-15" },
  { id: "TKT-7002", customerId: "C-1010", customerName: "Aisha Khan", subject: "Unable to add address", message: "App crashes when I try to save a new address.", category: "App Issue", status: "in_progress", priority: "medium", createdOn: "2026-06-14", lastUpdate: "2026-06-15" },
  { id: "TKT-7003", customerId: "C-1001", customerName: "Priya Sharma", subject: "Vendor was rude", message: "The cleaner who came was very rude. Please investigate.", category: "Complaint", status: "in_progress", priority: "high", createdOn: "2026-06-13", lastUpdate: "2026-06-14" },
  { id: "TKT-7004", customerId: "C-1006", customerName: "Riya Patel", subject: "OTP not received", message: "Did not receive OTP for last 30 mins. Tried 3 times.", category: "Login", status: "resolved", priority: "low", createdOn: "2026-06-12", lastUpdate: "2026-06-12" },
  { id: "TKT-7005", customerId: "C-1008", customerName: "Pooja Singh", subject: "Wrong charge for service", message: "Was charged 1500 instead of 1200 as quoted in app.", category: "Billing", status: "open", priority: "medium", createdOn: "2026-06-15", lastUpdate: "2026-06-15" },
  { id: "TKT-7006", customerId: "C-1004", customerName: "Kavya Iyer", subject: "Can I gift a booking?", message: "Is it possible to gift a service to a friend?", category: "Feature Request", status: "closed", priority: "low", createdOn: "2026-06-10", lastUpdate: "2026-06-11" },
];

// ----- Dashboard metrics -----
export const dashboardMetrics = {
  totalCustomers: customers.length,
  newCustomersThisWeek: 4,
  activeBookings: bookings.filter((b) => ["pending", "confirmed", "in_progress"].includes(b.status)).length,
  completedBookingsThisMonth: bookings.filter((b) => b.status === "completed").length,
  totalRevenueThisMonth: bookings.filter((b) => b.status === "completed").reduce((s, b) => s + b.amount, 0),
  openTickets: tickets.filter((t) => ["open", "in_progress"].includes(t.status)).length,
  flaggedReviews: reviews.filter((r) => r.status === "flagged").length,
  bookingTrend: [
    { day: "Mon", count: 12 },
    { day: "Tue", count: 18 },
    { day: "Wed", count: 14 },
    { day: "Thu", count: 22 },
    { day: "Fri", count: 28 },
    { day: "Sat", count: 35 },
    { day: "Sun", count: 24 },
  ],
  topCategories: [
    { name: "House Cleaning", bookings: 124 },
    { name: "Salon at Home", bookings: 142 },
    { name: "Plumber", bookings: 184 },
    { name: "Electrician", bookings: 156 },
    { name: "Maid Service", bookings: 118 },
  ],
};
