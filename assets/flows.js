/* Every flow in the prototype, in the order to review them. Used by the start page.
   Each step: [name, flows, matching Miro mockups]. Each flow: [id, label]. */
const FLOWS = [
  ['Who sees what', [
    ['owner','Project Owner: can manage members'],
    ['pm','Project Manager: can only view members'],
    ['owner-details','Project Owner: can edit project details'],
    ['view-details','Other roles: can only view project details'],
    ['qa-menu','QA: no Project Settings in the menu'],
    ['qa-link','QA: opens a link without access'],
    ['new-empty','New project: no data yet (Project Name 2)']], '01 and 06'],
  ['Edit or view only on other pages', [
    ['pm-dashboard','Project Manager: Dashboard'],
    ['pm-agents','Project Manager: can approve agents'],
    ['view-agents','Client Observer: can only view agents'],
    ['pm-pay','Project Manager: can edit pay rates'],
    ['view-pay','Client Observer: can only view pay rates'],
    ['view-metrics','View only: Project Metrics'],
    ['view-star','View only: Star Rating'],
    ['view-platform','View only: Platform Experience'],
    ['view-schedule','View only: Schedule'],
    ['view-contacts','View only: Contacts'],
    ['view-pinv','View only: Project Invoices'],
    ['view-ainv','View only: Agent Invoices'],
    ['view-req','View only: Agent Requirements'],
    ['view-training','View only: Training'],
    ['view-legal','View only: Legal'],
    ['view-integ','View only: Integrations']], '06'],
  ['Invite someone', [
    ['invite','Invite someone'],
    ['invite-invalid','Error: invalid email'],
    ['invite-norole','New project: no roles to give yet'],
    ['invite-personal','Error: personal email'],
    ['invite-agent','Error: used by an agent'],
    ['invite-client','Error: part of another client'],
    ['invite-staff','Error: used by AO staff'],
    ['invite-member','Error: already a member'],
    ['invite-pending','Error: already invited'],
    ['pending','Pending invitation: resend or revoke'],
    ['expired','Expired invitation: send again or remove']], '02'],
  ['Accept the invitation', [
    ['join-new','New to Agents Only'],
    ['join-account','Already has an account with this client'],
    ['join-signed','Already signed in: signs in again']], '04'],
  ['Link problems', [
    ['link-other','Signed in with a different email'],
    ['link-expired','Expired link'],
    ['link-expired-in','Expired link: already signed in'],
    ['link-revoked','Revoked link'],
    ['link-revoked-in','Revoked link: already signed in'],
    ['link-used','Already accepted']], '05'],
  ['Roles', [
    ['new-project','New project: only Project Owner (Project Name 2)'],
    ['roles','Manage Roles'],
    ['create-role','Create a role'],
    ['role-used','Error: role name in use'],
    ['role-long','Error: description too long']], '06 and 07'],
  ['Change someone’s role', [
    ['change-role','Change a role and confirm with a code'],
    ['change-less','Access decreases'],
    ['code-recent','Code entered in the last 2 hours'],
    ['code-wrong','Error: wrong email code']], '08'],
  ['Edit a role', [
    ['edit-role','Edit a role and confirm with a code']], '09'],
  ['Remove and delete', [
    ['remove','Remove from project'],
    ['removed-other','Removed person: has other projects'],
    ['removed-none','Removed person: no other projects'],
    ['delete-used','Delete a role: people have it'],
    ['delete-role','Delete a role: no one has it'],
    ['backup','Backup: type to confirm, no email code']], '10']
];
