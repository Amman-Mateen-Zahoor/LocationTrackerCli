package com.locationtrackerapp;

import android.content.Intent;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.locationtrackercli.LocationService;


public class ExampleModule extends ReactContextBaseJavaModule {
    public ExampleModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @Override
    public String getName() {
        return "ExampleModule";
    }
    @ReactMethod
public void startService() {
    Intent serviceIntent = new Intent(getReactApplicationContext(), LocationService.class);
    getReactApplicationContext().startService(serviceIntent);
}

@ReactMethod
public void stopService() {
    Intent serviceIntent = new Intent(getReactApplicationContext(), LocationService.class);
    getReactApplicationContext().stopService(serviceIntent);
}

}

