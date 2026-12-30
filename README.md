# Powertec Isolation Control · Version 11 (demo)

AP office key, lock and safety document control in the Powertec Training style.
The footer of every page ends "Version 11", so you can check the live site is up to date.
All files sit in one folder. There are no sub-folders.

## Upload to GitHub (works on a phone)

1. Unzip the zip in the Files app.
2. In Safari, open the site's own repository on github.com (not the main Powertec Utilities one).
3. Delete the old files first, especially `references-*.jpg`, `sld-tier4.jpg` and `sld-hyperscale.jpg`, which are no longer used.
4. Tap **Add file → Upload files → choose your files**, select every file, tap **Open**, then **Commit changes**.
5. **Settings → Pages → Deploy from a branch → main → / (root) → Save**.

## System process and application

The training section (System process and application) uses the same header, menu, footer and `styles.css` as the rest of the site. Its pages start with `guide`, and each holds its
content in a `<template>` that `app.js` places inside the shared layout. `guide.js` runs the examples on those pages. `guide-demo-video.html` plays Video 1, `site-setup-demo.mp4`.
`guide-app-video.html` plays Video 2, `app-system-process.mp4`. The daily programme takes Power on Requests (POR), Isolation Requests (IR),
commissioning activities, testing and restrictions, each with a reference, requester and status, and flags overlaps before publishing.

## Version 8 additions (demonstration)

- **Document requests** (`requests.html`, `request-new.html`, `request.html`): contractor request, AP or SAP review, four outcomes, and a link
  from the accepted request to the issued safety document. A safety document can only start from an accepted request.
- **Daily programme** (`programme.html`): the Lead SAP or Control Engineer drafts and publishes each day's activities. The AP office sees the
  published revision only.
- **Clearance deadlines** (`clearance.html`): documents to clear before an activity. A deadline never cancels a document.
- **Equipment availability** (`equipment.html`): planning status per item, with its requests, documents, keys and activities.
- **Programme check**: runs at review and again at issue. An unresolved conflict blocks both. Only the Lead SAP or Control Engineer can record a
  resolution, with a reason.
- **View as menu**: switches between Contractor, AP / SAP, Lead SAP / Control Engineer and Management to show each view. It is not a login and
  provides no security.

The equipment connection map in `app.js` (`joinEq`, `GROUPS`) comes from the HV network description and must be checked against the approved site
drawings. LV plant is matched by name only until its connections are added.

Everything still saves in one browser only. Live use needs a shared database, individual logins, server-side permissions, audit records and an
agreed outage procedure, and must not run on GitHub Pages.

## Cabinets

Four cabinets stand together: Cabinet 1 HV keys, Cabinet 2 LV keys, Cabinet 3 lockout boxes, and Cabinet 4 the red box lock key while that box is in
use. Each AP and SAP signs for their own copy of the Cabinet 4 key. It is theirs and they must guard it. The CP's green lock goes on as the document
is issued, as part of the same process.

## Lock colours

| Lock | Colour | Numbers |
| --- | --- | --- |
| HV safety locks, every isolation point and earth switch | Blue | H-001 to H-238 |
| LV safety locks | Yellow | L-001 to L-138 |
| Lockout box locks, same number as the box | Red | LB01 to LB50 |
| CP personal locks | Green | CP01 to CP50 |

## HV network (blue locks)

Two drawings, built from the installed gear:

- **HV ring main** (`hv-ring.svg`): UMS01 and UMS02, 10 VCBs each (2 MCB incomers, 5 FCBs to the colo rings, plus
  the rest), and the five colo rings. Each colo has 4 cells, each cell a UPM with MCS1, MCS2 and a VCB to its own
  XFM01. Colo 1 has an extra Admin UPM.
- **HV XFM02 network** (`hv-xfm02.svg`): UMS03 (supply from UMS02, 5 FCBs to UMS11 to UMS14), and UMS11 to UMS14, each
  with 5 FCBs to the XFM02 in its cell of every colo. The second feeder from UMS02 loops in and out of UMS11, UMS12
  and UMS13 and ends at UMS14.

Every circuit breaker and switch has an isolation lock and an earth switch lock (the bus section has no earth switch).
H-001 to H-112 are the seven UMS boards; H-113 to H-238 are the 21 UPMs, in colo and cell order.

## Key tracker menus

On the key tracker, the Equipment menu breaks down into:
- **HV · main substations (UMS)** → substation → switch
- **HV · UPMs by colo and cell** → colo → cell → MCS1, MCS2 or VCB
- **LV** → drawing → plant

## Safety documents

- Permits are split into **HV PTW** (`hvptw.html`, blue HV locks only) and **LV PTW** (`lvptw.html`, yellow LV locks only).
  SFTs can be HV, LV or both. `ptw.html` lets you choose between the two permit registers.
- Points of isolation are picked by tapping lock numbers on the drawing.
- The issuing AP comes from the AP register; only HV-authorised APs can issue an HV PTW.
- The CP and working party come from CP1 to CP50. A CP whose green lock is already on a box cannot be chosen.
- **Cancelling:** an AP from the AP register ticks each check. The keys then return to their hooks, the
  lockout box and its red lock are freed, and every green CP lock is released.
- The home page shows live documents past their expiry, with a register on `expired.html`.

## People

- **AP register** (`ap.html`): name, role, authorised for, voltage levels, company, phone, email, ID06,
  authorised by, authorisation date, expiry, status, notes. The four rows are placeholders until the site AP list
  is loaded; edit `AP_LIST` in `app.js`.
- **CP register** (`cp.html`): CP1 to CP50, green locks CP01 to CP50. Contact details are blank until added in
  `CP_LIST` in `app.js`.

## Data

New documents and cancellations are saved in that phone's or computer's browser only. A shared register for the
whole AP office needs an online database behind the site. Example records are for testing and must be replaced
with verified site records before operational use.

## Version 12

- One header on every page, fixed at the top over the page photography. The Powertec logo in the header and footer returns to the home page.
- System procedure rewritten as a procedure document: contents, "Carried out by", numbered steps, system record and hold point for each section.
- Trackers and registers open with a search form. Enter at least one detail (name, company, lock, box or document number) or choose List all.
- New back office page, `staff.html`, holds staff credentials (ID06, authorisations, training, contact details). CP and AP records show working details only.
- Labels, buttons and headline numbers reduced; numbered boxes removed; data hall photography added (`dc-*.jpg`, `dc-lines.svg`).
- Version 12.1: header bar removed; Powertec mark only (not on the home page) with a fixed menu button; compact status filters and summaries.
- Video 1: the spoken phrase "New starter induction" removed from the opening.

## Version 14 · Controllink by Powertec
- Sign-in by person and PIN (demo PIN 1234). SAP: full access. AP: prepares documents, reviews requests, records clearance; cannot issue or cancel a PTW or SFT; an AP marked LOA authorised can issue and cancel an LOA. Requester: sees everything, raises requests only. Not security: live use needs server-side accounts.
- Electronic HV PTW, LV PTW, SFT and LOA: section of apparatus made safe (written by the SAP), points of isolation and circuit main earths chosen on the drawings with lock and lockout box, additional precautions list the SAP can add to, task duration, issue with Control Engineer authority and rule checks, receipt, clearance, cancellation, suspension and transfer, all with electronic signatures. Printable on A4 (print.html).
- Isolation and energisation requests: raised by the requester, reviewed by the AP office, approved by the Lead SAP or Control Engineer (added to the draft programme), recorded as carried out by an SAP. Registers for both.
- Additional precautions register, site safety rules page (clause numbers editable by an SAP), first aid page.
