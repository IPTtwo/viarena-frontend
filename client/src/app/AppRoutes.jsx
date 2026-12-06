import React from 'react';
import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { Require } from '../components/navigation/Require';
import { Denied, NotFound } from '../pages/ErrorPages';
import { BrowsingShell, Shell } from '../components';
import { Landing } from '../pages/auth/Landing';
import { Auth } from '../pages/auth/Auth';
import { EventFeed } from '../pages/participant/EventFeed';
import { ArenaOverview } from '../pages/participant/ArenaOverview';
import { EventDetail } from '../pages/participant/EventDetail';
import { RegistrationRedirect } from '../pages/participant/RegistrationRedirect';
import { MyEvents } from '../pages/participant/MyEvents';
import { Profile } from '../pages/participant/Profile';
import { MyTeams } from '../pages/participant/MyTeams';
import { TeamDetail } from '../pages/participant/TeamDetail';
import { TeamTasks } from '../pages/participant/TeamTasks';
import { CalendarView } from '../pages/participant/CalendarView';
import { History } from '../pages/participant/History';
import { Certificates } from '../pages/participant/Certificates';
import { LiveNow } from '../pages/organizer/LiveNow';
import { WatchEvent } from '../pages/organizer/WatchEvent';
import { OrganizerDashboard } from '../pages/organizer/OrganizerDashboard';
import { OrganizerEvents } from '../pages/organizer/OrganizerEvents';
import { OrganizerRegistrations } from '../pages/organizer/OrganizerRegistrations';
import { EventEditor } from '../pages/organizer/EventEditor';
import { RegistrationManager } from '../pages/organizer/RegistrationManager';
import { EventTeams } from '../pages/organizer/EventTeams';
import { TeamRoleAssignment } from '../pages/organizer/TeamRoleAssignment';
import { ScheduleEditor } from '../pages/organizer/ScheduleEditor';
import { StreamSettings } from '../pages/organizer/StreamSettings';
import { ParticipationManager } from '../pages/organizer/ParticipationManager';
import { CoOrganizerManagement } from '../pages/organizer/CoOrganizerManagement';
import { AdminDashboard } from '../pages/admin/AdminDashboard';
import { AdminEvents } from '../pages/admin/AdminEvents';
import { AdminUsers } from '../pages/admin/AdminUsers';
import { AdminUserDetail } from '../pages/admin/AdminUserDetail';
import { AuditLog } from '../pages/admin/AuditLog';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Auth mode="login" />} />
      <Route path="/signup" element={<Auth mode="signup" />} />
      <Route path="/forgot-password" element={<Auth mode="forgot" />} />
      <Route path="/reset-password" element={<Auth mode="reset" />} />
      <Route path="/dashboard" element={<Navigate to="/events" replace />} />

      <Route
        element={
          <BrowsingShell>
            <Outlet />
          </BrowsingShell>
        }
      >
        <Route path="/events" element={<EventFeed />} />
        <Route path="/arena" element={<ArenaOverview />} />
        <Route path="/events/:eventId" element={<EventDetail />} />
        <Route path="/live" element={<LiveNow />} />
        <Route path="/events/:eventId/watch" element={<WatchEvent />} />
      </Route>

      <Route
        element={
          <Require>
            <Shell>
              <Outlet />
            </Shell>
          </Require>
        }
      >
        <Route path="/events/:eventId/register" element={<RegistrationRedirect />} />
        <Route path="/my-events" element={<MyEvents />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/profile/edit" element={<Profile edit />} />
        <Route path="/my-teams" element={<MyTeams />} />
        <Route path="/events/:eventId/teams/:teamId" element={<TeamDetail />} />
        <Route path="/events/:eventId/teams/:teamId/tasks" element={<TeamTasks />} />
        <Route path="/calendar" element={<CalendarView />} />
        <Route path="/history" element={<History />} />
        <Route path="/certificates" element={<Certificates />} />

        <Route element={<Require role="Organizer" />}>
          <Route path="/organizer" element={<OrganizerDashboard />} />
          <Route path="/organizer/events/new" element={<EventEditor />} />
        </Route>

        <Route element={<Require organizerWorkspace />}>
          <Route path="/organizer/events" element={<OrganizerEvents />} />
          <Route path="/organizer/registrations" element={<OrganizerRegistrations />} />
          <Route path="/organizer/events/:eventId/edit" element={<EventEditor />} />
          <Route
            path="/organizer/events/:eventId/registrations"
            element={<RegistrationManager />}
          />
          <Route path="/organizer/events/:eventId/teams" element={<EventTeams />} />
          <Route
            path="/organizer/events/:eventId/teams/:teamId/roles"
            element={<TeamRoleAssignment />}
          />
          <Route path="/organizer/events/:eventId/schedule" element={<ScheduleEditor />} />
          <Route path="/organizer/events/:eventId/stream" element={<StreamSettings />} />
          <Route
            path="/organizer/events/:eventId/participation"
            element={<ParticipationManager />}
          />
          <Route path="/organizer/events/:eventId/staff" element={<CoOrganizerManagement />} />
        </Route>

        <Route element={<Require role="Admin" />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/users/:userId" element={<AdminUserDetail />} />
          <Route path="/admin/events" element={<AdminEvents />} />
          <Route path="/admin/audit" element={<AuditLog />} />
        </Route>
        <Route path="/403" element={<Denied />} />
      </Route>
      <Route path="/access" element={<Denied />} />
      <Route path="/admin/requests" element={<Denied />} />
      <Route
        path="/organizer/create"
        element={<Navigate to="/organizer/events/new" replace />}
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
