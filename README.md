# Client Portal access and roles prototype

A clickable prototype of who can see, invite and manage people in a Client Portal project. All people and projects are made up. Nothing is sent or saved outside your browser.

Open `index.html` for a list of every flow.

- **Design notes** (bottom right) shows the rules and assumptions for the current screen, with a link to Figma.
- **Prototype** (bottom right) lets you sign in as someone else, go back to the list of flows or start over. These buttons aren’t part of the design.
- For email codes, any 6 digits work. Enter 000000 to see the error.
- Pages outside Project Settings are placeholders, because their design doesn’t change.

Plain HTML, CSS and JavaScript, with no build step. The flow list is in `assets/flows.js`, and the notes are in `assets/notes.js`.
