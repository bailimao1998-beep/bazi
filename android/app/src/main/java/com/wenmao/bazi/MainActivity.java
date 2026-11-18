package com.wenmao.bazi;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.SharedPreferences;
import android.content.pm.ApplicationInfo;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.webkit.ConsoleMessage;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.Collections;
import java.util.Locale;
import java.util.UUID;

/** 独立安卓壳：页面与规则来自 APK，仅 AI 请求需要网络。 */
public final class MainActivity extends Activity {
    private static final String LOCAL_HOST = "appassets.androidplatform.net";
    private static final String START_URL = "https://" + LOCAL_HOST + "/index.html";
    private WebView webView;

    @Override
    public void onCreate(Bundle state) {
        super.onCreate(state);
        FrameLayout container = new FrameLayout(this);
        container.setBackgroundColor(Color.rgb(244, 241, 234));
        setContentView(container);
        // Android 15 的边到边布局下避开状态栏、导航栏和软键盘。
        container.setOnApplyWindowInsetsListener((view, insets) -> {
            view.setPadding(insets.getSystemWindowInsetLeft(), insets.getSystemWindowInsetTop(),
                    insets.getSystemWindowInsetRight(), insets.getSystemWindowInsetBottom());
            return insets.consumeSystemWindowInsets();
        });
        container.requestApplyInsets();

        webView = new WebView(this);
        webView.setBackgroundColor(Color.rgb(244, 241, 234));
        container.addView(webView, new FrameLayout.LayoutParams(-1, -1));
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        settings.setSupportMultipleWindows(false);
        settings.setMediaPlaybackRequiresUserGesture(true);
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        boolean debuggable = (getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0;
        WebView.setWebContentsDebuggingEnabled(debuggable);
        // 仅加载自带页面；不导航到第三方网页，不向第三方页面暴露此桥。
        webView.addJavascriptInterface(new DeviceBridge(), "baziMachine");
        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage message) {
                if (debuggable) android.util.Log.d("WenmaoWeb", message.message() + " @ " + message.lineNumber());
                return true;
            }
        });
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (!LOCAL_HOST.equals(uri.getHost())) return null;
                if (!"https".equals(uri.getScheme()) || !"GET".equals(request.getMethod())) return emptyResponse(403);
                String assetPath = uri.getPath();
                if (assetPath == null || assetPath.contains("..") || assetPath.contains("\\")) return emptyResponse(403);
                if ("/".equals(assetPath)) assetPath = "/index.html";
                try {
                    InputStream stream = getAssets().open("public" + assetPath);
                    String type = mimeType(assetPath);
                    return new WebResourceResponse(type, type.startsWith("image/") ? null : "UTF-8",
                            200, "OK", Collections.singletonMap("Cache-Control", "no-store"), stream);
                } catch (IOException ignored) {
                    return emptyResponse(404);
                }
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                // 所有主页面都留在 APK 内；远程 AI 的 fetch 不经过此导航回调。
                return !"https".equals(uri.getScheme()) || !LOCAL_HOST.equals(uri.getHost());
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, android.webkit.WebResourceError error) {
                if (request.isForMainFrame()) showLoadError();
            }

            @Override
            public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                ((FrameLayout) view.getParent()).removeView(view);
                view.destroy();
                webView = null;
                showLoadError();
                return true;
            }
        });
        webView.loadUrl(START_URL);
    }

    private static String mimeType(String name) {
        if (name.endsWith(".js")) return "text/javascript";
        if (name.endsWith(".css")) return "text/css";
        if (name.endsWith(".json")) return "application/json";
        if (name.endsWith(".png")) return "image/png";
        return "text/html";
    }

    private static WebResourceResponse emptyResponse(int status) {
        return new WebResourceResponse("text/plain", "UTF-8", status, status == 404 ? "Not Found" : "Forbidden",
                Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
    }

    private void showLoadError() {
        runOnUiThread(() -> new AlertDialog.Builder(this).setTitle("页面暂未打开")
                .setMessage("请重新打开问猫后重试。如果仍无法打开，请更新手机的 Android 系统 WebView 或 Chrome。")
                .setPositiveButton("重新打开", (dialog, which) -> recreate())
                .setNegativeButton("关闭", (dialog, which) -> finish()).show());
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (webView == null) { super.onBackPressed(); return; }
        webView.evaluateJavascript("(() => {"
                + "const popup = document.querySelector('.natal-evidence-popup-close');"
                + "if (popup) { popup.click(); return true; }"
                + "const assist = document.querySelector('.floating-assist-drawer:not([hidden]) [data-assist-close]');"
                + "if (assist) { assist.click(); return true; }"
                + "const chat = document.querySelector('#aiChatDrawer:not([hidden])');"
                + "if (chat) { document.querySelector('#aiChatClose').click(); return true; }"
                + "const key = document.querySelector('#aiKeyPanel:not([hidden])');"
                + "if (key) { document.querySelector('#aiKeyClose').click(); return true; }"
                + "return false; })()", handled -> {
                    if (!"true".equals(handled)) finish();
                });
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.removeJavascriptInterface("baziMachine");
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }

    public final class DeviceBridge {
        private final String installationCode;

        DeviceBridge() {
            SharedPreferences preferences = getSharedPreferences("wenmao-installation", MODE_PRIVATE);
            String saved = preferences.getString("code", null);
            if (saved == null) {
                String value = UUID.randomUUID().toString().replace("-", "").substring(0, 16).toUpperCase(Locale.ROOT);
                saved = value.substring(0, 4) + "-" + value.substring(4, 8) + "-" + value.substring(8, 12) + "-" + value.substring(12, 16);
                preferences.edit().putString("code", saved).apply();
            }
            installationCode = saved;
        }

        @JavascriptInterface
        public String getMachineCode() { return installationCode; }

        @JavascriptInterface
        public String getPlatform() { return "android"; }

        @JavascriptInterface
        public boolean copyText(String text) {
            if (text == null || text.length() > 200000) return false;
            runOnUiThread(() -> {
                ClipboardManager clipboard = (ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
                clipboard.setPrimaryClip(ClipData.newPlainText("问猫", text));
            });
            return true;
        }
    }
}
