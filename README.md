# Y React App

A responsive React frontend prepared for AWS Cloud Computing Lab 11. It is designed to be uploaded to GitHub, cloned onto an Amazon Linux 2023 EC2 instance, built on the instance, and served by Nginx.

## Features

- Responsive landing page with mobile navigation
- Home, About, Services, Deployment, and Contact sections
- Deployment workflow and technology overview
- Interactive demo contact form (client-side only; it does not send or store messages)
- No backend or environment variables required
- Vite production build output is configured to use the `build/` folder for the Lab 11 Nginx instructions

## Requirements

- Node.js 22 or a compatible supported Node.js release
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Create the production build

```bash
npm run build
```

The production files are written to:

```text
build/
```

You can preview the production build with:

```bash
npm run preview
```

## Deploy on Amazon Linux 2023 EC2

1. Launch an EC2 instance and allow inbound HTTP (TCP 80) from `0.0.0.0/0` in its Security Group. Allow SSH (TCP 22) only from your own IP, or use EC2 Instance Connect where available.
2. Connect to the instance.
3. Install Node.js 22, npm, Git, and Nginx.
4. Clone this GitHub repository:

   ```bash
   git clone https://github.com/YOUR_USERNAME/y-react-app.git
   cd y-react-app
   ```

5. Install dependencies and build:

   ```bash
   npm install
   npm run build
   ```

6. Confirm that `/home/ec2-user/y-react-app/build/index.html` exists.
7. Configure the Nginx server block to use this directory as its document root:

   ```nginx
   server {
       listen 80;
       server_name _;
       root /home/ec2-user/y-react-app/build;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```

8. Ensure Nginx can traverse the home directory:

   ```bash
   sudo chmod o+x /home/ec2-user
   ```

9. Test and restart Nginx:

   ```bash
   sudo nginx -t
   sudo systemctl enable --now nginx
   sudo systemctl restart nginx
   ```

10. Open `http://YOUR_EC2_PUBLIC_IP` in a browser.

> Note: The contact form is a frontend demonstration only. It displays a local confirmation and does not send email or save data.

## Project structure

```text
y-react-app/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    └── styles.css
```
