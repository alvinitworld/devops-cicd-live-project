# Part 1 – Setup + Annai Tea Shop App (Run on Laptop)

▶️ **Video:** _YouTube link coming soon_ (Tamil, with English audio track)

In this part we secure the AWS account, install the tools, and run our small web app on the laptop.

## 1. Secure your AWS account first (3 steps)
1. **Turn ON MFA** for the root user
2. **Create an IAM user** – don't use root for daily work
3. **Set a Zero-Spend Budget + alert** – get an email before any bill

> We don't use AWS in this part, but you need it ready for Part 4.

## 2. Install the tools
| Tool | Download | Check |
|---|---|---|
| Git | https://git-scm.com/downloads | `git --version` |
| Node.js (LTS) | https://nodejs.org | `node -v` |
| Docker Desktop | https://www.docker.com/products/docker-desktop | `docker --version` |

If all three commands print a version, you're ready. Got an error? Ask in the YouTube comments.

## 3. Build the app
```bash
mkdir annai-tea-shop
cd annai-tea-shop
npm init -y
npm install express
code .
```
Create `app.js` (copy it from this folder), then add the start script:
```bash
npm pkg set scripts.start="node app.js"
npm start
```
Open http://localhost:3000 – you should see the Annai Tea Shop menu.

**Shortcut:** clone this repo and run it directly:
```bash
git clone https://github.com/alvinitworld/devops-cicd-live-project.git
cd devops-cicd-live-project/part-1-setup-app
npm install
npm start
```

## 🧪 Your task
1. Change `SHOP` in `app.js` to **your name** and update the prices
2. Run it on localhost
3. Post a screenshot in the YouTube comments

**Next:** Part 2 – keep our recipe safe with Git & GitHub.
