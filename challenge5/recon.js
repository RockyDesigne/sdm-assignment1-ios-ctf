if (ObjC.available) {
    console.log("[*] Objective-C runtime is ready!");
    
    // We saw this class name in the static analysis
    var targetClass = "LoginViewController"; 
    
    try {
        var methods = ObjC.classes[targetClass].$ownMethods;
        console.log("[+] Found " + targetClass + "! Dumping methods:");
        
        for (var i = 0; i < methods.length; i++) {
            console.log("   -> " + methods[i]);
        }
    } catch (err) {
        console.log("[-] Could not find class: " + targetClass);
        // If it's a Swift app, the name might be mangled (e.g., _TtC8Headbook19LoginViewController)
    }
} else {
    console.log("[-] Objective-C runtime not available. Are we attached to the right process?");
}
