# Deploying VistaList to Hostinger

This guide provides step-by-step instructions for deploying your Angular application to a Hostinger shared hosting environment. The process involves building the application locally and then uploading the static files to your server.

## Prerequisites

- A Hostinger account with a hosting plan.
- Access to your Hostinger control panel (hPanel).
- Node.js and npm installed on your local machine to build the project.

---

## Deployment Steps

### Step 1: Build the Angular Application for Production

First, you need to create a production-ready build of your application. This command will compile your code, optimize it for performance, and place the output in the `dist/browser` directory.

1.  Open your terminal in the project's root directory.
2.  Run the build command:
    ```bash
    npm run build
    ```
3.  Once the build is complete, you will find all the necessary static files (`index.html`, `*.js`, `*.css`, etc.) inside the `dist/browser` folder.

### Step 2: Access Hostinger File Manager

You can upload your files using either the web-based File Manager or an FTP client like FileZilla. The File Manager is often the quickest method for simple uploads.

1.  Log in to your Hostinger hPanel.
2.  Navigate to the **Dashboard** for your hosting plan.
3.  Find and open the **File Manager**.

### Step 3: Upload Your Application Files

You need to upload the *contents* of the `dist/browser` folder to the root directory of your website, which is typically `public_html`.

1.  In the File Manager, navigate to the `public_html` directory. This is where your website's files are served from.
    *   **Important**: If you have any existing files like `index.html` or `default.php` from a default Hostinger setup, you can safely delete them or back them up.

2.  From your local machine, open the `dist/browser` folder.

3.  Select all the files and folders inside `dist/browser` (NOT the `browser` folder itself) and drag-and-drop them directly into the `public_html` directory in the Hostinger File Manager.

    Alternatively, you can use the "Upload Files" button in the File Manager to upload a `.zip` archive of the contents and then extract it on the server.
    -   **Zip Method**:
        -   On your local machine, zip the *contents* of `dist/browser`.
        -   In File Manager, click "Upload Files" and select your zip file.
        -   Once uploaded, right-click the zip file and select "Extract". Set the extraction destination to `public_html`.

### Step 4: Configure for Single Page Application (SPA) Routing

Angular uses client-side routing. This means if a user directly visits `yourdomain.com/list` or refreshes that page, the server will look for a file or directory named `list`, which doesn't exist, resulting in a 404 error.

To fix this, you need to configure the server to redirect all requests to `index.html`.

1.  In the `public_html` directory, ensure you have a file named `.htaccess`. If it doesn't exist, create it.
2.  Add the following code to your `.htaccess` file:

    ```apache
    <IfModule mod_rewrite.c>
      RewriteEngine On
      # -- REDIRECT TRAILING SLASHES -
      RewriteRule ^(.*)/$ /$1 [L,R=301]
      # -- MAIN RULE --
      RewriteCond %{REQUEST_FILENAME} !-f
      RewriteCond %{REQUEST_FILENAME} !-d
      RewriteRule .* index.html [L]
    </IfModule>
    ```
    This configuration tells the Apache server (used by Hostinger) that if a requested file or directory is not found, it should serve `index.html` instead. Angular's router will then handle the request and display the correct component.

### Step 5: Verify Your Deployment

Open your domain in a web browser (e.g., `https://yourdomain.com`). Your VistaList application should load correctly.

Congratulations, you have successfully deployed your Angular application to Hostinger!
