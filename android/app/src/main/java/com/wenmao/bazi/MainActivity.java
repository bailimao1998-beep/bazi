package com.wenmao.bazi;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ApplicationInfo;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.util.Base64;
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
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.security.KeyStore;
import java.util.Collections;
import java.util.HashSet;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;
import org.json.JSONObject;

/** 独立安卓壳：页面与规则来自 APK，仅 AI 请求需要网络。 */
public final class MainActivity extends Activity {
    private static final String LOCAL_HOST = "appassets.androidplatform.net";
    private static final String START_URL = "https://" + LOCAL_HOST + "/index.html";
    private static final int EXPORT_DOCUMENT = 4101;
    private static final int IMPORT_DOCUMENT = 4102;
    private static final int MAX_PRIVATE_BYTES = 2 * 1024 * 1024;
    private static final String PRIVATE_KEY_ALIAS = "bazi-local-data-v1";
    private WebView webView;
    private boolean documentBusy;
    private byte[] pendingExport;
    private String pendingExportName;
    private volatile String privateStorageError;
    private final Set<String> unreadablePrivateKeys = new HashSet<>();

    @Override
    public void onCreate(Bundle state) {
        super.onCreate(state);
        int productModeId = getResources().getIdentifier("product_mode", "bool", getPackageName());
        boolean productMode = productModeId != 0 && getResources().getBoolean(productModeId);
        int pageBackground = productMode ? Color.rgb(245, 247, 246) : Color.rgb(244, 241, 234);
        if (productMode) {
            getWindow().setStatusBarColor(Color.WHITE);
            getWindow().setNavigationBarColor(Color.WHITE);
        }
        FrameLayout container = new FrameLayout(this);
        container.setBackgroundColor(productMode ? Color.WHITE : pageBackground);
        setContentView(container);
        // Android 15 的边到边布局下避开状态栏、导航栏和软键盘。
        container.setOnApplyWindowInsetsListener((view, insets) -> {
            view.setPadding(insets.getSystemWindowInsetLeft(), insets.getSystemWindowInsetTop(),
                    insets.getSystemWindowInsetRight(), insets.getSystemWindowInsetBottom());
            return insets.consumeSystemWindowInsets();
        });
        container.requestApplyInsets();

        webView = new WebView(this);
        webView.setBackgroundColor(pageBackground);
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
                .setMessage("请重新打开应用后重试。如果仍无法打开，请更新手机的 Android 系统 WebView 或 Chrome。")
                .setPositiveButton("重新打开", (dialog, which) -> recreate())
                .setNegativeButton("关闭", (dialog, which) -> finish()).show());
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (webView == null) { super.onBackPressed(); return; }
        webView.evaluateJavascript("(() => {"
                + "try { if (typeof globalThis.baziProductBack === 'function' && globalThis.baziProductBack() === true) return true; } catch (_) {}"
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

    private static boolean allowedPrivateKey(String key) {
        return key != null && key.length() <= 100 && key.matches("[A-Za-z0-9_.-]+")
                && ((key.startsWith("product.") && key.length() > 8) || "fortune-ai-settings".equals(key));
    }

    private SecretKey privateKey(boolean create) throws Exception {
        KeyStore store = KeyStore.getInstance("AndroidKeyStore");
        store.load(null);
        if (!store.containsAlias(PRIVATE_KEY_ALIAS)) {
            if (!create) throw new IllegalStateException("Missing private data key");
            KeyGenerator generator = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore");
            generator.init(new KeyGenParameterSpec.Builder(PRIVATE_KEY_ALIAS,
                    KeyProperties.PURPOSE_ENCRYPT | KeyProperties.PURPOSE_DECRYPT)
                    .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
                    .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
                    .setKeySize(256)
                    .setRandomizedEncryptionRequired(true)
                    .build());
            generator.generateKey();
        }
        return (SecretKey) store.getKey(PRIVATE_KEY_ALIAS, null);
    }

    private String decryptPrivateValue(String key, String stored) throws Exception {
        String[] parts = stored.split(":", -1);
        if (parts.length != 3 || !"v1".equals(parts[0])) throw new IllegalStateException("Invalid private data format");
        byte[] iv = Base64.decode(parts[1], Base64.NO_WRAP);
        if (iv.length != 12) throw new IllegalStateException("Invalid private data IV");
        Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
        cipher.init(Cipher.DECRYPT_MODE, privateKey(false), new GCMParameterSpec(128, iv));
        cipher.updateAAD(key.getBytes(StandardCharsets.UTF_8));
        byte[] value = cipher.doFinal(Base64.decode(parts[2], Base64.NO_WRAP));
        if (value.length > MAX_PRIVATE_BYTES) throw new IllegalStateException("Private data exceeds limit");
        return new String(value, StandardCharsets.UTF_8);
    }

    private synchronized String readPrivate(String key) {
        privateStorageError = null;
        if (!allowedPrivateKey(key)) { privateStorageError = "invalid_key"; return null; }
        try {
            String value = getSharedPreferences("bazi-private-v1", MODE_PRIVATE).getString(key, null);
            if (value == null) return null;
            String text = decryptPrivateValue(key, value);
            unreadablePrivateKeys.remove(key);
            return text;
        } catch (Exception ignored) {
            unreadablePrivateKeys.add(key);
            privateStorageError = "decrypt_failed";
            return null;
        }
    }

    private synchronized boolean writePrivate(String key, String text) {
        privateStorageError = null;
        if (!allowedPrivateKey(key) || text == null) { privateStorageError = "invalid_input"; return false; }
        byte[] bytes = text.getBytes(StandardCharsets.UTF_8);
        if (bytes.length > MAX_PRIVATE_BYTES) { privateStorageError = "value_too_large"; return false; }
        SharedPreferences preferences = getSharedPreferences("bazi-private-v1", MODE_PRIVATE);
        try {
            // 无法解密的旧档案保留原样；明确删除后才能创建新档案。
            if (unreadablePrivateKeys.contains(key)) { privateStorageError = "unreadable_value_exists"; return false; }
            String existing = preferences.getString(key, null);
            if (existing != null) {
                try { decryptPrivateValue(key, existing); }
                catch (Exception unreadable) {
                    unreadablePrivateKeys.add(key);
                    privateStorageError = "unreadable_value_exists";
                    return false;
                }
            }
            Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
            cipher.init(Cipher.ENCRYPT_MODE, privateKey(true));
            cipher.updateAAD(key.getBytes(StandardCharsets.UTF_8));
            String encrypted = "v1:" + Base64.encodeToString(cipher.getIV(), Base64.NO_WRAP)
                    + ":" + Base64.encodeToString(cipher.doFinal(bytes), Base64.NO_WRAP);
            boolean saved = preferences.edit().putString(key, encrypted).commit();
            if (!saved) privateStorageError = "write_failed";
            return saved;
        } catch (Exception ignored) {
            privateStorageError = "write_failed";
            return false;
        }
    }

    private synchronized boolean removePrivate(String key) {
        privateStorageError = null;
        if (!allowedPrivateKey(key)) { privateStorageError = "invalid_key"; return false; }
        try {
            boolean removed = getSharedPreferences("bazi-private-v1", MODE_PRIVATE).edit().remove(key).commit();
            if (removed) unreadablePrivateKeys.remove(key);
            else privateStorageError = "remove_failed";
            return removed;
        } catch (Exception ignored) {
            privateStorageError = "remove_failed";
            return false;
        }
    }

    private boolean beginExport(String fileName, String text, String mimeType) {
        if (text == null || !("application/json".equals(mimeType) || "text/plain".equals(mimeType))) return false;
        byte[] bytes = text.getBytes(StandardCharsets.UTF_8);
        if (bytes.length > MAX_PRIVATE_BYTES) return false;
        String name = fileName == null ? "档案导出" : fileName.trim().replaceAll("[\\\\/:*?\"<>|\\p{Cntrl}]", "_");
        if (name.isEmpty()) name = "档案导出";
        if (name.length() > 100) name = name.substring(0, 100);
        String extension = "application/json".equals(mimeType) ? ".json" : ".txt";
        if (!name.toLowerCase(Locale.ROOT).endsWith(extension)) name += extension;
        final String safeName = name;
        synchronized (this) {
            if (documentBusy) return false;
            documentBusy = true;
            pendingExport = bytes;
            pendingExportName = safeName;
        }
        runOnUiThread(() -> {
            try {
                Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType(mimeType);
                intent.putExtra(Intent.EXTRA_TITLE, safeName);
                startActivityForResult(intent, EXPORT_DOCUMENT);
            } catch (Exception ignored) {
                synchronized (MainActivity.this) { documentBusy = false; pendingExport = null; pendingExportName = null; }
                dispatchDocumentEvent("bazi-export-result", false, false, safeName, "无法打开系统保存界面。", null);
            }
        });
        return true;
    }

    private boolean beginImport() {
        synchronized (this) { if (documentBusy) return false; documentBusy = true; }
        runOnUiThread(() -> {
            try {
                Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType("*/*");
                intent.putExtra(Intent.EXTRA_MIME_TYPES, new String[] { "application/json", "text/plain", "application/octet-stream" });
                startActivityForResult(intent, IMPORT_DOCUMENT);
            } catch (Exception ignored) {
                synchronized (MainActivity.this) { documentBusy = false; }
                dispatchDocumentEvent("bazi-import-result", false, false, null, "无法打开系统文件选择界面。", null);
            }
        });
        return true;
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode != EXPORT_DOCUMENT && requestCode != IMPORT_DOCUMENT) return;
        final boolean exporting = requestCode == EXPORT_DOCUMENT;
        final String event = exporting ? "bazi-export-result" : "bazi-import-result";
        final byte[] exportBytes;
        final String fileName;
        synchronized (this) {
            exportBytes = pendingExport;
            fileName = pendingExportName;
            pendingExport = null;
            pendingExportName = null;
        }
        if (resultCode != RESULT_OK || data == null || data.getData() == null) {
            synchronized (this) { documentBusy = false; }
            dispatchDocumentEvent(event, false, true, fileName, null, null);
            return;
        }
        final Uri uri = data.getData();
        new Thread(() -> {
            try {
                String importedText = null;
                if (exporting) {
                    if (exportBytes == null) throw new IOException("Missing export data");
                    try (OutputStream stream = getContentResolver().openOutputStream(uri, "wt")) {
                        if (stream == null) throw new IOException("Missing output stream");
                        stream.write(exportBytes);
                        stream.flush();
                    }
                } else {
                    try (InputStream stream = getContentResolver().openInputStream(uri);
                            ByteArrayOutputStream content = new ByteArrayOutputStream()) {
                        if (stream == null) throw new IOException("Missing input stream");
                        byte[] buffer = new byte[16384];
                        int count;
                        while ((count = stream.read(buffer)) != -1) {
                            if (content.size() + count > MAX_PRIVATE_BYTES) throw new IOException("too_large");
                            content.write(buffer, 0, count);
                        }
                        importedText = new String(content.toByteArray(), StandardCharsets.UTF_8);
                    }
                }
                dispatchDocumentEvent(event, true, false, fileName, null, importedText);
            } catch (Exception error) {
                dispatchDocumentEvent(event, false, false, fileName,
                        "too_large".equals(error.getMessage()) ? "文件超过 2 MiB，请选择较小的备份。" : "文件操作未完成，请重试。", null);
            }
        }, "bazi-document").start();
    }

    private void dispatchDocumentEvent(String event, boolean success, boolean cancelled, String fileName, String error, String text) {
        try {
            JSONObject detail = new JSONObject().put("success", success).put("cancelled", cancelled);
            if (fileName != null) detail.put("fileName", fileName);
            if (error != null) detail.put("error", error);
            final String detailJson = detail.toString();
            runOnUiThread(() -> {
                if (webView == null) { synchronized (MainActivity.this) { documentBusy = false; } return; }
                if (text != null) {
                    webView.evaluateJavascript("window.__baziImportParts = [];", ignored -> appendImportPart(text, 0, event, detailJson));
                } else {
                    synchronized (MainActivity.this) { documentBusy = false; }
                    webView.evaluateJavascript("window.dispatchEvent(new CustomEvent(" + JSONObject.quote(event)
                            + ", {detail:" + detailJson + "}));", null);
                }
            });
        } catch (Exception ignored) { synchronized (MainActivity.this) { documentBusy = false; } }
    }

    private void appendImportPart(String text, int offset, String event, String detailJson) {
        if (webView == null) { synchronized (this) { documentBusy = false; } return; }
        if (offset >= text.length()) {
            synchronized (this) { documentBusy = false; }
            webView.evaluateJavascript("(() => { const detail = " + detailJson
                    + "; detail.text = window.__baziImportParts.join(''); delete window.__baziImportParts;"
                    + "window.dispatchEvent(new CustomEvent(" + JSONObject.quote(event) + ", {detail})); })();", null);
            return;
        }
        int next = Math.min(text.length(), offset + 32768);
        webView.evaluateJavascript("window.__baziImportParts.push(" + JSONObject.quote(text.substring(offset, next)) + ");",
                ignored -> appendImportPart(text, next, event, detailJson));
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
        public String readPrivateValue(String key) { return readPrivate(key); }

        @JavascriptInterface
        public boolean writePrivateValue(String key, String value) { return writePrivate(key, value); }

        @JavascriptInterface
        public boolean removePrivateValue(String key) { return removePrivate(key); }

        @JavascriptInterface
        public String getPrivateStorageError() { return privateStorageError; }

        @JavascriptInterface
        public boolean exportText(String fileName, String text, String mimeType) { return beginExport(fileName, text, mimeType); }

        @JavascriptInterface
        public boolean importText() { return beginImport(); }

        @JavascriptInterface
        public boolean copyText(String text) {
            if (text == null || text.length() > 200000) return false;
            runOnUiThread(() -> {
                ClipboardManager clipboard = (ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
                clipboard.setPrimaryClip(ClipData.newPlainText(getApplicationInfo().loadLabel(getPackageManager()), text));
            });
            return true;
        }
    }
}
