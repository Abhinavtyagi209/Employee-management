import { createBrowserRouter } from "react-router-dom";

import App from "../App";
import HomePage from "../pages/HomePage";
import SignInPage from "../pages/SignInPage";
import SignUpPage from "../pages/SignUpPage";
import ForgotPassword from "../pages/ForgetPassword";
import PrivacyPolicy from "../pages/PrivacyPolicy";
import TermsConditions from "../pages/TermsConditions";
import RefundPolicy from "../pages/RefundPolicy";
import ContactUs from "../pages/ContactUs";

// Dashboard (HR)
import DashboardLayout from "../dashboard/DashboardLayout";
import Overview from "../dashboard/sections/Overview";
import Employees from "../dashboard/sections/Employees";
import NewJoiners from "../dashboard/upcomingemployee";
import Roles from "../dashboard/sections/Roles";
import ActivityLog from "../dashboard/sections/ActivityLog";
import Settings from "../dashboard/sections/Settings";
import AddEmployee from "../dashboard/sections/AddEmployee";
import PendingTasks from "../dashboard/sections/PendingTasks";
import InactiveAccounts from "../dashboard/sections/InactiveAccounts";
import NotificationsPage from "../dashboard/notificationSection/NotificationPage";
import HRProfile from "../dashboard/sections/HRProfile";
import FeedbackList from "../dashboard/sections/FeedbackList";

// Task
import TaskManagementLayout from "../dashboard/sections/Task Management/TaskManagementLayout";
import AssignTask from "../dashboard/sections/Task Management/AssignTask";
import TaskList from "../dashboard/sections/Task Management/TaskList";

// Jobs
import CreateJob from "../dashboard/sections/job/CreateJob";
import ViewApplication from "../dashboard/sections/job/ViewApplication";

// Common
import Messages from "../dashboard/chat/Message";
import CalendarPage from "../dashboard/sections/Calendar";
import CreateMeeting from "../dashboard/sections/CreateMeeting";
import ViewMeetings from "../dashboard/sections/ViewMeetings";

// Employee Dashboard
import EmployeeDashboardLayout from "../dashboard/employeeDashboard/EmployeeDashboardLayout";
import EmployeeOverview from "../dashboard/employeeDashboard/sections/EmployeeOverview";
import MyTask from "../dashboard/employeeDashboard/sections/MyTasks";
import Profile from "../dashboard/employeeDashboard/sections/Profile";
import EmpSettings from "../dashboard/employeeDashboard/sections/EmpSettings";
import Feedback from "../dashboard/employeeDashboard/sections/Feedback";

const route = createBrowserRouter([
  // 🌐 Public Routes
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "signin", element: <SignInPage /> },
      { path: "signup", element: <SignUpPage /> },
      { path: "forgotPassword", element: <ForgotPassword /> },
      { path: "privacy-policy", element: <PrivacyPolicy /> },
      { path: "terms-conditions", element: <TermsConditions /> },
      { path: "refund-policy", element: <RefundPolicy /> },
      { path: "contact-us", element: <ContactUs /> }
    ]
  },

  // 🧑‍💼 HR Dashboard
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [
      { index: true, element: <Overview /> },

      // ✅ Employees Section (FINAL FIX)
      {
        path: "employees",
        children: [
          {
            path: "current",
            element: <Employees /> // ✅ verified users
          },
          {
            path: "upcoming",
            element: <NewJoiners /> // ✅ NOT verified users
          },
          {
            index: true,
            element: <Employees /> // default
          }
        ]
      },

      { path: "messages", element: <Messages /> },
      { path: "calendar", element: <CalendarPage /> },

      { path: "meetings/create", element: <CreateMeeting /> },
      { path: "meetings/view", element: <ViewMeetings /> },

      { path: "jobs/create", element: <CreateJob /> },
      { path: "jobs/applications", element: <ViewApplication /> },

      { path: "roles", element: <Roles /> },
      { path: "activity", element: <ActivityLog /> },
      { path: "profile", element: <HRProfile /> },
      { path: "settings", element: <Settings /> },
      { path: "feedback", element: <FeedbackList /> },

      { path: "add", element: <AddEmployee /> },
      { path: "pending", element: <PendingTasks /> },
      { path: "inactive", element: <InactiveAccounts /> },
      { path: "notifications", element: <NotificationsPage /> },

      // ✅ Task Management
      {
        path: "tasks",
        element: <TaskManagementLayout />,
        children: [
          { path: "assign", element: <AssignTask /> },
          { path: "list", element: <TaskList /> },
          { index: true, element: <AssignTask /> }
        ]
      }
    ]
  },

  // 👨‍💻 Employee Dashboard
  {
    path: "/employee/dashboard",
    element: <EmployeeDashboardLayout />,
    children: [
      { index: true, element: <EmployeeOverview /> },
      { path: "messages", element: <Messages /> },
      { path: "tasks", element: <MyTask /> },
      { path: "meetings/create", element: <CreateMeeting /> },
      { path: "meetings/view", element: <ViewMeetings /> },
      { path: "profile", element: <Profile /> },
      { path: "settings", element: <EmpSettings /> },
      { path: "feedback", element: <Feedback /> }
    ]
  }
]);

export default route;