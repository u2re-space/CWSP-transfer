/*
 * Filename: MainActivity.java
 * FullPath: apps/CWSP-reborn/src/backend/java/space/u2re/cwsp/MainActivity.java
 * Change date and time: 12.00.00_21.10.2026
 * Reason for changes: Show the native Android nav bar (transparent, web reserves its inset).
 */

package space.u2re.cwsp;

import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Log;
import android.view.WindowManager;

import androidx.activity.EdgeToEdge;
import androidx.activity.SystemBarStyle;
import androidx.core.splashscreen.SplashScreen;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import com.getcapacitor.BridgeActivity;

import java.util.LinkedHashMap;
import java.util.Map;

import core.Configure;
import core.Service;

/**
 * CWSP Capacitor shell entrypoint (hub SKU).
 *
 * Registers native plugins. Share / PROCESS_TEXT is handled by {@link ShareActivity}.
 * Debug/E2: {@code am start -a space.u2re.cwsp.CONFIGURE --es endpoint …}.
 *
 * INVARIANT: normal MAIN/LAUNCHER launch also starts {@link CwspBridgeService}
 * when {@code bridgeDaemonEnabled} is not explicitly false (default on).
 */
public class MainActivity extends BridgeActivity {
    private static final String TAG = "CwspMain";
    public static final String ACTION_CONFIGURE = "space.u2re.cwsp.CONFIGURE";
    private static final String APP_LINK_PREFS = "cwsp_app_link";
    private static final String APP_LINK_PENDING_KEY = "pending_url";
    private static final String[] CWSP_APP_LINK_HOSTS = new String[] {
            "u2eo.ru",
            "www.u2eo.ru",
            "u2re.space",
            "www.u2re.space",
            "cwsp.u2re.space",
            "www.cwsp.u2re.space",
            "transfer.u2re.space"
    };

    private final Service bridgeService = new Service();

    @Override
    public void onCreate(Bundle savedInstanceState) {
        SplashScreen.installSplashScreen(this);
        registerPlugin(CwsBridgePlugin.class);
        registerPlugin(CwsPlatformPlugin.class);
        try {
            // WHY: targetSdk 36 ignores setNavigationBarColor; Capacitor 8 SystemBars
            // then pads the WebView and paints windowBackground (opaque 3-button slab).
            EdgeToEdge.enable(
                    this,
                    SystemBarStyle.dark(Color.TRANSPARENT),
                    SystemBarStyle.dark(Color.TRANSPARENT));
        } catch (Exception e) {
            Log.w(TAG, "EdgeToEdge.enable failed", e);
        }
        /* WHY: WebView latches display Hz inside super.onCreate. */
        DisplayRefreshUnlock.applyToWindow(this);
        super.onCreate(savedInstanceState);
        hideNativeTitleBar();
        applyTransparentSystemBars();
        handleConfigureIntent(getIntent());
        captureAppLinkIntent(getIntent());
        ensureBridgeDaemonOnLaunch();
        ControlApiServer.syncFromSettings(getApplicationContext());
    }

    /** WHY: AppTheme used to be DarkActionBar — splash/EdgeToEdge can revive a "CWSP" title strip. */
    private void hideNativeTitleBar() {
        try {
            setTitle("");
            androidx.appcompat.app.ActionBar bar = getSupportActionBar();
            if (bar != null) bar.hide();
        } catch (Exception e) {
            Log.w(TAG, "hide title bar failed", e);
        }
    }

    @Override
    public void onStart() {
        super.onStart();
        hideNativeTitleBar();
        applyTransparentSystemBars();
        DisplayRefreshUnlock.applyToWindow(this);
        try {
            if (getBridge() != null && getBridge().getWebView() != null) {
                DisplayRefreshUnlock.applyToWebView(getBridge().getWebView());
            }
        } catch (Exception e) {
            Log.w(TAG, "refresh unlock onStart failed", e);
        }
    }

    /**
     * FIND:navbar
     * WHY: Transfer is a SKU APK — keep the OS 3-button / gesture nav visible so
     * Back / Home / Recents stay reachable. Capacitor 8 + API 35+ used to paint an
     * opaque slab via SystemBars insets; `insetsHandling: disable` + a transparent
     * bar removes it.
     * INVARIANT: the bar is transparent, so the web layer reserves
     * `env(safe-area-inset-bottom)` (minimal-shell `.app-shell` padding).
     */
    private void applyTransparentSystemBars() {
        android.view.Window window = getWindow();
        if (window == null) return;
        try {
            WindowCompat.setDecorFitsSystemWindows(window, false);
            window.addFlags(WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS);
            window.setStatusBarColor(Color.TRANSPARENT);
            window.setNavigationBarColor(Color.TRANSPARENT);
            int chrome = getColor(R.color.colorPrimary);
            window.setBackgroundDrawableResource(R.color.colorPrimary);
            window.getDecorView().setBackgroundColor(chrome);
            try {
                if (getBridge() != null && getBridge().getWebView() != null) {
                    getBridge().getWebView().setBackgroundColor(chrome);
                }
            } catch (Exception ignored) {
                /* bridge not ready until onStart */
            }
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                window.setNavigationBarDividerColor(Color.TRANSPARENT);
            }
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                window.setNavigationBarContrastEnforced(false);
                window.setStatusBarContrastEnforced(false);
            }
            WindowInsetsControllerCompat insets =
                    WindowCompat.getInsetsController(window, window.getDecorView());
            if (insets != null) {
                insets.setAppearanceLightStatusBars(false);
                insets.setAppearanceLightNavigationBars(false);
                if (showsNativeNavBar()) {
                    insets.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_DEFAULT);
                    insets.show(WindowInsetsCompat.Type.navigationBars());
                } else {
                    insets.setSystemBarsBehavior(
                            WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                    insets.hide(WindowInsetsCompat.Type.navigationBars());
                }
            }
        } catch (Exception e) {
            Log.w(TAG, "transparent system bars failed", e);
        }
    }

    /** Sibling SKU APKs show the system nav bar; the launcher hub owns its own chrome. */
    private static boolean showsNativeNavBar() {
        return !BuildConfig.CWSP_LAUNCHER_SKU;
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) applyTransparentSystemBars();
    }

    private void ensureBridgeDaemonOnLaunch() {
        try {
            SharedPreferences prefs = getApplicationContext()
                    .getSharedPreferences("cwsp_configure", MODE_PRIVATE);
            boolean enabled = prefs.getBoolean("bridgeDaemonEnabled", true);
            if (!enabled) {
                Log.i(TAG, "bridge daemon disabled in prefs — skip auto-start");
                return;
            }
            if (CwspBridgeService.isRunning()) {
                CwspBridgeService.requestReconnect(this);
                return;
            }
            bridgeService.start(this);
            Log.i(TAG, "bridge daemon auto-started on launch");
        } catch (Exception e) {
            Log.w(TAG, "bridge auto-start failed", e);
        }
    }

    @Override
    public void onResume() {
        super.onResume();
        applyTransparentSystemBars();
        DisplayRefreshUnlock.applyToWindow(this);
        try {
            if (getBridge() != null && getBridge().getWebView() != null) {
                DisplayRefreshUnlock.applyToWebView(getBridge().getWebView());
            }
        } catch (Exception e) {
            Log.w(TAG, "refresh unlock onResume failed", e);
        }
        try {
            SharedPreferences prefs = getApplicationContext()
                    .getSharedPreferences("cwsp_configure", MODE_PRIVATE);
            if (!prefs.getBoolean("bridgeDaemonEnabled", true)) return;
            if (CwspBridgeService.isRunning() && !CwspBridgeService.isPaused()) {
                if (!CwspBridgeService.isWsOpen()) {
                    Log.i(TAG, "onResume — /ws not open, requestReconnect");
                    CwspBridgeService.requestReconnect(this);
                }
            } else if (!CwspBridgeService.isRunning()) {
                ensureBridgeDaemonOnLaunch();
            }
        } catch (Exception e) {
            Log.w(TAG, "onResume heal failed", e);
        }
        tryHandleFilesIngressIntent(getIntent());
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        handleConfigureIntent(intent);
        captureAppLinkIntent(intent);
        tryHandleFilesIngressIntent(intent);
    }

    private void captureAppLinkIntent(Intent intent) {
        if (intent == null || !Intent.ACTION_VIEW.equals(intent.getAction())) return;
        Uri data = intent.getData();
        if (data == null) return;
        String scheme = data.getScheme() != null
                ? data.getScheme().toLowerCase(java.util.Locale.US)
                : "";
        boolean http = "http".equals(scheme) || "https".equals(scheme);
        boolean knownHost = false;
        if (http) {
            String host = data.getHost();
            if (host != null) {
                String h = host.toLowerCase(java.util.Locale.US);
                for (String known : CWSP_APP_LINK_HOSTS) {
                    if (known.equals(h)) {
                        knownHost = true;
                        break;
                    }
                }
            }
        }
        boolean cwspScheme = scheme.startsWith("space.u2re.")
                || scheme.startsWith("cwsp")
                || scheme.startsWith("web+cwsp");
        if (!knownHost && !cwspScheme) return;
        String url = data.toString();
        if (url == null || url.trim().isEmpty()) return;
        try {
            getApplicationContext()
                    .getSharedPreferences(APP_LINK_PREFS, MODE_PRIVATE)
                    .edit()
                    .putString(APP_LINK_PENDING_KEY, url.trim())
                    .apply();
            CwsBridgePlugin.notifyAppLinkPending();
        } catch (Exception e) {
            Log.w(TAG, "capture app link failed", e);
        }
        try {
            intent.setData(null);
            intent.setAction(Intent.ACTION_MAIN);
        } catch (Exception ignored) {
            /* transient link consumed */
        }
    }

    /** Consume a pending App Link / custom-scheme URL for the Capacitor WebView. */
    public static String consumePendingAppLink(Context ctx) {
        if (ctx == null) return "";
        try {
            SharedPreferences prefs = ctx.getApplicationContext()
                    .getSharedPreferences(APP_LINK_PREFS, Context.MODE_PRIVATE);
            String url = prefs.getString(APP_LINK_PENDING_KEY, "");
            if (url != null && !url.isEmpty()) {
                prefs.edit().remove(APP_LINK_PENDING_KEY).apply();
                return url;
            }
        } catch (Exception e) {
            Log.w(TAG, "consume app link failed", e);
        }
        return "";
    }

    private void tryHandleFilesIngressIntent(Intent intent) {
        if (intent == null) return;
        if (!intent.getBooleanExtra("cwsp_files_ingress", false)
                && !intent.getBooleanExtra(emission.FilesOutgoingNotifier.EXTRA_FILES_INGRESS, false)) {
            return;
        }
        String transferId = intent.getStringExtra("cwsp_files_transfer_id");
        if (transferId == null || transferId.isEmpty()) {
            transferId = intent.getStringExtra(emission.FilesOutgoingNotifier.EXTRA_TRANSFER_ID);
        }
        Log.i(TAG, "files ingress intent transferId=" + transferId + " — requesting drain");
        try {
            CwsBridgePlugin.requestDrainPendingIngress(transferId);
        } catch (Exception e) {
            Log.w(TAG, "requestDrainPendingIngress failed", e);
        }
    }

    private void handleConfigureIntent(Intent intent) {
        if (intent == null) return;
        String action = intent.getAction();
        boolean hasExtras =
                intent.hasExtra("endpoint")
                        || intent.hasExtra("clientId")
                        || intent.hasExtra("token");
        if (!ACTION_CONFIGURE.equals(action) && !hasExtras) return;

        String endpoint = intent.getStringExtra("endpoint");
        String clientId = intent.getStringExtra("clientId");
        String token = intent.getStringExtra("token");
        boolean startBridge = intent.getBooleanExtra("startBridge", true);

        Map<String, Object> cwsp = new LinkedHashMap<>();
        if (endpoint != null && !endpoint.isEmpty()) cwsp.put("endpointUrl", endpoint);
        if (clientId != null && !clientId.isEmpty()) cwsp.put("clientId", clientId);
        if (!cwsp.isEmpty()) {
            Configure.applyFromSettings(getApplicationContext(), cwsp);
        }
        if (token != null && !token.isEmpty()) {
            new SecureTokenStore(getApplicationContext()).setToken(token);
        }
        Log.i(TAG, "CONFIGURE applied endpoint="
                + (endpoint != null) + " clientId=" + (clientId != null)
                + " token=" + (token != null && !token.isEmpty())
                + " startBridge=" + startBridge);

        if (startBridge) {
            try {
                Intent svc = new Intent(this, CwspBridgeService.class);
                svc.setAction("space.u2re.cwsp.RECONNECT");
                if (android.os.Build.VERSION.SDK_INT >= 26) {
                    startForegroundService(svc);
                } else {
                    startService(svc);
                }
            } catch (Exception e) {
                Log.w(TAG, "start bridge failed", e);
            }
        }
    }
}
