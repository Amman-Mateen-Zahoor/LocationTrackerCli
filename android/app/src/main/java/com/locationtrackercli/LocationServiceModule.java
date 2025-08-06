package com.locationtrackercli;

import android.content.Intent;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

import com.facebook.react.modules.core.DeviceEventManagerModule;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.bridge.Arguments;

public class LocationServiceModule extends ReactContextBaseJavaModule {
    private static LocationServiceModule instance;
    private final ReactApplicationContext reactContext;

    public LocationServiceModule(ReactApplicationContext reactContext) {
        super(reactContext);
        this.reactContext = reactContext;
        instance = this; // Store singleton instance
    }

    public static LocationServiceModule getInstance() {
        return instance;
    }

    @Override
    public String getName() {
        return "LocationServiceModule"; // This name is used in JS
    }

    @ReactMethod
    public void startService() {
        Intent serviceIntent = new Intent(reactContext, LocationService.class);
        reactContext.startForegroundService(serviceIntent);
    }

    @ReactMethod
    public void stopService() {
        Intent serviceIntent = new Intent(reactContext, LocationService.class);
        reactContext.stopService(serviceIntent);
    }

    // Make this public so LocationService can call it
    public void sendLocationEvent(double latitude, double longitude) {
        WritableMap params = Arguments.createMap();
        params.putDouble("latitude", latitude);
        params.putDouble("longitude", longitude);

        if (reactContext.hasActiveCatalystInstance()) {
            reactContext
                .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
                .emit("locationUpdated", params);
        }
    }
}
