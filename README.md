# ভিডিও ম্যানেজার

GitHub Pages-এ হোস্ট করার জন্য তৈরি। ফাইলগুলো রিপোজিটরির একদম রুটে রাখতে হবে।

## ফাইল
- `index.html` — পুরো অ্যাপ
- `sw.js` — অফলাইন/ক্যাশ (সার্ভিস ওয়ার্কার)
- `manifest.webmanifest`, `icon.svg`, `icon-*.png` — ফোনে ইনস্টলের জন্য
- `.nojekyll` — GitHub-কে ফাইল যেমন আছে তেমন দিতে বলে

## চালু করার নিয়ম
1. নতুন রিপোজিটরি বানাও, সব ফাইল রুটে আপলোড করো (`.nojekyll` সহ)।
2. Settings → Pages → Source: `Deploy from a branch` → Branch: `main` / `/ (root)` → Save।
3. ১–২ মিনিট পর `https://<ইউজারনেম>.github.io/<রিপো-নাম>/` খুলবে।
4. ফোনের Chrome-এ খুলে ⋮ → "Add to Home screen / Install app"।

## আপডেট দেওয়ার সময়
`index.html` বদলালে GitHub-এ replace করো। পুরোনো ভার্সন দেখালে `sw.js`-এর `vm-v36` সংখ্যা বাড়াও।
