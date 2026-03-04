const https = require('https');

const imageLinks = [
    "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&q=80",
    "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600&q=80",
    "https://images.unsplash.com/photo-1579954115545-a95591f28bee?w=600&q=80",
    "https://images.unsplash.com/photo-1461023235457-36653696515b?w=600&q=80",
    "https://images.unsplash.com/photo-1523472721958-978152f4d69b?w=600&q=80",
    "https://images.unsplash.com/photo-1546173159-315724a9f690?w=600&q=80",
    "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&q=80",
    "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80",
    "https://images.unsplash.com/photo-15158231492d6-05652936384a?w=600&q=80",
    "https://images.unsplash.com/photo-1587883012610-e3df17d41270?w=600&q=80",
    "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80",
    "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?w=600&q=80",
    "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80",
    "https://images.unsplash.com/photo-1528498033373-3c6c08e93d79?w=600&q=80",
    "https://images.unsplash.com/photo-1543362906-acfc16c67564?w=600&q=80",
    "https://images.unsplash.com/photo-1568909344668-6f14a07b56a0?w=600&q=80"
];

imageLinks.forEach(url => {
    https.get(url, (res) => {
        console.log(`${url}: ${res.statusCode}`);
    }).on('error', (e) => {
        console.error(`${url}: ${e.message}`);
    });
});
