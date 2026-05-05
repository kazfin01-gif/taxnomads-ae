# 1. Create project & install
npx create-next-app@latest taxnomads-ae --empty
cd taxnomads-ae
npm install react-globe.gl three

# 2. Add all files above
# 3. Run locally
npm run dev  # visit [localhost](http://localhost:3000)

# 4. Commit & push
git init
git add .
git commit -m "Initial TaxNomads.ae build"
git branch -M main
git remote add origin [github.com](https://github.com/)<username>/taxnomads-ae.git
git push -u origin main

# 5. Deploy
vercel
