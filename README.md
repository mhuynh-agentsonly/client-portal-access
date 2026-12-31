# Client Portal access and roles prototype

Clickable prototype of who can see, invite and manage people in a Client Portal project. All people and projects are made up. Plain HTML, CSS and JavaScript, no build step.

**Open it:** https://mhuynh-agentsonly.github.io/client-portal-access/

## Pages

| Page | What it shows | Link |
| --- | --- | --- |
| Start page | A list of every flow, in order | https://mhuynh-agentsonly.github.io/client-portal-access/ |
| Project Members | Everyone in the project, with their role. Invite someone, change their role or remove them | https://mhuynh-agentsonly.github.io/client-portal-access/portal.html?flow=owner |
| Manage Roles | What each role can view or edit. Create, edit or delete a role | https://mhuynh-agentsonly.github.io/client-portal-access/portal.html?flow=roles |
| Accept an invitation | What someone new to Agents Only sees after they're invited | https://mhuynh-agentsonly.github.io/client-portal-access/portal.html?flow=join-new |
| Project details | What people who can only view the project details see | https://mhuynh-agentsonly.github.io/client-portal-access/portal.html?flow=view-details |
| Other project pages | What people with Edit and with View only see on each page | https://mhuynh-agentsonly.github.io/client-portal-access/portal.html?flow=pm-dashboard |

## How to use it

- **Edit / View only** (bottom right) shows the same page with edit access or view-only access.
- **Design notes** (bottom right) shows the rules and assumptions for the current screen, with a link to Figma.
- **Prototype** (bottom right) lets you sign in as someone else, go back to the list of flows or start over. These buttons aren't part of the design.
- For email codes, any 6 digits work. Enter 000000 to see the error, or select **See the email** to open the email with the code.

The admin side of this work lives in [admin-portal-access](https://github.com/mhuynh-agentsonly/admin-portal-access).
