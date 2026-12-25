# Nexzon Technologies

## Live website

**[Open the Nexzon Technologies website](https://nexzontechnologies-source.github.io/Nexzon-Technologies/)**

The repository's root page forwards to the website files in `nexzontech/nexzontech-main/nexzontech/`, so GitHub Pages can serve the site from the repository root.

The website sends project enquiries to the Supabase database through the Node.js backend. The browser never receives the Supabase secret key. Admin dashboard and inquiry API access require the admin password/session; trusted server-side clients can optionally use `ADMIN_API_KEY`.

## Configure inquiry storage

The Supabase project URL is prefilled in `.env.example`; its secret-key value is a placeholder and must be set privately in Render.

1. In the Supabase dashboard for project `kumgthflgivumasgsvao`, open **SQL Editor**, create a query, paste the contents of [`supabase/schema.sql`](supabase/schema.sql), and run it. This creates the table and keeps public reads and writes disabled.
2. Deploy the API using the repository's `render.yaml` Blueprint. GitHub Pages serves the public website; Render runs the Node.js API because GitHub Pages cannot run `server.js`. The public form sends inquiries to the Render API.
3. When Render asks for environment values, set `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, and `ADMIN_PASSWORD`. Create the Supabase secret key in **Project Settings → API Keys** and enter it directly in Render's secret settings. Do not put it in website JavaScript, Git, or chat. Choose a strong admin password. Keep `FRONTEND_ORIGIN` set to `https://nexzontechnologies-source.github.io`.
4. Run the SQL in step 1 before sending a test inquiry. Only the server-side service-role key can read inquiry rows; database row-level security denies public reads. Sign in at `https://nexzontechnologies-inquiries-api.onrender.com/admin/login` with `ADMIN_PASSWORD` to review submissions. If Render assigns a different service URL, update `inquiry-api-base-url` in `nexzontech/index.html` and publish the site again.

For local development, copy `.env.example` to `.env`, set the Supabase secret key and a private `ADMIN_PASSWORD`, then run `npm install` and `npm start`.
