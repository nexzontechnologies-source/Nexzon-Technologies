# Nexzon Technologies

## Live website

**[Open the Nexzon Technologies website](https://nexzontechnologies-source.github.io/Nexzon-Technologies/)**

The repository's root page forwards to the website files in `nexzontech/nexzontech-main/nexzontech/`, so GitHub Pages can serve the site from the repository root.

The website submits enquiries directly to Supabase with a publishable key and insert-only database permissions. Public visitors cannot read or change inquiry records. The admin reviews submissions in the Supabase dashboard.

## Configure inquiry storage

1. In the Supabase dashboard for project `kumgthflgivumasgsvao`, open **SQL Editor**, create a query, paste the contents of [`supabase/schema.sql`](supabase/schema.sql), and run it. This creates the table and grants the public website insert permission for inquiry fields only; public reads, updates, and deletes remain disabled.
2. To review submissions, sign in to Supabase and open **Table Editor → public.inquiries**. Only Supabase project members can view the saved inquiry records.

The Supabase project URL and publishable key are configured in `nexzontech/index.html`. The publishable key is intended for public websites; never put a Supabase secret key in the website.
