import React from 'react';
import { Confirm } from '../ui/Confirm';

export function RoleChangeConfirm({ pending, reason, onReasonChange, onClose, onConfirm }) {
  if (!pending) return null;

  return (
    <Confirm
      title={pending.enable ? 'Assign Organizer?' : 'Revoke Organizer?'}
      description={
        pending.enable
          ? `Grant ${pending.member.name} Organizer permissions?`
          : `Revoke ${pending.member.name}'s Organizer permissions? Owned events must be reassigned first.`
      }
      confirmLabel={pending.enable ? 'Assign Organizer' : 'Revoke Organizer'}
      danger={!pending.enable}
      onClose={onClose}
      onConfirm={onConfirm}
    >
      <label className="field">
        <span>Reason for role change</span>
        <textarea
          value={reason}
          onChange={(event) => onReasonChange(event.target.value)}
          minLength={5}
          maxLength={500}
          required
        />
      </label>
    </Confirm>
  );
}
