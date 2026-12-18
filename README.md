<h1 align="center">SarkariGuide Pakistan</h1>

<p align="center">Find a public service, prepare your documents, and open the right government website.</p>
<p align="center" dir="rtl" lang="ur">سرکاری خدمات تلاش کریں، ضروری دستاویزات تیار کریں اور متعلقہ سرکاری ویب سائٹ تک پہنچیں۔</p>

<p align="center">
  <a href="#try-it">Try it</a> ·
  <a href="#service-directory">Service directory</a> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="#contributing">Contributing</a>
</p>

![Illustration of Faisal Mosque, Minar-e-Pakistan and Badshahi Mosque](dist/sky.webp)

**SarkariGuide is an independent project.** It has no government affiliation. Confirm fees, eligibility, and required documents with the issuing department before you apply.

## Try it

Suppose you need a domicile certificate for university admission. Which office handles it, and what should you take with you?

1. Choose your province and open **Smart guide**.
2. Type `Mujhe domicile chahiye` or `مجھے ڈومیسائل چاہیے`.
3. Open **Domicile certificate** and review the steps. If the link is marked as a regional example, confirm the process with your district office.
4. Tick the documents you have and bookmark the guide. Return to **Saved** in the same browser to continue.

You can also open **Life journeys** to save a group of guides for studying, starting work, raising a family, or travelling abroad.

## Service directory

| Category | Guides |
| --- | --- |
| Identity & documents | CNIC, child registration (B-Form), family registration certificate |
| Travel & transport | Passport, driving licence |
| Education & career | Need-based scholarships, degree attestation |
| Social support | BISP household eligibility via the official 8171 portal |
| Local services | Domicile certificate |
| Tax & business | Income tax registration (NTN) |
| Public complaints | Complaint guidance and a downloadable letter draft |

### Language and accessibility

Switch between English and Urdu at any time. Urdu uses a right-to-left layout, including the application steps and checklists. Voice search and read-aloud depend on browser support, microphone permission, and available voices.

### Privacy and scope

- **Smart guide** matches keywords against the bundled directory. It can recognize some Roman Urdu phrases. It cannot check application status or decide eligibility.
- **Saved** uses browser storage for bookmarks, checklist progress, region, and language. Clearing site data removes them. They do not sync across devices.
- **Complaint drafts** can be edited and downloaded as text. You submit the complaint yourself through the official channel.
- Keep CNIC numbers, passwords, and verification codes out of search and drafts.

## Run locally

Use Node.js with npm. The build was tested with Node.js 24. Open a terminal in the folder containing `package.json` and run the following commands.

```sh
npm ci
npm run build
npm run check
npx esbuild --servedir=dist --serve=127.0.0.1:8000
```

Open [SarkariGuide on your computer](http://127.0.0.1:8000/). Press **Ctrl+C** to stop the server. After editing the source, run `npm run build` again and refresh the page.

The app runs entirely in the browser. You can run it without a database, API key, or environment file.

## Project structure

| Path | What to edit |
| --- | --- |
| [src/main.jsx](src/main.jsx) | React pages, navigation, search, bookmarks, and voice controls |
| [src/data.js](src/data.js) | Service records, regional sources, categories, and life journeys |
| [src/ur.js](src/ur.js) | Urdu instructions, checklists, and region names |
| [src/style.css](src/style.css) | Typography, responsive layouts, focus styles, and reduced motion |
| [dist/](dist/) | HTML entry point, fonts, illustration, and generated JavaScript and CSS |

**Deployment.** Serve the contents of `dist/` at the website root. Keep the folder intact when rebuilding. The build replaces `app.js` and `app.css`, while the HTML, fonts, and artwork already live there. For a GitHub Pages project subpath, adjust the root-relative asset URLs in the stylesheet first.

## Contributing

For a correction, include the service name, province or district, and an official source link. Leave personal documents and identity numbers out of issues and pull requests.

When changing a guide, keep the English and Urdu entries in the same order. The app pairs translations by position and saves checklist progress by item number.

Before opening a pull request, run `npm run build` and `npm run check`. The check covers JavaScript syntax. Also open the guide in both languages, test a regional link, and refresh after saving a checklist item.
