if (ObjC.available) {
    // 1. Paste the FULL Base64 string from Ghidra here!
    // Do not include the "Good thing this flag is encrypted: " text.
    var encryptedBase64 = "Ov630qDn5AbOWX4JIUUeurVdgNdsjqiaM8ywYCT2Yj1eiMcT/MEPJJ5W9icdC5qb"; 

    console.log("[*] Hijacking the main application thread...");
    
    // We must run UI/AppDelegate interactions on the main thread
    ObjC.schedule(ObjC.mainQueue, function() {
        
        // 2. Grab the global App Delegate
        var app = ObjC.classes.UIApplication.sharedApplication();
        var delegate = app.delegate();
        
        if (delegate) {
            console.log("[+] Found AppDelegate in memory!");
            console.log("[*] Feeding the payload into decryptText: ...");
            
            // 3. Convert our raw JS string into an Objective-C NSString
            var payload = ObjC.classes.NSString.stringWithString_(encryptedBase64);
            
            try {
                // 4. Pull the trigger on the app's own decryption method
                var decrypted = delegate.decryptText_(payload);
                
                console.log("\n========================================");
                console.log("🎯 DECRYPTED FLAG: " + decrypted.toString());
                console.log("========================================\n");
                
            } catch (err) {
                console.log("[-] Decryption failed. Error: " + err);
                console.log("[-] Did you copy the FULL Base64 string from Ghidra?");
            }
        } else {
            console.log("[-] Could not locate the AppDelegate.");
        }
    });
} else {
    console.log("[-] Objective-C runtime not loaded.");
}