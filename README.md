# Resource Portfolio · ENED 2200 (Fall 2026)

Mia Darr's Resource Portfolio for **ENED 2200: Exploring Children's Literature** at Vanderbilt University.

## How to update the site

Almost everything you need to edit is in **`assets/data.js`**:

| What | Where in `data.js` |
|---|---|
| Date of submission | `submitted` |
| LDG group member names | `ldgGroup: ["Name", "Name"]` |
| Notes for each novel | `novels[...].notes: ["paragraph one", "paragraph two"]` |
| Quiz / class notes | `optional[...].text` and `.link` |
| LE B reflection | `leB.title`, `leB.text` (separate paragraphs with a blank line) |
| Poem / trailer videos | `leD.video`, `leE.video` (YouTube or Google Drive link) |
| Picture book | `pictureBook.title`, `.blurb`, `.link` (PDF, YouTube, or Drive), `.cover` |
| Book study | `bookStudy.topic`, `.group`, `.slides`, `.handout`, `.books` |
| Footer AI note | `aiNote` (set to `""` to remove) |

Any field left empty shows a "coming soon" card on the site.

Reading records, LDG questions, and Learning Experience text live in `assets/content.js`.

You can edit files right on GitHub (open the file, click the pencil icon, then **Commit changes**). The live site updates within about a minute.
