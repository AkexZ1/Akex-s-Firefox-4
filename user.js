// Firefox 4 theme – put this file in the PROFILE folder (next to the "chrome" folder).
// Same prefs can be set by hand in about:config.

// Required for userChrome.css to load
user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true);
user_pref("svg.context-properties.content.enabled", true);

// Tabs in the titlebar (needed for the Aero title row), classic density
user_pref("browser.tabs.inTitlebar", 1);
user_pref("browser.uidensity", 0);

// Separate search bar next to the url bar, like Firefox 4
user_pref("browser.search.widget.inNavBar", true);

// Firefox 4 tab widths
user_pref("browser.tabs.tabMinWidth", 100);

// Your AeroFirefox switches (from controls.css / transparency.css)
// aero-travel / custom-stop-reload are the Vista/7 blue orbs + Aero reload icons.
// They are OFF now: back/forward/reload/stop use the real Firefox 4 artwork (ff4/icons.css).
// Set either back to true to get the old AeroFirefox look.
user_pref("AeroFirefox.aero-travel", false);
user_pref("AeroFirefox.custom-stop-reload", false);
user_pref("AeroFirefox.transparency", true);     // set to false if you do NOT use Aero Glass
user_pref("AeroFirefox.text-glow", true);

// Optional opt-outs for the new layer (set to true to disable a feature)
// user_pref("ff4.disable-appbutton", true);
// user_pref("ff4.disable-reload-in-urlbar", true);
