import type { ProjectData } from "@/types";

export const projectData: ProjectData = {
  "projectId": "02",
  "folder": "02-revlux-invoice",
  "appName": "Revlux Invoice",
  "domain": "Invoice Management",
  "heroHeadline": "Send invoices and get paid faster",
  "heroSubtitle": "Manage your clients, track payments, and follow up on overdue bills from one elegant dashboard.",
  "features": [
    {
      "icon": "FileText",
      "title": "Professional Invoicing",
      "description": "Create and send beautiful invoices in seconds."
    },
    {
      "icon": "Users",
      "title": "Client Management",
      "description": "Keep all your client details and billing history in one place."
    },
    {
      "icon": "Clock",
      "title": "Overdue Tracking",
      "description": "Instantly see who hasn't paid and send friendly reminders."
    },
    {
      "icon": "CreditCard",
      "title": "Payment Status",
      "description": "Monitor your total revenue and pending payments at a glance."
    }
  ],
  "stats": [
    {
      "label": "Total Invoices",
      "value": "128",
      "trend": "+4%"
    },
    {
      "label": "Paid Amount",
      "value": "Rp 145.000.000",
      "trend": "+15%"
    },
    {
      "label": "Unpaid Amount",
      "value": "Rp 32.500.000",
      "trend": "-8%"
    },
    {
      "label": "Overdue Count",
      "value": "3",
      "trend": "-1"
    }
  ],
  "tableColumns": [
    {
      "key": "client",
      "label": "Invoice#"
    },
    {
      "key": "amount",
      "label": "Client"
    },
    {
      "key": "due_date",
      "label": "Amount"
    },
    {
      "key": "status",
      "label": "Due Date"
    },
    {
      "key": "created",
      "label": "Status"
    }
  ],
  "tableRows": [
    {
      "id": "INV-2026-001",
      "client": "PT. Nusantara Jaya",
      "amount": "Rp 15.000.000",
      "due_date": "2026-04-10",
      "status": "Paid",
      "created": "2026-03-25"
    },
    {
      "id": "INV-2026-002",
      "client": "CV. Mega Karya",
      "amount": "Rp 8.500.000",
      "due_date": "2026-04-15",
      "status": "Paid",
      "created": "2026-04-01"
    },
    {
      "id": "INV-2026-003",
      "client": "Alex Wijaya",
      "amount": "Rp 4.200.000",
      "due_date": "2026-04-20",
      "status": "Overdue",
      "created": "2026-04-05"
    },
    {
      "id": "INV-2026-004",
      "client": "PT. Sentosa Abadi",
      "amount": "Rp 21.000.000",
      "due_date": "2026-04-28",
      "status": "Unpaid",
      "created": "2026-04-14"
    },
    {
      "id": "INV-2026-005",
      "client": "Bina Mandiri Group",
      "amount": "Rp 12.000.000",
      "due_date": "2026-04-30",
      "status": "Unpaid",
      "created": "2026-04-15"
    },
    {
      "id": "INV-2026-006",
      "client": "Sarah Johnson",
      "amount": "Rp 3.500.000",
      "due_date": "2026-05-05",
      "status": "Draft",
      "created": "2026-04-20"
    },
    {
      "id": "INV-2026-007",
      "client": "PT. Kencana Emas",
      "amount": "Rp 45.000.000",
      "due_date": "2026-04-18",
      "status": "Overdue",
      "created": "2026-04-04"
    },
    {
      "id": "INV-2026-008",
      "client": "Creative Studio",
      "amount": "Rp 9.800.000",
      "due_date": "2026-05-10",
      "status": "Draft",
      "created": "2026-04-25"
    }
  ],
  "statuses": [
    "Paid",
    "Unpaid",
    "Overdue",
    "Draft"
  ],
  "ctaHeadline": "Stop chasing payments manually",
  "ctaSubtitle": "Let Revlux handle your billing so you can focus on your work.",
  "ctaButtonText": "Create New Invoice",
  "readmeDescription": "An elegant invoice management tool to keep track of billing and client payments.",
  "readmeFeaturesList": [
    "Invoice creation and tracking",
    "Client management",
    "Payment status monitoring",
    "Overdue alerts"
  ],
  "theme": {
    "heroLayout": "left",
    "navStyle": "solid",
    "cardStyle": "bordered",
    "primary": "#000000",
    "secondary": "#d4af37",
    "accent": "#fffff0",
    "background": "#fafafa",
    "text": "#111827",
    "heroGradient": "linear-gradient(135deg, rgba(0, 0, 0, 0.98) 0%, rgba(212, 175, 55, 0.88) 100%)",
    "heroGlow": "radial-gradient(circle at 15% 15%, rgba(212, 175, 55, 0.36) 0%, transparent 42%)",
    "heroEdge": "radial-gradient(circle at 90% 10%, rgba(255, 255, 240, 0.14) 0%, transparent 28%)",
    "surface": "rgba(0, 0, 0, 0.05)",
    "surfaceStrong": "rgba(0, 0, 0, 0.08)",
    "border": "rgba(0, 0, 0, 0.12)",
    "borderStrong": "rgba(0, 0, 0, 0.22)",
    "softText": "rgba(17, 24, 39, 0.72)",
    "primarySoft": "rgba(0, 0, 0, 0.12)",
    "secondarySoft": "rgba(212, 175, 55, 0.12)",
    "secondaryStrong": "rgba(212, 175, 55, 0.18)",
    "accentSoft": "rgba(255, 255, 240, 0.8)"
  }
};
