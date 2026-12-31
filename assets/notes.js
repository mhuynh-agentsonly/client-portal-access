/* Screen names, Figma links and design notes, copied from the Figma annotations. */
const NOTES = {
 "1": [
  "Project Members – Project Owner",
  "17764-2534",
  [
   "Only the Project Owner sees this button.",
   "Only the Project Owner sees this button.",
   "The padlock means the Project Owner can’t be removed or changed from this list, so that row has no options menu.",
   "Only the Project Owner sees the options menu on each row.",
   "Hover or focus the padlock to see why the Project Owner can’t be changed here. It says to contact Agents Only to hand over the project.",
   "Search looks at names and emails, and updates as the person types.",
   "Assumption: sorted by name, A to Z, when the page opens. Selecting Name switches to Z to A.",
   "After an invitation is sent, open the page of the table that shows the new person.",
   "Active: joined, and signed in within the last 90 days. Inactive: joined, but hasn’t signed in to Client Portal for 90 days. Invited: hasn’t accepted yet. Expired: didn’t accept within 7 days.",
   "Inactive changes only the label. The person keeps their access and options menu, and goes back to Active the next time they sign in. Hover or focus the label to see what it means.",
   "Devs to confirm: Inactive needs the date each client user last signed in."
  ]
 ],
 "1h": [
  "Project Members – filter by role",
  "17898-117107",
  [
   "The filter is on the far right, and the search is on the left. People choose one role at a time, like the Country and Status filters on Agents. All is the default.",
   "The list has every role in the project, in the same order as Manage Roles, including Project Owner.",
   "The filter works together with the search, and includes invited and expired people.",
   "If no one matches, show “No members found” and what to try next.",
   "After an invitation is sent, set the filter back to All so the new person shows."
  ]
 ],
 "1b": [
  "Project Members – Project Manager",
  "17764-5096",
  [
   "Roles with View Only access to Project Members see this screen, for example Project Manager. Hide Invite New, Manage Roles and the options menu, don’t disable them.",
   "Roles with No Access to Project Members, for example QA, can’t open this page, even with a direct link. See 1c and 1d.",
   "The system must also block these actions, not only hide the buttons.",
   "Everyone who can open this page can search, filter and sort.",
   "Show the View only label next to the Project Settings title. It stays there on both tabs, because only the Project Owner can edit them. On hover or keyboard focus it says “Only the Project Owner can edit project details, invite members and manage roles.”"
  ]
 ],
 "1c": [
  "No access – side menu (QA)",
  "17787-37251",
  [
   "Hide every page the role has No Access to. QA is the example here. Every other role follows the same rule with its own pages.",
   "If a role can open Project Settings but not Project Members, show Project Settings without the Project Members tab.",
   "Assumption: after signing in, open the first page in the side menu that the role can open."
  ]
 ],
 "1d": [
  "No access – direct link (QA)",
  "17787-37487",
  [
   "Show this for any page the role has No Access to. Also show it when anyone except the Project Owner opens a Manage Roles link.",
   "The system must block the page and its data, not only hide the link.",
   "Assumption: don’t say which page it is or who the Project Owner is.",
   "Assumption: the button opens the first page the role can open, and its label uses that page’s name."
  ]
 ],
 "1e": [
  "Project Details – view only (Client Observer)",
  "17790-41090",
  [
   "A label, not a switch. Only the Project Owner can change the project status.",
   "Shown to every role with View Only for Project Settings, for example Project Manager and Client Observer. Delete Project and Save Changes are hidden.",
   "The system must also reject edits and deletions sent by these roles, not only hide the buttons.",
   "Assumption: Upload project image is hidden, and all fields are read only.",
   "Only the Project Owner has Edit Access, so only they see the page with every control. On the live site, Project Managers can also edit, turn off and delete a project.",
   "Show the View only label next to the Project Settings title. It stays there on both tabs, because only the Project Owner can edit them. On hover or keyboard focus it says “Only the Project Owner can edit project details, invite members and manage roles.”"
  ]
 ],
 "1f": [
  "Project Details – Project Owner",
  "",
  [
   "No design change. Only the Project Owner can edit project details, turn the project on or off, and delete it.",
   "The system must also reject these changes from every other role, not only hide the buttons."
  ]
 ],
 "D1": [
  "Dashboard",
  "",
  [
   "No design change. This page has nothing to edit. With View Only, the only difference is the View only label next to the page title.",
   "Assumption: people with View Only can use Download All, as on the live site."
  ]
 ],
 "A1": [
  "Agents – Edit Access",
  "",
  [
   "No design change. The Action column follows the live site: Pending shows Training, Training shows Approve, and Removed shows Restore."
  ]
 ],
 "A2": [
  "Agents – View Only",
  "",
  [
   "Hide the Action column. The live site shows the buttons but disables them.",
   "Filters, sorting and search still work.",
   "The system must also reject these actions, not only hide the buttons.",
   "Show the View only label next to the page title on every page where the role has View Only."
  ]
 ],
 "P1": [
  "Pay Rates – Edit Access",
  "",
  [
   "No design change. Project Managers can edit this page, as on the live site.",
   "A role like Project Manager can edit pay rates, if the Project Owner gives it Edit Access.",
   "This prototype leaves out some live fields: transactional rate, disposition rate, multiplier and pay formula note."
  ]
 ],
 "P2": [
  "Pay Rates – View Only",
  "",
  [
   "All fields are read only, On and Off are labels, and Save Changes is hidden. On the live site, people can type in the fields but can’t save.",
   "People can still switch country and open each pay rate.",
   "The system must also reject changes sent by these roles.",
   "Show the View only label next to the page title on every page where the role has View Only. On hover or keyboard focus it says who to ask."
  ]
 ],
 "2": [
  "Invite New – just opened",
  "17764-2997",
  [
   "Opens from Invite New on Project Members.",
   "Send invite is always enabled. If something is missing or wrong, show an error on each field and move to the first one."
  ]
 ],
 "3": [
  "Invite New – choose a role",
  "17764-3520",
  [
   "Each role shows its description below the name. A role without one, such as QA here, shows only the name.",
   "List every role this project has. Never list Project Owner here.",
   "Create New Role is the first item in the list. After the role is created, it’s selected here.",
   "A new project has no roles to give yet, so the list only shows Create New Role, with a line of help text below."
  ]
 ],
 "4": [
  "Invite New – ready to send",
  "17764-4070",
  [
   "The summary changes with the selected role and uses that role’s saved permissions. Hide a row if it has no pages.",
   "Invitations don’t need an email code. Changing or removing people still does.",
   "If the email already has an account with this client, meaning the same client ID, send an invitation as usual. They join after they accept it. The live site adds them to the project straight away."
  ]
 ],
 "5": [
  "Invitation sent",
  "17764-4605",
  [
   "An invited person has no access until they accept the invitation.",
   "Assumption: an invitation expires 7 days after it’s sent. The status then changes from Invited to Expired."
  ]
 ],
 "4a": [
  "Invite New – invalid email",
  "17764-8665",
  [
   "Check the email format when the person leaves the field."
  ]
 ],
 "4d": [
  "Invite New – personal email",
  "",
  [
   "Personal emails are blocked, so only work emails can be invited.",
   "Assumption: block free providers, for example Gmail, Yahoo, Outlook, Hotmail, iCloud, AOL and Proton Mail. For Proton, block its own addresses, proton.me, protonmail.com and pm.me, because anyone can create one for free. Keep all of these in one list that’s easy to change.",
   "Check only the part after the @. A company that uses Google, Microsoft or Proton with its own domain can still be invited, for example john@company.com."
  ]
 ],
 "4e": [
  "Invite New – used by an agent",
  "",
  [
   "Same rule as the live site, with a new message: an email used in the Agent Portal can’t be invited."
  ]
 ],
 "4f": [
  "Invite New – part of another client",
  "",
  [
   "Same rule as the live site, with a new message: an email can only belong to one client.",
   "The same person can join several projects of the same client. Don’t name the other client."
  ]
 ],
 "4g": [
  "Invite New – used by AO staff",
  "",
  [
   "Same rule as the live site, with a clearer message: an email used in the Admin Portal can’t be invited."
  ]
 ],
 "4b": [
  "Invite New – already a member",
  "17764-9200",
  [
   "Check for an existing member when the person leaves the field. The email isn’t case-sensitive."
  ]
 ],
 "4c": [
  "Invite New – already invited",
  "17764-9735",
  [
   "One pending invitation per email in each project."
  ]
 ],
 "2b": [
  "Invite New – over the character limit",
  "17898-121029",
  [
   "First name and last name can each have up to 60 characters. The rules are the same as in Create New Role."
  ]
 ],
 "6": [
  "Pending invitation – options open",
  "17764-5530",
  []
 ],
 "6a": [
  "Invitation resent",
  "17764-6141",
  [
   "Sending a new link makes the old link stop working. The 7 days start again."
  ]
 ],
 "7": [
  "Expired invitation – options open",
  "17764-7105",
  [
   "Remove from list deletes the expired invitation. The person had no access, so no confirmation is needed."
  ]
 ],
 "7a": [
  "New invitation sent",
  "17764-7633",
  [
   "The status changes from Expired to Invited."
  ]
 ],
 "6b": [
  "Invitation revoked",
  "17764-6623",
  [
   "The link stops working immediately and the person leaves the list."
  ]
 ],
 "5a": [
  "Email – invitation",
  "17793-33300",
  [
   "Sent after the Project Owner selects Send invite, Resend invitation or Send new invitation.",
   "Assumption: the link works once and expires after 7 days. A new email makes the older links stop working."
  ]
 ],
 "5b": [
  "Invitation – details",
  "17793-33380",
  [
   "Assumption: the person can’t change the role. If the Project Owner changes it before the invitation is accepted, show the new role.",
   "If john@oakwellretail.com has no Client Portal account, open Create Account. If it already has one with this client, meaning the same client ID, open Client Login, even if the person is already signed in. Emails used in Agent Portal, Admin Portal or by another client can’t be invited, so they don’t get this far.",
   "Accept comes first, then sign in, so people see who invited them and to which project before they enter a password. Nothing is accepted until the email code is correct."
  ]
 ],
 "5c": [
  "Create account",
  "17793-33487",
  [
   "Assumption: filled in from the invitation. The person can change it.",
   "Assumption: can’t be changed. The invitation only works for this email.",
   "Use the same password rules and errors as the current Create Account page."
  ]
 ],
 "5d": [
  "Email code",
  "17793-33545",
  [
   "Same page and errors as the current login, but without the “Remember this device for 30 days” checkbox when accepting an invitation. A wrong or expired code doesn’t accept the invitation.",
   "A correct code accepts the invitation, adds the person to the project and changes their status from Invited to Active.",
   "Design decision: accepting an invitation always needs a password and an email code, even on a remembered device. A normal login works as it does today: it keeps the “Remember this device for 30 days” checkbox, and ticking it skips the code on that device for 30 days."
  ]
 ],
 "5d2": [
  "Email – verification code",
  "17945-132531",
  [
   "Also used for normal login. It replaces the plain text email people get today."
  ]
 ],
 "5e": [
  "Joined the project",
  "17793-33783",
  [
   "Shows only the pages this role can open.",
   "Shown once, the first time the person opens the project.",
   "Assumption: the Project Owner doesn’t get an email. They see the status change to Active in Project Members."
  ]
 ],
 "5f": [
  "Client Login – email, existing account with this client",
  "17793-33610",
  [
   "Assumption: can’t be changed. The invitation only works for this email.",
   "Email and password are two steps, like the current Client Login. Shown even if the person is already signed in with this email."
  ]
 ],
 "5f2": [
  "Client Login – password, existing account with this client",
  "17907-123565",
  [
   "Always ask for the password, then an email code, even if the person is already signed in with this email."
  ]
 ],
 "5g": [
  "Invitation expired",
  "17793-33641",
  [
   "Assumption: shown when the link is more than 7 days old. Don’t show the project, role or Project Owner’s name.",
   "Shown when nobody is signed in on this browser. Also shown to people without an account. The page doesn’t know who has one until they sign in, so don’t mention it."
  ]
 ],
 "5h": [
  "Invitation revoked",
  "17793-33676",
  [
   "Assumption: shown when the invitation was revoked, or replaced by a newer email. Don’t say which, because the email may have been forwarded to someone else.",
   "Shown when nobody is signed in on this browser. Also shown to people without an account. The page doesn’t know who has one until they sign in, so don’t mention it."
  ]
 ],
 "5i": [
  "Signed in with a different email",
  "17793-33714",
  [
   "Assumption: don’t show the invited email. The link may have been forwarded to someone else.",
   "Signs the person out and opens the invitation again."
  ]
 ],
 "5j": [
  "Invitation already accepted",
  "17793-33752",
  [
   "Shown when the link is used again after the invitation was accepted.",
   "Assumption: show this page even if the person is already signed in. They sign in again to open the project."
  ]
 ],
 "8": [
  "Active member – options open",
  "17764-8137",
  [
   "Only the Project Owner sees this menu, on every row except their own."
  ]
 ],
 "6c": [
  "Member details – invited",
  "17919-125265",
  [
   "The last line says when the invitation expires.",
   "There’s no Change role button until the person accepts."
  ]
 ],
 "7b": [
  "Member details – expired",
  "17919-125916",
  [
   "The last line says when the invitation expired.",
   "There’s no Change role button until the person accepts."
  ]
 ],
 "8a": [
  "Member details – active member",
  "17919-124603",
  [
   "Opens from View details in the member’s options menu, so only the Project Owner sees it.",
   "Access comes from the role. It can’t be changed for one person.",
   "Pages are grouped by what the role can do: Can edit, View only and No access. A group with no pages doesn’t show. A role without a description shows only its name.",
   "Change role opens on top. Back, X and Escape go back to Member details. After the role is changed, both pop-ups close."
  ]
 ],
 "8b": [
  "Member details – inactive member",
  "17937-185971",
  [
   "The last line shows when the person last signed in to Client Portal. It only shows for inactive people.",
   "Everything else is the same as for an active member, because the person still has access."
  ]
 ],
 "9": [
  "Change role – just opened",
  "17769-9400",
  [
   "Name, email and current role are read only.",
   "Change role is always enabled. If no new role is selected, show “Select a new role.”"
  ]
 ],
 "10": [
  "Change role – choose a role",
  "17769-9936",
  [
   "Each role shows its description below the name. A role without one, such as QA here, shows only the name.",
   "Don’t list the person’s current role.",
   "Assumption: don’t list Project Owner. AO ops handles every ownership transfer, outside the Client Portal.",
   "Create New Role is the first item in the list. After the role is created, it’s selected here."
  ]
 ],
 "11": [
  "Change role – access increases",
  "17769-10498",
  [
   "Compare the new role with the current role and show if access will increase or decrease. If both roles have the same permissions, show the grey “Access stays the same” message instead of a warning.",
   "Assumption: every role change needs an email code, even if access decreases. The button says Continue, and nothing changes until the code is correct. If the Project Owner entered a code in the last 2 hours, it says Change role and no code is needed.",
   "The system must check that the signed-in person is the Project Owner before changing the role."
  ]
 ],
 "12": [
  "Role changed",
  "17769-11054",
  [
   "The new role works straight away, even if the person is signed in. Record who changed it, when, and both roles."
  ]
 ],
 "12a": [
  "Email – role changed",
  "17945-132399",
  [
   "Assumption: sent when someone gets a new role, including when their old role is deleted.",
   "List the pages of the new role. Leave out a row if it has no pages."
  ]
 ],
 "11a": [
  "Change role – access decreases",
  "17769-11569",
  [
   "Show this message when the new role has fewer permissions. QA permissions are only an example.",
   "If a role change adds and removes permissions, use the title “Access will change”."
  ]
 ],
 "14": [
  "Email code – just opened",
  "17769-12681",
  [
   "Shown before changing someone’s role or removing someone. Inviting someone doesn’t need a code. The text and the button say which one it is.",
   "Assumption: after a correct code, don’t ask again for 2 hours, including for editing or deleting a role. Count actual time from when the code was entered. It doesn’t restart, and signing out doesn’t change it. Make the length easy to change.",
   "Send the code to the signed-in Project Owner’s email.",
   "Assumption: the code works for 5 minutes, the same as login. Resend code sends a new code and stops the old one.",
   "When removing someone, Back returns to the last pop-up and keeps the details.",
   "The button is always enabled. If the code isn’t 6 digits, show “Enter the 6-digit code.”"
  ]
 ],
 "14a": [
  "Email – code to confirm a change",
  "17945-132469",
  [
   "The same email is used before changing or removing a member, and before editing or deleting a role."
  ]
 ],
 "15": [
  "Email code – code entered",
  "17769-13201",
  [
   "The system must check that the signed-in person is the Project Owner before making the change."
  ]
 ],
 "15a": [
  "Email code – wrong code",
  "17769-14848",
  [
   "Keep the pop-up open and change nothing.",
   "Assumption: after 5 wrong codes, stop accepting that code and ask for a new one."
  ]
 ],
 "17": [
  "Remove from project – just opened",
  "17769-15368",
  [
   "The button is always enabled. If there’s no reason, show “Enter a reason.”",
   "Assumption: removing someone needs an email code. The button says Continue. If the Project Owner entered a code in the last 2 hours, it says Remove and no code is needed."
  ]
 ],
 "18": [
  "Remove from project – reason added",
  "17769-15907",
  [
   "Save the reason with the record of the removal. Assumption: only the Project Owner and AO admins can see it."
  ]
 ],
 "17b": [
  "Remove from project – over the character limit",
  "17898-121725",
  [
   "The reason can have up to 150 characters. The rules are the same as in Create New Role."
  ]
 ],
 "19": [
  "Member removed",
  "17769-16446",
  [
   "Access ends immediately, even if the person is signed in. Their account and other projects don’t change.",
   "Assumption: the removed person gets an email. It doesn’t include the reason."
  ]
 ],
 "19a": [
  "Email – removed from project",
  "17790-42162",
  [
   "Assumption: the email doesn’t include the reason or who removed them."
  ]
 ],
 "19b": [
  "Removed – has other projects",
  "17790-42229",
  [
   "The removed project is no longer in this list. The side menu comes back after the person selects a project.",
   "Shown on the next click, page load or link to the removed project. Unsaved changes are not saved.",
   "The system must block the project’s pages and data right away, not wait for the next sign-in.",
   "No button here, because the person may have more than one other project. They choose one from the project list."
  ]
 ],
 "19c": [
  "No projects",
  "17790-42467",
  [
   "Shown when someone signs in but isn’t an active member of any project: they were removed from their only project, or they have an account but never joined one. For example, their invitation was revoked, has expired or isn’t accepted yet.",
   "After a removal, shown on the next click or page load, and each time the person signs in.",
   "The person can still open their account and sign out.",
   "Assumption: their account stays active, so the Project Owner of any project of the same client can invite them again.",
   "Signs the person out and opens Client Login."
  ]
 ],
 "20": [
  "Manage Roles",
  "17778-19664",
  [
   "Only the Project Owner can open this page.",
   "Opens from Manage Roles on Project Members. The back arrow returns there.",
   "Prototype only: the scrolling and the table height. In Figma, the whole table is shown.",
   "Fit the table to the window height, with 40px below it. Only the table scrolls, so the back arrow, Create New Role and both header rows stay in view. On windows shorter than 520px, the page scrolls instead.",
   "Keep the Page column in place when the table scrolls sideways, and show its shadow only while it’s scrolled. Show the fade on the right only while there are more columns to see. If the columns don’t all fit, make them a little wider so the last one in view is cut in half.",
   "The Members row counts active members only, not invitations.",
   "Pointing at a role name, or moving to it with the keyboard, shows its description. A role without one shows nothing.",
   "The pencil opens Edit role, as on the live site. The padlock means the Project Owner role can’t be edited or deleted.",
   "Assumption: use the same pages and order as the side menu.",
   "A new project only has Project Owner. The owner creates every other role, so they choose the access themselves. The other roles here are examples, and all of them can be edited or deleted."
  ]
 ],
 "21": [
  "Create New Role – just opened",
  "17778-20274",
  [
   "This pop-up also opens from the role list in Invite New and Change role.",
   "Every page starts with No Access.",
   "Description is optional. It shows under the role name in every role list, and when someone points at a role name on Manage Roles.",
   "Create role is always enabled. If the name is empty or no page has access, show an error on each and move to the first one."
  ]
 ],
 "22": [
  "Create New Role – ready to create",
  "17778-21109",
  [
   "Edit Access to Project Settings and Project Members can’t be chosen, because only the Project Owner has it. A tooltip on the disabled option says why, on hover, tap or keyboard focus.",
   "Assumption: creating a role doesn’t need an email code, because no one has the role yet."
  ]
 ],
 "23": [
  "Role created",
  "17778-21944",
  [
   "Add the new role as the last column and scroll the table to it.",
   "Record who created the role and when."
  ]
 ],
 "22a": [
  "Create New Role – name in use",
  "17778-22544",
  [
   "Ignore capital letters and extra spaces when checking the name."
  ]
 ],
 "22d": [
  "Create New Role – over the character limit",
  "17898-124759",
  [
   "People can type past the limit. The field turns red and a red counter shows below it, on the right. Below the limit, there’s no counter.",
   "Create role stays on this pop-up and moves to the first red field. Edit role works the same way.",
   "Assumption: names can have up to 60 characters, and descriptions and reasons up to 150. The live site has no limits for these."
  ]
 ],
 "25": [
  "Edit role – just opened",
  "17778-24025",
  [
   "Continue is always enabled. If nothing has changed, say so and stay here.",
   "Delete role is here, not in the table, so it’s harder to click by accident.",
   "Every role except Project Owner can be deleted."
  ]
 ],
 "26": [
  "Edit role – permissions changed",
  "17778-24860",
  []
 ],
 "27": [
  "Confirm role changes",
  "17778-25695",
  [
   "List only what changed: the name, the description or the permissions.",
   "Back returns to Edit role and keeps the changes."
  ]
 ],
 "28": [
  "Email code – just opened",
  "17778-26344",
  [
   "Send the code when this pop-up opens. Skip it if the Project Owner entered a code in the last 2 hours.",
   "Assumption: the code works for 5 minutes, the same as login. Resending stops the old code.",
   "The button is always enabled. If the code isn’t 6 digits, show “Enter the 6-digit code.”"
  ]
 ],
 "29": [
  "Email code – code entered",
  "17778-26980",
  [
   "The system must check that the signed-in person is the Project Owner before changing the role."
  ]
 ],
 "30": [
  "Role updated",
  "17778-27616",
  [
   "The new permissions work straight away, even if people are signed in. Record who changed the role, when, and what changed."
  ]
 ],
 "24a": [
  "Delete role – choose new roles",
  "17778-28248",
  [
   "Shown when people or invitations have this role. The Project Owner moves everyone here, without going to Project Members.",
   "Every list starts empty, so no one gets access by accident. The role being deleted and Project Owner aren’t in the list.",
   "Continue is always enabled. If someone has no new role, show an error on each and move to the first one.",
   "Pending invitations are listed too. They can get a new role or be revoked.",
   "Expired invitations don’t need a new role. They’re removed from the list with the role, but still shown here, so the Project Owner knows who to invite again.",
   "Back returns to Edit role.",
   "Order: active members, then pending invitations, then expired ones. Each group is sorted A to Z by name."
  ]
 ],
 "24b": [
  "Delete role – new roles chosen",
  "",
  [
   "Under each list, say if the person’s access will increase, decrease, change or stay the same."
  ]
 ],
 "28b": [
  "Email code – delete role",
  "",
  [
   "Works the same as the email code for changing a role. Only needed when members or pending invitations have the role, and no code was entered in the last 2 hours.",
   "Move everyone and delete the role together. If one part fails, change nothing.",
   "The system must check again who has the role. If someone new has it, go back to the list."
  ]
 ],
 "29c": [
  "Email code – delete role, wrong code",
  "",
  [
   "Keep the pop-up open and change nothing."
  ]
 ],
 "B1": [
  "Backup – type to confirm",
  "",
  [
   "Only use this if codes can’t be sent outside login (question 4 for the devs). It replaces every email code pop-up after sign-in.",
   "To delete a role, type “delete role”. The other actions work the same way: “change role”, “remove” and “apply changes”.",
   "Ask every time. There’s no 2-hour rule, because typing doesn’t prove who the person is.",
   "Capital letters don’t matter."
  ]
 ],
 "32": [
  "Delete role – confirm",
  "17778-29491",
  [
   "The system must check again that no one has this role before deleting it."
  ]
 ],
 "33": [
  "Role deleted",
  "17778-30089",
  [
   "The new roles work straight away, even if people are signed in.",
   "Record who deleted the role, when, and each person’s old and new role."
  ]
 ],
 "29a": [
  "Email code – wrong code",
  "17778-30718",
  [
   "Keep the pop-up open and change nothing.",
   "Assumption: after 5 wrong codes, stop accepting that code and ask for a new one."
  ]
 ]
};

/* What a note is about, where the note alone doesn't say. Screen: {note position: label} */
const NOTE_ABOUT = {
  '1':{0:'Manage Roles button',1:'Invite New button',8:'Status labels',9:'Inactive label',10:'Inactive label'}, '1e':{0:'Active label',1:'This page', 5:'View only label'},
  '3':{0:'Role list'}, '20':{2:'Prototype only',3:'Table height',4:'Scrolling sideways',5:'Members row',6:'Role names',7:'Pencil and padlock'}, '25':{1:'Delete role button'}, '10':{0:'New role list'}, '1f':{0:'This page'}, '4':{1:'Email code',2:'Account with this client'}, '4d':{1:'What to block',2:'Company domains'}, '5c':{0:'Full name',1:'Email'}, '5f':{0:'Email'},
  '5e':{0:'Side menu',1:'Success message'}, '5i':{1:'Switch account button'},
  '12a':{0:'This email',1:'Page list'},
  '19b':{0:'Project list',1:'This page'}, '19c':{0:'This page',4:'Sign out button'}, '24a':{4:'Expired invitations'}
};

Object.assign(NOTES, {
 "N1": [
  "New project – Dashboard",
  "",
  [
   "Project Name 2 is an example of a brand new project: only the Project Owner, no other roles, and no data yet. Project Name 1 is the one with data.",
   "No design change. The empty messages follow the live site where it has one."
  ]
 ],
 "ME1": [
  "Project Metrics – Edit Access",
  "",
  [
   "No design change. The layout follows the live site, with made-up data.",
   "Create New and the edit pop-ups aren’t part of this prototype."
  ]
 ],
 "ME2": [
  "Project Metrics – View Only",
  "",
  [
   "Hide Create New and the edit icons. The live site shows them but disables them.",
   "Show the View only label next to the page title on every page where the role has View Only.",
   "The system must also reject changes sent by these roles, not only hide the buttons.",
   "Viewer is an example custom role, made for this prototype. It has View Only on every page."
  ]
 ],
 "SR1": [
  "Star Rating – Edit Access",
  "",
  [
   "No design change. The layout follows the live site, with made-up data.",
   "The Details page is simplified. The live site has a page with 3 steps."
  ]
 ],
 "SR2": [
  "Star Rating – View Only",
  "",
  [
   "Hide Create Algorithm. Show Default and Live or Off as labels, not controls. The live site shows the controls but disables them.",
   "Show the View only label next to the page title, on the list and on the Details page.",
   "The system must also reject changes sent by these roles, not only hide the buttons.",
   "Viewer is an example custom role, made for this prototype. It has View Only on every page."
  ]
 ],
 "PX1": [
  "Platform Experience – Edit Access",
  "",
  [
   "No design change. The layout follows the live site, with made-up data.",
   "The example pictures on the live site are left out."
  ]
 ],
 "PX2": [
  "Platform Experience – View Only",
  "",
  [
   "Show the View only label next to the page title on every page where the role has View Only.",
   "All lists are read only and Save Changes is hidden, on all 3 tabs.",
   "The system must also reject changes sent by these roles, not only hide the buttons.",
   "Viewer is an example custom role, made for this prototype. It has View Only on every page."
  ]
 ],
 "SC1": [
  "Schedule – Edit Access",
  "",
  [
   "No design change. The layout follows the live site, with made-up data.",
   "Bulk Schedule, shift and surge pop-ups aren’t part of this prototype."
  ]
 ],
 "SC2": [
  "Schedule – View Only",
  "",
  [
   "Shifts: hide Bulk Schedule and adding or editing shifts. Export Data stays.",
   "Surge: hide Create a Surge.",
   "Preferred Agents: all fields are read only and Save Changes is hidden. Show the View only label next to the page title on all 3 tabs.",
   "The system must also reject changes sent by these roles, not only hide the buttons.",
   "Viewer is an example custom role, made for this prototype. It has View Only on every page."
  ]
 ],
 "CO1": [
  "Contacts – Edit Access",
  "hbTD6GpQzFuDqm8cyvqb5D/?node-id=23789-45963",
  [
   "No design change, except for contacts older than 60 days. The layout follows the live site, with made-up data.",
   "The Email & Date search and the chat give example results only.",
   "Reset chat is on the Ask MAI tab only, as on the live site. Contact Details doesn’t have it (AOP-10459).",
   "Search for CT-0874 to see a contact with an expired transcript.",
   "Ask MAI covers contacts from the past three days only. For an older contact, it always gives the same reply, which points to Contact Search. It must never use transcripts older than 60 days (AOP-10459)."
  ]
 ],
 "CO3": [
  "Contact Details – transcript older than 60 days",
  "hbTD6GpQzFuDqm8cyvqb5D/?node-id=23789-45963",
  [
   "Transcripts are kept for 60 days. After that, the message takes the place of the AI chat, including earlier questions and answers (AOP-10459).",
   "The message field and Send are disabled. With View Only they are hidden, as on every contact.",
   "The saved chat messages are deleted after 60 days too, not only the transcript.",
   "Contact details, Star Rating and pay stay visible.",
   "The system must also reject questions about this contact, not only disable the field."
  ]
 ],
 "CO2": [
  "Contacts – View Only",
  "hbTD6GpQzFuDqm8cyvqb5D/?node-id=23789-45963",
  [
   "Search and contact details work the same as with Edit Access.",
   "Assumption: hide the question field, so people can read the AI chat but not ask questions. The live site shows the field but locks it.",
   "Show the View only label next to the page title on every page where the role has View Only.",
   "The system must also reject changes sent by these roles, not only hide the buttons.",
   "Viewer is an example custom role, made for this prototype. It has View Only on every page."
  ]
 ],
 "PI2": [
  "Project Invoices",
  "",
  [
   "No design change. This page has nothing to edit. With View Only, the only difference is the View only label next to the page title."
  ]
 ],
 "AI2": [
  "Agent Invoices",
  "",
  [
   "No design change. This page has nothing to edit. With View Only, the only difference is the View only label next to the page title.",
   "The invoice pop-up isn’t part of this prototype. On the live site, people with View Only can also download the invoice as a PDF."
  ]
 ],
 "RQ1": [
  "Agent Requirements – Edit Access",
  "",
  [
   "No design change. The layout follows the live site, with made-up data."
  ]
 ],
 "RQ2": [
  "Agent Requirements – View Only",
  "",
  [
   "Show the View only label next to the page title on every page where the role has View Only.",
   "All fields are read only, Skill Test shows Required or Not required, and Save Changes is hidden.",
   "The system must also reject changes sent by these roles, not only hide the buttons.",
   "Viewer is an example custom role, made for this prototype. It has View Only on every page."
  ]
 ],
 "TR1": [
  "Training – Edit Access",
  "",
  [
   "No design change. The layout follows the live site, with made-up data.",
   "Uploading files and adding an LMS integration aren’t part of this prototype."
  ]
 ],
 "TR2": [
  "Training – View Only",
  "",
  [
   "Show the View only label next to the page title on every page where the role has View Only.",
   "People can still view the documents. Hide Remove, Add Document, Add LMS Integration and Save Changes.",
   "The system must also reject changes sent by these roles, not only hide the buttons.",
   "Viewer is an example custom role, made for this prototype. It has View Only on every page."
  ]
 ],
 "LE1": [
  "Legal – Edit Access",
  "",
  [
   "No design change. The layout follows the live site, with made-up data.",
   "Uploading a contract and taking one offline aren’t part of this prototype."
  ]
 ],
 "LE2": [
  "Legal – View Only",
  "",
  [
   "Hide Upload Project Contract. The Actions menu only has View. The live site already works this way.",
   "Show the View only label next to the page title on every page where the role has View Only.",
   "The system must also reject changes sent by these roles, not only hide the buttons.",
   "Viewer is an example custom role, made for this prototype. It has View Only on every page."
  ]
 ],
 "IG1": [
  "Integrations – Edit Access",
  "",
  [
   "No design change. The layout follows the live site, with made-up data.",
   "The live site shows different fields for each system. This prototype shows the simplest one."
  ]
 ],
 "IG2": [
  "Integrations – View Only",
  "",
  [
   "Show the View only label next to the page title on every page where the role has View Only.",
   "People with View Only can see the connection details. The Project Owner can choose No Access to hide them.",
   "The system must also reject changes sent by these roles, not only hide the buttons.",
   "Viewer is an example custom role, made for this prototype. It has View Only on every page."
  ]
 ]
});

Object.assign(NOTES, {
 "5k": [
  "Invitation expired – already signed in",
  "",
  [
   "Shown when someone is already signed in on this browser, for example because they have another project. Any account counts, not only the invited one.",
   "Go to my projects replaces the Sign in link. It opens the first project in the person’s project list.",
   "The rest of the page is the same as 5g."
  ]
 ],
 "5l": [
  "Invitation revoked – already signed in",
  "",
  [
   "Shown when someone is already signed in on this browser, for example because they have another project. Any account counts, not only the invited one.",
   "Go to my projects replaces the Sign in link. It opens the first project in the person’s project list.",
   "The rest of the page is the same as 5h."
  ]
 ]
});
