ObjC.choose(ObjC.classes.LoginViewController, {
    onMatch: function(instance) {
        console.log("[*] Found LoginViewController in memory at: " + instance);
        var forcedReturn = instance.returnNotAFlag();
        console.log("[+] FORCED RETURN VALUE: " + forcedReturn.toString());
    },
    onComplete: function() {
        console.log("[*] Memory scan complete.");
    }
});