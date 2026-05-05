# 1. Commit the ready files
git init
git add .
git commit -m "Deploy-ready TaxNomads.ae build"

# 2. Login to vercel
npm install -g vercel
vercel login

# 3. Deploy directly (no GitHub required)
vercel --prod
