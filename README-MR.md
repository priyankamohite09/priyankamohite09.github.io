# आपलं तळबीड — Final Website Package

## तयार असलेले भाग
- मराठी / हिंदी / English language switch
- mobile, tablet आणि laptop responsive layout
- इतिहास, व्यक्तिमत्त्वे, स्थळे, फोटो gallery आणि चार video
- SEO metadata, favicon, 404 आणि thank-you page
- keyboard focus आणि reduced-motion support
- Netlify Forms contribution backend
- ऐच्छिक Supabase database schema: `database/supabase-schema.sql`

## जोडलेले media
तुम्ही दिलेले सहा फोटो `images/` मध्ये आणि चार व्हिडिओ `videos/` मध्ये आहेत.
`mandir-art.webp` आणि `ram-art.webp` ही कलात्मक चित्रे आहेत; त्यांना प्रमाणित ऐतिहासिक छायाचित्रे म्हटलेले नाही.

## Backend / Database स्पष्टता
Netlify Forms हा hosted form backend आहे. Netlify वर deploy केल्यानंतर form submissions Netlify dashboard मध्ये साठतात. तो स्वतंत्र relational database नाही.
स्वतंत्र database हवा असल्यास Supabase project तयार करून `database/supabase-schema.sql` चालवा. Project URL आणि anon key मिळाल्यावर integration जोडता येईल. Secret/service-role key browser मध्ये कधीही ठेवू नका.

## Netlify वर deploy
1. ZIP extract करा.
2. Netlify account मध्ये स्वतः login करा.
3. Add new site → Deploy manually / Netlify Drop निवडा.
4. या folder मधील files drag-and-drop करा (index.html root मध्ये असलेला folder).
5. Live URL उघडून mobile आणि desktop वर तपासा.
6. Netlify dashboard → Forms मध्ये submissions पाहा. Form detection enabled ठेवा.
7. Custom domain असल्यास Domain management मधून जोडा.

## अजून मालकाकडून आवश्यक
- अचूक Google Maps pin ची पुष्टी
- ऐतिहासिक दाव्यांसाठी विश्वसनीय संदर्भ
- फोटो/व्हिडिओ captions आणि publication permission
- स्वतंत्र Supabase database जोडण्यासाठी project URL आणि anon key
- अधिकृत contact details (हवे असल्यास)

Local test: `index.html` browser मध्ये उघडा किंवा VS Code Live Server वापरा.
