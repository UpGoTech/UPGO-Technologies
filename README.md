# UPGO Technologies

Website for UPGO Technologies, a design and development studio. The site presents web design, UI/UX, branding, print, and digital marketing work, along with projects, reviews, and contact pages.

Live site: [upgotech.in](https://www.upgotech.in)


Deploy (GitHub Actions → cPanel)
Pushes to main upload the site to cPanel hosting for upgotech.in via FTP/FTPS.

1. Create an FTP account in cPanel
    1. Log in to cPanel for upgotech.in.
    2. Open FTP Accounts and create a dedicated deploy user (or use the main account).
    3. Note the FTP server host (often ftp.upgotech.in or the server hostname/IP).
    4. Confirm the document root for the domain (usually /public_html/ for the primary domain).
2. Add GitHub repository secrets
In the GitHub repo: Settings → Secrets and variables → Actions → New repository secret

Secret	            Example	                            Required
FTP_SERVER          ftp.upgotech.in or server IP        Yes
FTP_USERNAME        cPanel FTP username                 Yes
FTP_PASSWORD        FTP password                        Yes

The workflow deploys to /public_html/ over FTPS. If the host needs plain FTP or a different folder, edit .github/workflows/deploy.yml (protocol / server-dir).

3. Deploy
Push to main, or run Actions → Deploy to cPanel → Run workflow.

The workflow uploads the HTML pages, style.css, script.js, and assets/. It skips .git, .github, and README.md.


