package my.mimbar.app;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.IOException;

/** Memaparkan apps Mimbar daripada fail dalam APK. Tiada data dihantar ke mana-mana pelayan. */
public class MainActivity extends Activity {
    // Domain simpanan Android untuk fail tempatan; permintaan ke sini dijawab dari folder assets.
    private static final String HOS = "appassets.androidplatform.net";
    private static final String MULA = "https://" + HOS + "/index.html";
    private WebView web;

    @Override protected void onCreate(Bundle simpanan) {
        super.onCreate(simpanan);
        web = new WebView(this);
        web.setBackgroundColor(getResources().getColor(R.color.latar));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        web.setWebViewClient(new Klien());
        setContentView(web);
        if (simpanan == null || web.restoreState(simpanan) == null) web.loadUrl(MULA);
    }

    @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); web.saveState(b); }

    @Override public void onBackPressed() { if (web.canGoBack()) web.goBack(); else super.onBackPressed(); }

    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }

    private class Klien extends WebViewClient {
        @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (!HOS.equals(u.getHost())) return null;
            String p = u.getPath();
            if (p == null || p.equals("/")) p = "/index.html";
            try {
                return new WebResourceResponse(jenis(p), p.endsWith("2") || p.endsWith(".png") ? null : "utf-8", getAssets().open("www" + p));
            } catch (IOException e) {
                return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", null, new ByteArrayInputStream(new byte[0]));
            }
        }

        // Pautan luar (SC, TradingView, Bursa) dibuka dalam pelayar telefon. API 24+.
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return luar(r.getUrl()); }
        @SuppressWarnings("deprecation")
        @Override public boolean shouldOverrideUrlLoading(WebView v, String url) { return luar(Uri.parse(url)); }
    }

    private boolean luar(Uri u) {
        if (HOS.equals(u.getHost())) return false;
        if ("https".equals(u.getScheme())) {
            try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (ActivityNotFoundException e) { /* tiada pelayar */ }
        }
        return true;
    }

    private static String jenis(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "text/javascript";
        if (p.endsWith(".woff2")) return "font/woff2";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".webmanifest")) return "application/manifest+json";
        return "text/plain";
    }
}
