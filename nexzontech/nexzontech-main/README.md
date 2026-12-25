# Nexzon Technologies

## Live website

**[Open the Nexzon Technologies website](https://nexzontechnologies-source.github.io/Nexzon-Technologies/)**

The repository's root page forwards to the website files in `nexzontech/nexzontech-main/nexzontech/`, so GitHub Pages can serve the site from the repository root.

The website submits enquiries directly to Supabase with a publishable key and insert-only database permissions. Public visitors cannot read or change inquiry records. The admin reviews submissions in the Supabase dashboard.

The quote assistant is a local FAQ helper for service information, starting prices, project steps, and inquiry privacy. It does not use an AI service or know every answer; it directs unrelated or unknown questions to the business email. Chat messages stay in the visitor's browser.

## Configure inquiry storage

1. In the Supabase dashboard for project `fgmeoirnkenpqpkeclky`, open **SQL Editor**, create a query, paste the contents of [`supabase/schema.sql`](supabase/schema.sql), and run it. This creates the table and grants the public website insert permission for inquiry fields only; public reads, updates, and deletes remain disabled.
2. To review submissions, sign in to Supabase and open **Table Editor → public.inquiries**. Only Supabase project members can view the saved inquiry records.

The Supabase project URL and publishable key are configured in `nexzontech/index.html`. The publishable key is intended for public websites; never put a Supabase secret key in the website.

The page also applies a Content Security Policy that limits scripts, images, network requests, and embedded objects to the website and required font/database hosts. This reduces some browser-side risks but cannot guarantee that a website is impossible to hack. Apply the SQL schema to the Supabase project after any database permission changes.
