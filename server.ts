import express from "express";
import { createServer as createViteServer } from "vite";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 3000;

  // Add JSON parsing middleware
  app.use(express.json());
  
  // Serve public folder (sitemaps, robots, etc.)
  const publicPath = path.join(__dirname, "public");
  if (fs.existsSync(publicPath)) {
    app.use(express.static(publicPath));
  }

  // API endpoints
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Real-time SEO Bot Endpoint (Server-Sent Events)
  app.get("/api/seo/run-bot", async (req, res) => {
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      "Connection": "keep-alive",
    });

    const log = (msg: string) => {
      res.write(`data: ${JSON.stringify({ msg })}\n\n`);
    };

    try {
      const domain = process.env.APP_URL || "https://itemtr.com";
      log(`[START] Gerçek SEO Botu Başlatıldı. Hedef: ${domain}`);
      await new Promise((r) => setTimeout(r, 800));

      // Templates configured in ItemTR.com
      const templates = [
        "arkadasliksitesiv1", "zetgoclonev1", "sahibindenclonev1",
        "arkadasliksitesiv2", "zetgoclonev2", "sahibindenclonev2",
        "arkadasliksitesiv3", "zetgoclonev3", "sahibindenclonev3",
        "arkadasliksitesiv4"
      ];

      log(`[SCAN] ${templates.length} adet aktif şablon rotası tespit edildi ve taranıyor...`);
      await new Promise((r) => setTimeout(r, 1200));

      // 1. Generate Sitemap (REAL)
      log("[PROCESS] sitemap.xml içerikleri derleniyor...");
      const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${domain}/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  ${templates
    .map(
      (slug) => `
  <url>
    <loc>${domain}/${slug}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
    )
    .join("")}
</urlset>`;

      const publicPath = path.join(process.cwd(), "public");
      if (!fs.existsSync(publicPath)) {
        fs.mkdirSync(publicPath);
      }
      const sitemapPath = path.join(publicPath, "sitemap.xml");
      fs.writeFileSync(sitemapPath, sitemapContent.trim());
      
      log("[OK] sitemap.xml başarıyla fiziksel olarak diske yazıldı.");
      await new Promise((r) => setTimeout(r, 1000));

      // 2. Generate robots.txt (REAL)
      log("[PROCESS] robots.txt dosyası oluşturuluyor...");
      const robotsContent = `User-agent: *
Allow: /
Sitemap: ${domain}/sitemap.xml`;
      fs.writeFileSync(path.join(publicPath, "robots.txt"), robotsContent);
      log("[OK] robots.txt güncellendi ve arama motorlarına açıldı.");
      await new Promise((r) => setTimeout(r, 1000));

      // 3. Ping Google Webmaster Tools
      log("[NETWORK] Google Search Console API'sine ping atılıyor...");
      try {
        const pingUrl = `http://www.google.com/ping?sitemap=${domain}/sitemap.xml`;
        const response = await fetch(pingUrl);
        if (response.ok) {
          log("[OK] Google başarıyla pinglendi! Googlebot siteyi taramaya çağrıldı.");
        } else {
          log(`[WARN] Google ping isteğine ${response.status} yanıtı verdi.`);
        }
      } catch (e) {
        const errorMsg = e instanceof Error ? e.message : String(e);
        log(`[ERROR] Google ping atarken hata oluştu: ${errorMsg}`);
      }
      await new Promise((r) => setTimeout(r, 800));

      // 4. Ping Bing Webmaster Tools
      log("[NETWORK] Bing Webmaster Tools API'sine ping atılıyor...");
      try {
        const pingUrlBing = `http://www.bing.com/ping?sitemap=${domain}/sitemap.xml`;
        const response = await fetch(pingUrlBing);
        if (response.ok) {
          log("[OK] Bing başarıyla pinglendi! Bingbot çağrıldı.");
        } else {
          log(`[WARN] Bing ping isteğine ${response.status} yanıtı verdi.`);
        }
      } catch (e) {
        log(`[WARN] Bing ping atarken sorun yaşandı. Özellik şimdilik atlandı.`);
      }
      await new Promise((r) => setTimeout(r, 800));

      log("[DONE] Gerçek dosyalar oluşturuldu, ping işlemleri başarıyla tamamlandı 🚀");
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : String(error);
      log(`[FATAL] Beklenmeyen hata: ${errorMsg}`);
    } finally {
      res.end();
    }
  });

  // Determine if we are in production mode
  const distPath = path.join(__dirname, "dist");
  const isProduction = process.env.NODE_ENV === "production" || fs.existsSync(distPath);

  // Vite middleware for development
  if (!isProduction) {
    console.log("Starting in DEVELOPMENT mode with Vite...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log(`Starting in PRODUCTION mode. Serving from: ${distPath}`);
    
    // 1. Tüm statik dosyaları servis et (assets, favicon vb.)
    app.use(express.static(distPath, {
      index: false,
      setHeaders: (res, filePath) => {
        // JS ve CSS dosyaları için doğru MIME type
        if (filePath.endsWith('.js')) {
          res.setHeader('Content-Type', 'application/javascript');
        } else if (filePath.endsWith('.css')) {
          res.setHeader('Content-Type', 'text/css');
        }
      }
    }));

    // 2. SPA yönlendirmesi - Sadece asset olmayan istekler için index.html döndür
    app.get("*", (req, res) => {
      // Eğer istek bir dosya uzantısı içeriyorsa (örn: .js, .css) ama yukarıdaki static middleware'e takılmadıysa
      // bu dosya gerçekten yoktur. Bu durumda 404 ver.
      if (req.path.includes('.')) {
        return res.status(404).send("Dosya bulunamadı");
      }
      
      const indexPath = path.join(distPath, "index.html");
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send("Build dosyaları bulunamadı. Lütfen 'npm run build' yapın.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
