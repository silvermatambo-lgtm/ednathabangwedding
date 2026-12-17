# Edna & Thabang — The Lebethe Wedding

A rebrand of the UltraMax 7 Pro Premium v7.2 static starter for a digital wedding magazine. Retains the template's PWA/install architecture, carousel concept, responsive mobile navigation and motion while replacing business-specific demo sections with editorial wedding layouts.

## Run
Serve this directory with any static server (for instance `python -m http.server 8000`). Deploy as a static project on Vercel. No build step or external dependencies.

## Album
Ten distinct full-resolution JPEG assets are extracted directly from the supplied magazine PDF (its cover and first chapter reuse one image). No added stock images; downloads are the embedded JPEGs, not page screenshots. The original photographer files may exceed PDF resolution. Chapter titles follow the source magazine.

Each photo has a deep link `/?photo=01` through `/?photo=10`, download link, WhatsApp and Facebook sharing links, and native file sharing where supported (with link-copy fallback). Add further photos by adding files to photos/, updating the chapters array, and incrementing the service worker cache version and asset list. The public link is not password-protected; search-engine indexing is discouraged.
