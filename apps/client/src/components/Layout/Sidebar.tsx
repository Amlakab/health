import {
  Activity, Home, Users, User, UserPlus, Calendar, CalendarDays, ListOrdered,
  Building2, Settings, CalendarOff, Bell, Heart, Receipt, Wallet, ScanLine,
  MessageSquare, ArrowRightLeft, FileText, Pill, BookOpen, LogOut, ChevronDown,
  ChevronRight, ClipboardList, Stethoscope, CheckSquare, FlaskConical, Eye,
  Check, MoreHorizontal, Shield, BedDouble, Cpu, Utensils, TestTube, Phone,
  AlertTriangle, Ruler, CreditCard, ShoppingCart, Syringe, Tags, List,
  Briefcase, Languages, Building, MapPin, CalendarCheck, FileBarChart, Truck,
  CircleDollarSign, Users2, Package, ShieldCheck, ClipboardCheck, HeartPulse,
  Microscope, Brain, Scissors, UserCheck, HelpCircle, Coins, Boxes, Landmark,
  FileSpreadsheet, type LucideIcon,
} from "lucide-react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import { useAuthStore } from "../../store/authStore";
import { authApi } from "../../api/auth";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from "../ui/dialog";
import { Button } from "../ui/button";

interface NavItem {
  to: string;
  key: string;
  icon: LucideIcon;
  subItems?: { to: string; key: string }[]; 
}

const roleNav: Record<string, NavItem[]> = {
  ADMIN: [
    { to: "/admin", key: "nav:dashboard", icon: Home },
    
    // 1. Patients
    { 
      to: "/patients", 
      key: "nav:patients", 
      icon: User,
      subItems: [
        { to: "/patients", key: "Patients" },
        { to: "/assignments", key: "Assignments" },
        { to: "/triage", key: "Triage" },
        { to: "/cancelled-appointments", key: "Cancelled Appointment" },
      ]
    },

    // 2. Visits
    {
      to: "/visits",
      key: "nav:visits",
      icon: ClipboardList,
      subItems: [
        { to: "/visits", key: "Visits" },
        { to: "/visits/consultation", key: "Consultation" },
        { to: "/visits/discharge-education", key: "Discharge Education" },
        { to: "/visits/queues", key: "Queues" },
        { to: "/visits/result-progress", key: "Result Progress" },
        { to: "/visits/opd-observation", key: "OPD Observation" },
        { to: "/visits/emergency-observation", key: "Emergency Observation" },
        { to: "/visits/nurse-record", key: "Nurse Record" },
      ]
    },

    // 3. Bed Management
    {
      to: "/bed-management",
      key: "nav:bedManagement",
      icon: BedDouble,
      subItems: [
        { to: "/bed-management/assignment", key: "Bed Assignment" },
        { to: "/bed-management/discharge", key: "Discharge" },
        { to: "/bed-management/admission", key: "Admission form" },
      ]
    },

    // 4. Diagnostic
    {
      to: "/diagnostic",
      key: "nav:diagnostic",
      icon: FlaskConical,
      subItems: [
        { to: "/diagnostic/lab-order", key: "Lab Order" },
        { to: "/diagnostic/lab-result-approval", key: "Lab Result Approval" },
        { to: "/diagnostic/pathology", key: "Pathology" },
        { to: "/diagnostic/pathology-results", key: "Pathology Results Approvals" },
        { to: "/diagnostic/rad-order", key: "Rad Order" },
        { to: "/diagnostic/rad-result-approval", key: "Rad Result Approval" },
        { to: "/diagnostic/gi-order", key: "GI Order" },
        { to: "/diagnostic/neurology-order", key: "Neurology Order" },
        { to: "/diagnostic/pulmonology-order", key: "Pulmonology Order" },
        { to: "/diagnostic/cardiology-order", key: "Cardiology Order" },
        { to: "/diagnostic/machine-user", key: "Machine User" },
      ]
    },

    // 5. Vaccination
    { to: "/vaccination", key: "nav:vaccination", icon: Syringe },

    // 6. Dialysis
    { to: "/dialysis", key: "nav:dialysis", icon: HeartPulse },

    // 7. Physiotherapy
    { to: "/physiotherapy", key: "nav:physiotherapy", icon: Activity },

    // 8. Procedure
    { to: "/procedure", key: "nav:procedure", icon: Scissors },

    // 9. Visitors
    { to: "/visitors", key: "nav:visitors", icon: UserCheck },

    // 10. Request Management
    {
      to: "/request-mgt",
      key: "nav:requestMgt",
      icon: HelpCircle,
      subItems: [
        { to: "/request-mgt/surgery-appointment", key: "Surgery appointment" },
        { to: "/request-mgt/outside-order", key: "Outside Order" },
        { to: "/request-mgt/meal-service", key: "Meal Service" },
        { to: "/request-mgt/ambulance-service", key: "Ambulance Service" },
      ]
    },

    // 11. Financial
    {
      to: "/financial",
      key: "nav:financial",
      icon: CircleDollarSign,
      subItems: [
        { to: "/financial/payment", key: "Payment" },
        { to: "/financial/fees", key: "Fees" },
        { to: "/financial/pos-users", key: "POS Users" },
        { to: "/financial/correlated-fee", key: "Correlated Fee" },
        { to: "/financial/time-based-pricing", key: "Time Based Pricing" },
        { to: "/financial/deposit", key: "Deposit" },
        { to: "/financial/deposit-setting", key: "Deposit Setting" },
        { to: "/financial/medical-checkup-package", key: "Medical Checkup Package" },
        { to: "/financial/credit-package", key: "Credit Package" },
        { to: "/financial/discount-request", key: "Discount Request" },
        { to: "/financial/item-return-approval", key: "Item Return Approval" },
        { to: "/financial/dialysis-service", key: "Dialysis Service" },
        { to: "/financial/cost-of-items", key: "Cost of Items" },
        { to: "/financial/consumables-usage-report", key: "Consumables Usage Report" },
      ]
    },

    // 12. Human Resource
    {
      to: "/human-resource",
      key: "nav:humanResource",
      icon: Users2,
      subItems: [
        { to: "/human-resource/medical-practitioners", key: "Medical practitioners" },
        { to: "/human-resource/store-employee", key: "Store Employee" },
        { to: "/human-resource/receptionist", key: "Receptionist" },
        { to: "/human-resource/available-time", key: "Available time" },
        { to: "/human-resource/messages", key: "Messages" },
        { to: "/human-resource/care-plan", key: "Care Plan" },
      ]
    },

    // 13. Inventory
    {
      to: "/inventory",
      key: "nav:inventory",
      icon: Package,
      subItems: [
        { to: "/inventory/stores", key: "Stores" },
        { to: "/inventory/pharmacy-unit", key: "Pharmacy Unit" },
        { to: "/inventory/items", key: "Items" },
        { to: "/inventory/items-in-store", key: "Items in store" },
        { to: "/inventory/inventory", key: "Inventory" },
        { to: "/inventory/outside-request-form", key: "Outside Request Form" },
        { to: "/inventory/physical-count", key: "Physical Count" },
        { to: "/inventory/lost-and-adjustment", key: "Lost and Adjustment" },
        { to: "/inventory/request", key: "Request" },
        { to: "/inventory/transfer", key: "Transfer" },
        { to: "/inventory/request-sent", key: "Request Sent" },
        { to: "/inventory/request-received", key: "Request Received" },
        { to: "/inventory/store-received", key: "Store Received" },
        { to: "/inventory/outside-prescription", key: "Outside Prescription" },
        { to: "/inventory/prescription-request", key: "Prescription Request" },
        { to: "/inventory/employee-item-request", key: "Employee Item Request" },
        { to: "/inventory/item-request", key: "Item Request" },
        { to: "/inventory/grouped-item-request", key: "Grouped Item Request" },
        { to: "/inventory/ledger-entry", key: "Ledger Entry" },
        { to: "/inventory/purchases", key: "Purchases" },
        { to: "/inventory/received", key: "Received" },
        { to: "/inventory/external-transfer", key: "External Transfer" },
        { to: "/inventory/request-purchase", key: "Request Purchase" },
        { to: "/inventory/item-receive", key: "Item Receive" },
        { to: "/inventory/item-dispatched", key: "Item dispatched" },
        { to: "/inventory/item-returned", key: "Item returned" },
      ]
    },

    // 14. Insurance
    {
      to: "/insurance",
      key: "nav:insurance",
      icon: ShieldCheck,
      subItems: [
        { to: "/insurance/insurance-company", key: "Insurance company" },
        { to: "/insurance/company", key: "Company" },
      ]
    },

    // 15. Reports
    {
      to: "/reports",
      key: "nav:reports",
      icon: FileSpreadsheet,
      subItems: [
        { to: "/reports/performance-report", key: "performance report" },
        { to: "/reports/deposit-report", key: "deposit report" },
        { to: "/reports/admission-report", key: "Admission report" },
        { to: "/reports/consultation-report", key: "consultation report" },
        { to: "/reports/radiology-order-report", key: "Rdiology Order Report" },
        { to: "/reports/radiology-performance-report", key: "Radiology Performance Report" },
        { to: "/reports/laboratory-performance-report", key: "Laboratory Performance Report" },
        { to: "/reports/pathology-performance-report", key: "Pathology Performance Report" },
        { to: "/reports/cardiology-performance-report", key: "Cardiology Performance Report" },
        { to: "/reports/tat-report", key: "TAT Report" },
        { to: "/reports/laboratory", key: "Laboratory" },
        { to: "/reports/radiology", key: "Radiology" },
        { to: "/reports/pathology", key: "Pathology" },
        { to: "/reports/item-sales-report", key: "Item Sales Report" },
        { to: "/reports/stock-out-report", key: "Stock Out report" },
        { to: "/reports/disease-report", key: "Disease Report" },
        { to: "/reports/opd", key: "OPD" },
        { to: "/reports/anc-report", key: "ANC Report" },
        { to: "/reports/discharge-report", key: "Discharge Report" },
        { to: "/reports/prescription", key: "Prescription" },
        { to: "/reports/vaccination", key: "Vaccination" },
        { to: "/reports/ipd", key: "IPD" },
        { to: "/reports/ipd-utilization-rate", key: "IPD Utilization Rate" },
        { to: "/reports/ed", key: "ED" },
        { to: "/reports/patient-visit-report", key: "Patient Visit Report" },
        { to: "/reports/procedure", key: "Procedure" },
        { to: "/reports/visits-report", key: "Visits Report" },
        { to: "/reports/patient", key: "Patient" },
        { to: "/reports/hiv-risk-assessment", key: "HIV Risk Assessment" },
        { to: "/reports/referral", key: "Referral" },
        { to: "/reports/item-expire", key: "Item Expire" },
        { to: "/reports/incident-report", key: "Incident Report" },
      ]
    },

    // 16. Settings
    {
      to: "/settings",
      key: "nav:settings",
      icon: Settings,
      subItems: [
        { to: "/settings/service-charge", key: "Service Charge List" },
        { to: "/settings/lab-tests", key: "Lab Tests" },
        { to: "/settings/lab-result-template", key: "Lab Result Template" },
        { to: "/settings/mapping-table", key: "Mapping Table" },
        { to: "/settings/board-members", key: "Board members" },
        { to: "/settings/rooms", key: "Rooms" },
        { to: "/settings/machines", key: "Machines" },
        { to: "/settings/meal", key: "Meal" },
        { to: "/settings/available-tests", key: "Available Tests" },
        { to: "/settings/dialysis-machine", key: "Dialysis Machine" },
        { to: "/settings/other-services", key: "Other Services" },
        { to: "/settings/consent-template", key: "Consent Template" },
        { to: "/settings/allergy", key: "Allergy" },
        { to: "/settings/measuring-units", key: "Measuring Units" },
        { to: "/settings/banks", key: "Banks" },
        { to: "/settings/pos-machine", key: "Pos Machine" },
        { to: "/settings/vaccinations", key: "Vaccinations" },
        { to: "/settings/physical-exam", key: "Physical Examination Options" },
        { to: "/settings/procedure-types", key: "procedure types" },
        { to: "/settings/procedures", key: "Procedures" },
        { to: "/settings/supplier", key: "Supplier" },
        { to: "/settings/item-category", key: "Item Category" },
        { to: "/settings/language-pref", key: "Language Preference" },
        { to: "/settings/physiotherapy-type", key: "Physiotherapy type" },
        { to: "/settings/department-specialty", key: "Department specialty" },
        { to: "/settings/bedroom-level", key: "Bedroom level" },
        { to: "/settings/surgery-room", key: "Surgery Room" },
        { to: "/settings/ward", key: "Ward" },
        { to: "/settings/markup-price", key: "Markup Price" },
        { to: "/settings/price-management", key: "Price Management" },
        { to: "/settings/deposit-options", key: "Deposit options" },
        { to: "/settings/events", key: "Events" },
        { to: "/settings/chief-complaint", key: "Chief Compliant options" },
        { to: "/settings/risk-factor", key: "Risk Factor Options" },
        { to: "/settings/outsourcing-company", key: "Outsourcing Company" },
        { to: "/settings/plane-of-care", key: "Plane of Care" },
        { to: "/settings/holiday", key: "Holiday" },
        { to: "/settings/service-template", key: "Service Template Manager" },
        { to: "/settings/telegram", key: "Telegram" },
        { to: "/settings/notification", key: "Notification" },
      ]
    },

    // ORIGINAL ITEMS (Keep these!)
    { to: "/doctors", key: "nav:doctors", icon: User },
    { to: "/billing", key: "nav:billing", icon: Receipt },
    { to: "/billing/payments", key: "nav:payments", icon: Wallet },
    { to: "/admin/departments", key: "nav:departments", icon: Building2 },
    { to: "/admin/staff", key: "nav:staff", icon: Users },
    { to: "/admin/users", key: "nav:users", icon: UserPlus },
    { to: "/admin/holidays", key: "nav:holidays", icon: CalendarOff },
    { to: "/admin/settings", key: "nav:hospitalSettings", icon: Settings },
  ],
  
  DOCTOR: [
    { to: "/doctor", key: "nav:dashboard", icon: Home },
    { to: "/doctor/schedule", key: "nav:mySchedule", icon: CalendarDays },
    { to: "/doctor/queue", key: "nav:liveQueue", icon: ListOrdered },
    { to: "/referrals", key: "nav:referrals", icon: ArrowRightLeft },
    { to: "/patients", key: "nav:patients", icon: User },
  ],
  PATIENT: [
    { to: "/patient", key: "nav:dashboard", icon: Home },
    { to: "/patient/appointments", key: "nav:myAppointments", icon: Calendar },
    { to: "/doctors", key: "nav:findDoctor", icon: User },
    { to: "/patient/favourites", key: "nav:favourites", icon: Heart },
    { to: "/patient/referrals", key: "nav:referrals", icon: ArrowRightLeft },
    { to: "/patient/records", key: "nav:healthRecords", icon: FileText },
    { to: "/patient/prescriptions", key: "nav:myPrescriptions", icon: Pill },
    { to: "/patient/bills", key: "nav:myBills", icon: Receipt },
  ],
  RECEPTIONIST: [
    { to: "/reception", key: "nav:frontDesk", icon: ScanLine },
    { to: "/patients/register", key: "nav:registerPatient", icon: UserPlus },
    { to: "/patients", key: "nav:patients", icon: User },
    { to: "/doctors", key: "nav:doctors", icon: User },
    { to: "/billing", key: "nav:billing", icon: Receipt },
    { to: "/billing/payments", key: "nav:payments", icon: Wallet },
  ],
  PHARMACIST: [
    { to: "/pharmacy", key: "nav:pharmacy", icon: Pill },
    { to: "/patients", key: "nav:patients", icon: User },
  ],
  LAB_TECHNICIAN: [{ to: "/patients", key: "nav:patients", icon: User }],
  ACCOUNTANT: [
    { to: "/billing", key: "nav:billing", icon: Receipt },
    { to: "/billing/payments", key: "nav:payments", icon: Wallet },
    { to: "/patients", key: "nav:patients", icon: User },
  ],
};

const sharedNav: NavItem[] = [
  { to: "/notifications/preferences", key: "nav:notifications", icon: Bell },
  { to: "/chat", key: "nav:chat", icon: MessageSquare },
  { to: "/account", key: "nav:account", icon: User },
];

const staffNav: NavItem[] = [
  { to: "/kb", key: "nav:knowledgeBase", icon: BookOpen },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `group flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground ${
    isActive
      ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm hover:bg-sidebar-primary hover:text-sidebar-primary-foreground"
      : ""
  }`;

export default function Sidebar() {
  const role = useAuthStore((s) => s.user?.role);
  const logout = useAuthStore((s) => s.logout);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation(["auth", "common", "nav"]);
  const [confirmOpen, setConfirmOpen] = useState(false);
  
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const links = role ? (roleNav[role] ?? []) : [];

  useEffect(() => {
    const activeItem = links.find((item) => 
      item.subItems?.some((sub) => location.pathname.startsWith(sub.to)) || 
      (item.subItems && location.pathname === item.to)
    );

    if (activeItem) {
      setOpenDropdown(activeItem.key);
    }
  }, [location.pathname, links]);

  const handleLogout = async () => {
    await authApi.logout().catch(() => {});
    logout();
    queryClient.clear();
    navigate("/login");
  };

  const toggleDropdown = (key: string) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col border-e border-sidebar-border bg-sidebar/95 shadow-[12px_0_32px_rgba(15,23,42,0.04)] backdrop-blur lg:w-72">
      <div className="px-5 py-5">
        <div className="flex items-center gap-3 rounded-lg border border-sidebar-border bg-background/70 p-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Activity className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <div className="truncate text-lg font-semibold text-primary">{t("common:appName")}</div>
            {role && (
              <div className="mt-0.5 truncate text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {role.replace("_", " ")}
              </div>
            )}
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
        {links.map((item) => {
          if (item.subItems) {
            const isOpen = openDropdown === item.key;
            return (
              <div key={item.key} className="flex flex-col">
                <button
                  onClick={() => toggleDropdown(item.key)}
                  className="group flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium transition text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{t(item.key)}</span>
                  </div>
                  {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                </button>
                
                {isOpen && (
                  <div className="ml-4 mt-1 flex flex-col space-y-1 border-l border-sidebar-border pl-2">
                    {item.subItems.map((sub) => (
                      <NavLink
                        key={sub.to}
                        to={sub.to}
                        end
                        className={({ isActive }) =>
                          `block rounded-md px-3 py-2 text-sm transition ${
                            isActive
                              ? "bg-sidebar-primary/50 text-sidebar-primary-foreground font-medium"
                              : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                          }`
                        }
                      >
                        {sub.key}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <NavLink key={item.to} to={item.to} end={item.to.split("/").length === 2} className={linkClass}>
              <item.icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{t(item.key)}</span>
            </NavLink>
          );
        })}

        {role !== "PATIENT" &&
          staffNav.map(({ to, key, icon: Icon }) => (
            <NavLink key={to} to={to} end className={linkClass}>
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{t(key)}</span>
            </NavLink>
          ))}
      </nav>

      <div className="mx-3 space-y-1 border-t border-sidebar-border py-3">
        {sharedNav.map(({ to, key, icon: Icon }) => (
          <NavLink key={to} to={to} className={linkClass}>
            <Icon className="h-4 w-4 shrink-0" />
            <span className="truncate">{t(key)}</span>
          </NavLink>
        ))}
      </div>

      <button
        onClick={() => setConfirmOpen(true)}
        className="m-3 flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-destructive transition hover:bg-destructive/10"
      >
        <LogOut className="h-4 w-4" /> {t("auth:signOut")}
      </button>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>{t("auth:confirmSignOutTitle")}</DialogTitle>
            <DialogDescription>{t("auth:confirmSignOutBody")}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>
              {t("common:cancel")}
            </Button>
            <Button variant="destructive" onClick={() => void handleLogout()}>
              <LogOut className="h-4 w-4" /> {t("auth:signOut")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </aside>
  );
}