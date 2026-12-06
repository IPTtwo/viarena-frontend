import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useStore } from '../../context/StoreProvider';
import { canCreateEvent, hasRole } from '../../utils/permissions';

export function Require({ children, role, organizerWorkspace = false }) {
  const { user, events } = useStore();
  const location = useLocation();

  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (role && !hasRole(user, role)) return <Navigate to="/403" replace />;
  if (
    organizerWorkspace &&
    !canCreateEvent(user) &&
    !events.some((event) => event.coOrganizers?.some((staff) => staff.userId === user.id))
  )
    return <Navigate to="/403" replace />;
  return children ?? <Outlet />;
}
