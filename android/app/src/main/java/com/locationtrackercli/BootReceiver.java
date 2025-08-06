package com.locationtrackerapp;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import com.locationtrackercli.LocationService;

public class BootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        if (Intent.ACTION_BOOT_COMPLETED.equals(intent.getAction())) {
            Intent serviceIntent = new Intent(context, LocationService.class);
            context.startForegroundService(serviceIntent);
        }
    }
}
