/* Every flow in the prototype. Used by the start page and the Prototype menu. */
const FLOWS = [
  ['View members', [
    ['owner','Project Owner: can manage members'],
    ['pm','Project Manager: can only view members'],
    ['pm-details','Project Manager: can only view details'],
    ['qa-menu','QA: no Project Settings in the menu'],
    ['qa-link','QA: opens a link without access']]],
  ['Add members', [
    ['invite','Invite someone'],
    ['invite-invalid','Invite New: invalid email'],
    ['invite-member','Invite New: already a member'],
    ['invite-pending','Invite New: already invited'],
    ['pending','Pending invitation: resend or revoke'],
    ['expired','Expired invitation: send again or remove'],
    ['join-new','Invited person: new to Agents Only'],
    ['join-account','Invited person: already has an account'],
    ['link-expired','Invitation link: expired'],
    ['link-revoked','Invitation link: revoked'],
    ['link-other','Invitation link: different email'],
    ['link-used','Invitation link: already accepted']]],
  ['Manage members & roles', [
    ['change-role','Change role: access increases'],
    ['change-less','Change role: access decreases'],
    ['change-owner','Make someone else the Project Owner'],
    ['code-wrong','Email code: wrong code'],
    ['remove','Remove from project'],
    ['removed-other','Removed person: has other projects'],
    ['removed-none','Removed person: no other projects'],
    ['roles','Manage Roles'],
    ['create-role','Create a role'],
    ['role-used','Create a role: name in use'],
    ['edit-role','Edit a role'],
    ['delete-used','Delete a role: role in use'],
    ['delete-role','Delete a role']]]
];
