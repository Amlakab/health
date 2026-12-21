import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { queryClient } from "./lib/queryClient";
import { ProtectedRoute, RoleRoute } from "./components/ProtectedRoute";
import { SocketProvider } from "./components/SocketProvider";
import { AppShell } from "./components/AppShell";
import { ErrorBoundary } from "./components/ErrorBoundary";
import Landing from "./pages/misc/Landing";
import LoginPage from "./pages/auth/Login";
import ForgotPassword from "./pages/auth/ForgotPassword";
import VerifyEmail from "./pages/auth/VerifyEmail";
import ProcedureTypes from "./pages/clinical/ProcedureTypes";
import Procedures from "./pages/clinical/Procedures";
import ProcedureTemplates from "./pages/clinical/ProcedureTemplates";
import OAuthCallback from "./pages/auth/OAuthCallback";
import Assignments from "./pages/assignments/Assignments";
import CancelledAppointments from "./pages/appointments/CancelledAppointments";
import Triage from "./pages/patients/Triage";
import Visits from "./pages/patients/Visits";
import BoardMembers from "./pages/admin/BoardMembers";
import Rooms from "./pages/wards/Rooms";
import Machines from "./pages/wards/Machines";
import Meal from "./pages/wards/Meal";
import SurgeryAppointments from "./pages/appointments/SurgeryAppointments";
import OutsideOrders from "./pages/wards/OutsideOrders";
import MealService from "./pages/wards/MealService";
import AmbulanceService from "./pages/wards/AmbulanceService";
import Vaccines from "./pages/clinical/Vaccines";
import PhysicalExamOptions from "./pages/clinical/PhysicalExamOptions";
import Suppliers from "./pages/pharmacy/Suppliers";
import DialysisMachine from "./pages/wards/DialysisMachine";
import LabResultTemplate from "./pages/lab/LabResultTemplate";
import MappingTable from "./pages/lab/MappingTable";
import ServiceChargeList from "./pages/billing/ServiceChargeList";
import LabTests from "./pages/lab/LabTests";
import Consultation from "./pages/patients/Consultation";
import AvailableTests from "./pages/lab/AvailableTests";
import DischargeEducation from "./pages/patients/DischargeEducation";
import Queues from "./pages/queue/Queues";
import Users from "./pages/admin/Users";
import UserDetails from "./pages/admin/UserDetails";
import Groups from "./pages/admin/Groups";
import ResultProgress from "./pages/queue/ResultProgress";
import OtherServices from "./pages/clinical/OtherServices";
import AllergySettings from "./pages/clinical/AllergySettings";
import MeasuringUnits from "./pages/pharmacy/MeasuringUnits";
import Wards from "./pages/wards/Wards";

import MarkupPrices from "./pages/billing/MarkupPrices";
import DepositOptions from "./pages/billing/DepositOptions";
import Events from "./pages/appointments/Events";
import ChiefComplaints from "./pages/clinical/ChiefComplaints";
import RiskFactors from "./pages/clinical/RiskFactors";
import PlaneOfCare from "./pages/clinical/PlaneOfCare";
import Holidays from "./pages/appointments/Holidays";
import ServiceTemplates from "./pages/clinical/ServiceTemplates";
import WardDetails from "./pages/wards/WardDetails";
import Banks from "./pages/billing/Banks";
import PosMachines from "./pages/billing/PosMachines";
import Payment from "./pages/billing/Payment";
import PosUsers from "./pages/billing/PosUsers";
import CorrelatedFee from "./pages/billing/CorrelatedFee";
import TimeBasedPricing from "./pages/billing/TimeBasedPricing";
import Deposit from "./pages/billing/Deposit";
import DepositSetting from "./pages/billing/DepositSetting";
import MedicalCheckupPackage from "./pages/clinical/MedicalCheckupPackage";
import CreditPackage from "./pages/billing/CreditPackage";
import DiscountRequest from "./pages/billing/DiscountRequest";
import ItemReturnApproval from "./pages/pharmacy/ItemReturnApproval";
import DialysisService from "./pages/wards/DialysisService";
import CostOfItems from "./pages/pharmacy/CostOfItems";
import Fees from "./pages/billing/Fees";
import Discharge from "./pages/patients/Discharge";
import AdmissionForm from "./pages/patients/AdmissionForm";
import BedStatus from "./pages/patients/BedStatus";
import ConsumablesUsageReport from "./pages/pharmacy/ConsumablesUsageReport";
import GroupDetails from "./pages/admin/GroupDetails";
import EditPatient from "./pages/patients/EditPatient";
import OPDObservation from "./pages/patients/OPDObservation";
/**
 * Route-level code splitting.
 *
 * Every page below is fetched only when its route is first visited. Before
 * this the app shipped as a single 1.45 MB chunk, so signing in meant
 * downloading Recharts, the chat client, the knowledge base and all seven
 * dashboards before the login form could render — on a phone on hospital wifi,
 * most of that is for a page the user will never open.
 *
 * The pages an unauthenticated visitor can land on (landing, login, password
 * reset, email verification, the OAuth callback) stay in the entry bundle: they
 * are the critical path, and lazy-loading them would only add a round trip.
 */
const PatientRegistration = lazy(() => import("./pages/patients/PatientRegistration"));
const PatientList = lazy(() => import("./pages/patients/PatientList"));
const PatientDetail = lazy(() => import("./pages/patients/PatientDetail"));
const DepartmentManagement = lazy(() => import("./pages/admin/DepartmentManagement"));
const HospitalSettings = lazy(() => import("./pages/admin/HospitalSettings"));
const StaffManagement = lazy(() => import("./pages/admin/StaffManagement"));
const UserManagement = lazy(() => import("./pages/admin/UserManagement"));
const HolidayCalendar = lazy(() => import("./pages/appointments/HolidayCalendar"));
const AccountSettings = lazy(() => import("./pages/dashboard/AccountSettings"));
const DoctorSearch = lazy(() => import("./pages/appointments/DoctorSearch"));
const DoctorProfile = lazy(() => import("./pages/appointments/DoctorProfile"));
const BookingConfirm = lazy(() => import("./pages/appointments/BookingConfirm"));
const MyAppointments = lazy(() => import("./pages/appointments/MyAppointments"));
const DoctorSchedule = lazy(() => import("./pages/appointments/DoctorSchedule"));
const LiveQueue = lazy(() => import("./pages/queue/LiveQueue"));
const NotificationPreferences = lazy(() => import("./pages/dashboard/NotificationPreferences"));
const ChatPage = lazy(() => import("./pages/chat/ChatPage"));
const ReceptionDesk = lazy(() => import("./pages/patients/ReceptionDesk"));
const QueueDisplay = lazy(() => import("./pages/queue/QueueDisplay"));
const FavouriteDoctors = lazy(() => import("./pages/appointments/FavouriteDoctors"));
const MyBills = lazy(() => import("./pages/billing/MyBills"));
const BillingConsole = lazy(() => import("./pages/billing/BillingConsole"));
const PaymentHistory = lazy(() => import("./pages/billing/PaymentHistory"));
const Referrals = lazy(() => import("./pages/patients/Referrals"));
const MyReferrals = lazy(() => import("./pages/patients/MyReferrals"));
const MyRecords = lazy(() => import("./pages/patients/MyRecords"));
const MyPrescriptions = lazy(() => import("./pages/pharmacy/MyPrescriptions"));
const SOAPNoteEditor = lazy(() => import("./pages/patients/SOAPNoteEditor"));
const KnowledgeBase = lazy(() => import("./pages/chat/KnowledgeBase"));
const PrescriptionEditor = lazy(() => import("./pages/patients/PrescriptionEditor"));
const Pharmacy = lazy(() => import("./pages/pharmacy/Pharmacy"));
const Lab = lazy(() => import("./pages/lab/Lab"));
const MyLabResults = lazy(() => import("./pages/lab/MyLabResults"));
const AdminAnalytics = lazy(() => import("./pages/admin/AdminAnalytics"));

// The dashboard module exports one component per role from a single file.
const AdminDashboard = lazy(() =>
  import("./pages/dashboard/Dashboard").then((m) => ({ default: m.AdminDashboard })),
);
const DoctorDashboard = lazy(() =>
  import("./pages/dashboard/Dashboard").then((m) => ({ default: m.DoctorDashboard })),
);
const PatientDashboard = lazy(() =>
  import("./pages/dashboard/Dashboard").then((m) => ({ default: m.PatientDashboard })),
);
const ReceptionistDashboard = lazy(() =>
  import("./pages/dashboard/Dashboard").then((m) => ({ default: m.ReceptionistDashboard })),
);
const PharmacistDashboard = lazy(() =>
  import("./pages/dashboard/Dashboard").then((m) => ({ default: m.PharmacistDashboard })),
);
const LabDashboard = lazy(() =>
  import("./pages/dashboard/Dashboard").then((m) => ({ default: m.LabDashboard })),
);
const AccountantDashboard = lazy(() =>
  import("./pages/dashboard/Dashboard").then((m) => ({ default: m.AccountantDashboard })),
);

/**
 * Shown while a route's chunk is in flight.
 *
 * Deliberately minimal and centred rather than a skeleton: the wait is one
 * network request for a script, usually under a second, and a detailed skeleton
 * that is replaced immediately reads as a flash of broken layout.
 */
function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-screen items-center justify-center bg-muted/60"
    >
      <span className="sr-only">Loading</span>
      <div
        aria-hidden="true"
        className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-primary"
      />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <SocketProvider>
          <Toaster position="top-right" richColors />
          {/* The boundary is keyed by route so navigating clears a caught
              error instead of pinning the user on a dead screen. */}
          <ErrorBoundary>
            <RoutesWithKey />
          </ErrorBoundary>
        </SocketProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

function RoutesWithKey() {
  const location = useLocation();
  return (
    <ErrorBoundary key={location.pathname}>
      {/*
        One boundary around the whole route tree. A lazy component that
        suspends without one throws, so this is required, not optional — and
        keeping it here rather than per-route means a chunk that is already
        cached swaps in with no flash at all.
      */}
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          {/* Google OAuth lands here with the token pair in the URL fragment. */}
          <Route path="/oauth/callback" element={<OAuthCallback />} />

          {/* Authenticated routes */}
          <Route
            element={
              <ProtectedRoute>
                <AppShell />
              </ProtectedRoute>
            }
          >
            <Route
              path="/admin"
              element={
                <RoleRoute role="ADMIN">
                  <AdminDashboard />
                </RoleRoute>
              }
            />
            <Route
              path="/admin/analytics"
              element={
                <RoleRoute role="ADMIN">
                  <AdminAnalytics />
                </RoleRoute>
              }
            />
            <Route
              path="/admin/departments"
              element={
                <RoleRoute role="ADMIN">
                  <DepartmentManagement />
                </RoleRoute>
              }
            />
            <Route
              path="/admin/settings"
              element={
                <RoleRoute role="ADMIN">
                  <HospitalSettings />
                </RoleRoute>
              }
            />
            <Route
              path="/admin/staff"
              element={
                <RoleRoute role="ADMIN">
                  <StaffManagement />
                </RoleRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <RoleRoute role="ADMIN">
                  <UserManagement />
                </RoleRoute>
              }
            />
            <Route
              path="/admin/holidays"
              element={
                <RoleRoute role="ADMIN">
                  <HolidayCalendar />
                </RoleRoute>
              }
            />
            <Route
              path="/doctor"
              element={
                <RoleRoute role="DOCTOR">
                  <DoctorDashboard />
                </RoleRoute>
              }
            />
            <Route
              path="/doctor/schedule"
              element={
                <RoleRoute role="DOCTOR">
                  <DoctorSchedule />
                </RoleRoute>
              }
            />
            <Route
              path="/doctor/queue"
              element={
                <RoleRoute role="DOCTOR">
                  <LiveQueue />
                </RoleRoute>
              }
            />
            <Route
              path="/referrals"
              element={
                <RoleRoute role="DOCTOR">
                  <Referrals />
                </RoleRoute>
              }
            />
            <Route
              path="/consultation/:appointmentId"
              element={
                <RoleRoute role="DOCTOR">
                  <SOAPNoteEditor />
                </RoleRoute>
              }
            />
            <Route
              path="/prescriptions/:appointmentId"
              element={
                <RoleRoute role="DOCTOR">
                  <PrescriptionEditor />
                </RoleRoute>
              }
            />
            <Route
              path="/patient"
              element={
                <RoleRoute role="PATIENT">
                  <PatientDashboard />
                </RoleRoute>
              }
            />
            <Route
              path="/patient/appointments"
              element={
                <RoleRoute role="PATIENT">
                  <MyAppointments />
                </RoleRoute>
              }
            />
            <Route
              path="/patient/favourites"
              element={
                <RoleRoute role="PATIENT">
                  <FavouriteDoctors />
                </RoleRoute>
              }
            />
            <Route
              path="/patient/bills"
              element={
                <RoleRoute role="PATIENT">
                  <MyBills />
                </RoleRoute>
              }
            />
            <Route
              path="/patient/referrals"
              element={
                <RoleRoute role="PATIENT">
                  <MyReferrals />
                </RoleRoute>
              }
            />
            <Route
              path="/patient/records"
              element={
                <RoleRoute role="PATIENT">
                  <MyRecords />
                </RoleRoute>
              }
            />
            <Route
              path="/patient/prescriptions"
              element={
                <RoleRoute role="PATIENT">
                  <MyPrescriptions />
                </RoleRoute>
              }
            />
            <Route
              path="/patient/lab-results"
              element={
                <RoleRoute role="PATIENT">
                  <MyLabResults />
                </RoleRoute>
              }
            />
            {/* Each staff role gets a KPI dashboard alongside its workspace page. */}
            <Route
              path="/reception/dashboard"
              element={
                <RoleRoute role={["RECEPTIONIST", "ADMIN"]}>
                  <ReceptionistDashboard />
                </RoleRoute>
              }
            />
            <Route
              path="/pharmacy/dashboard"
              element={
                <RoleRoute role={["PHARMACIST", "ADMIN"]}>
                  <PharmacistDashboard />
                </RoleRoute>
              }
            />
            <Route
              path="/lab/dashboard"
              element={
                <RoleRoute role={["LAB_TECHNICIAN", "ADMIN"]}>
                  <LabDashboard />
                </RoleRoute>
              }
            />
            <Route
              path="/billing/dashboard"
              element={
                <RoleRoute role={["ACCOUNTANT", "ADMIN"]}>
                  <AccountantDashboard />
                </RoleRoute>
              }
            />
            <Route
              path="/reception"
              element={
                <RoleRoute role={["RECEPTIONIST", "ADMIN"]}>
                  <ReceptionDesk />
                </RoleRoute>
              }
            />
            <Route
              path="/pharmacy"
              element={
                <RoleRoute role={["PHARMACIST", "ADMIN"]}>
                  <Pharmacy />
                </RoleRoute>
              }
            />
            <Route
              path="/lab"
              element={
                <RoleRoute role={["LAB_TECHNICIAN", "ADMIN"]}>
                  <Lab />
                </RoleRoute>
              }
            />
            <Route
              path="/billing"
              element={
                <RoleRoute role={["ACCOUNTANT", "RECEPTIONIST", "ADMIN"]}>
                  <BillingConsole />
                </RoleRoute>
              }
            />
            <Route
              path="/billing/payments"
              element={
                <RoleRoute role={["ACCOUNTANT", "RECEPTIONIST", "ADMIN"]}>
                  <PaymentHistory />
                </RoleRoute>
              }
            />

            {/* Shared routes */}
            <Route path="/doctors" element={<DoctorSearch />} />
            <Route path="/doctors/:id" element={<DoctorProfile />} />
            <Route path="/booking/confirm" element={<BookingConfirm />} />
            <Route path="/patients" element={<PatientList />} />
            <Route path="/patients/register" element={<PatientRegistration />} />
            <Route path="/patients/:id" element={<PatientDetail />} />
            <Route path="/assignments" element={<Assignments />} />
            <Route path="/triage" element={<Triage />} />
            <Route path="/cancelled-appointments" element={<CancelledAppointments />} />
            <Route path="/visits" element={<Visits />} />
<Route path="/visits/consultation" element={<Consultation />} />
<Route path="/visits/discharge-education" element={<DischargeEducation />} />
<Route path="/visits/queues" element={<Queues />} />
<Route path="/patients/:id" element={<PatientDetail />} />
<Route path="/patients/:id/edit" element={<EditPatient />} />
<Route path="/settings/service-charge" element={<ServiceChargeList />} />
<Route path="/settings/lab-tests" element={<LabTests />} />
<Route path="/settings/lab-result-template" element={<LabResultTemplate />} />
<Route path="/settings/mapping-table" element={<MappingTable />} />
<Route path="/settings/procedure-types" element={<ProcedureTypes />} />
<Route path="/settings/procedures" element={<Procedures />} />
<Route path="/settings/procedures/:id" element={<ProcedureTemplates />} />
<Route path="/visits/result-progress" element={<ResultProgress />} />
<Route path="/visits/opd-observation" element={<OPDObservation />} />
<Route path="/settings/board-members" element={<BoardMembers />} />
<Route path="/settings/rooms" element={<Rooms />} />
<Route path="/settings/machines" element={<Machines />} />
<Route path="/users" element={<Users />} />
<Route path="/users/:id" element={<UserDetails />} />
<Route path="/groups" element={<Groups />} />
<Route path="/settings/meal" element={<Meal />} />
<Route path="/settings/dialysis-machine" element={<DialysisMachine />} />
<Route path="/settings/other-services" element={<OtherServices />} />
<Route path="/settings/allergy" element={<AllergySettings />} />
<Route path="/settings/measuring-units" element={<MeasuringUnits />} />
<Route path="/settings/banks" element={<Banks />} />
<Route path="/settings/pos-machine" element={<PosMachines />} />
<Route path="/settings/available-tests" element={<AvailableTests />} />
<Route path="/settings/vaccinations" element={<Vaccines />} />
<Route path="/settings/physical-exam" element={<PhysicalExamOptions />} />

<Route path="/settings/supplier" element={<Suppliers />} />
<Route path="/settings/ward" element={<Wards />} />
<Route path="/settings/markup-price" element={<MarkupPrices />} />
<Route path="/settings/deposit-options" element={<DepositOptions />} />
<Route path="/settings/events" element={<Events />} />
<Route path="/settings/chief-complaint" element={<ChiefComplaints />} />
<Route path="/settings/risk-factor" element={<RiskFactors />} />
<Route path="/settings/plane-of-care" element={<PlaneOfCare />} />
<Route path="/settings/holiday" element={<Holidays />} />
<Route path="/request-mgt/surgery-appointment" element={<SurgeryAppointments />} />
<Route path="/request-mgt/outside-order" element={<OutsideOrders />} />
<Route path="/request-mgt/meal-service" element={<MealService />} />
<Route path="/groups/:id" element={<GroupDetails />} />
<Route path="/financial">
  <Route path="payment" element={<Payment />} />
  <Route path="fees" element={<Fees />} />
  <Route path="pos-users" element={<PosUsers />} />
  <Route path="correlated-fee" element={<CorrelatedFee />} />
  <Route path="time-based-pricing" element={<TimeBasedPricing />} />
  <Route path="deposit" element={<Deposit />} />
  <Route path="deposit-setting" element={<DepositSetting />} />
  <Route path="medical-checkup-package" element={<MedicalCheckupPackage />} />
  <Route path="credit-package" element={<CreditPackage />} />
  <Route path="discount-request" element={<DiscountRequest />} />
  <Route path="item-return-approval" element={<ItemReturnApproval />} />
  <Route path="dialysis-service" element={<DialysisService />} />
  <Route path="cost-of-items" element={<CostOfItems />} />
  <Route path="consumables-usage-report" element={<ConsumablesUsageReport />} />
</Route>
<Route path="/bed-management">
  <Route path="discharge" element={<Discharge />} />
  <Route path="admission" element={<AdmissionForm />} />
  <Route path="status" element={<BedStatus />} />
</Route>
<Route path="/request-mgt/ambulance-service" element={<AmbulanceService />} />
<Route path="/settings/service-template" element={<ServiceTemplates />} />
<Route path="/settings/wards/:id" element={<WardDetails />} />
            <Route path="/notifications/preferences" element={<NotificationPreferences />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/settings" element={<AccountSettings />} />

            {/* Staff knowledge base — RAG over policies/FAQs; ADMIN writes. */}
            <Route
              path="/kb"
              element={
                <RoleRoute
                  role={[
                    "DOCTOR",
                    "RECEPTIONIST",
                    "PHARMACIST",
                    "LAB_TECHNICIAN",
                    "ACCOUNTANT",
                    "ADMIN",
                  ]}
                >
                  <KnowledgeBase />
                </RoleRoute>
              }
            />
            <Route
              path="/kb/:id"
              element={
                <RoleRoute
                  role={[
                    "DOCTOR",
                    "RECEPTIONIST",
                    "PHARMACIST",
                    "LAB_TECHNICIAN",
                    "ACCOUNTANT",
                    "ADMIN",
                  ]}
                >
                  <KnowledgeBase />
                </RoleRoute>
              }
            />
          </Route>

          {/* Waiting-room screen: full-bleed, no AppShell chrome. Still authenticated —
                it renders patient information, masked but not public. */}
          <Route
            path="/queue/display/:doctorId"
            element={
              <ProtectedRoute>
                <QueueDisplay />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}