# Challenge 5: [mobile ctf]

## Video Demonstration
[Link to Unlisted Video](https://youtu.be/4a6B5shTmbk)

## Steps Taken
1. **Environment Setup:** Launched the target application (Headbook v2.0) via PlayCover on macOS. Utilized the terminal command `frida-ps | grep -i headbook` to locate the exact Process ID (PID) of the active application.
2. **Dynamic Reconnaissance:** Authored a custom Frida JavaScript payload (`recon.js`) to hook into the Objective-C runtime. Injected this script into the live process to dump all available methods associated with the `LoginViewController` class.
3. **Target Identification:** Analyzed the dumped method list and identified a highly suspicious developer function named `- returnNotAFlag`.
4. **Active Memory Invocation:** Dropped into the interactive Frida REPL. Wrote a secondary payload using `ObjC.choose` to scan the application's live memory heap, locate the active instance of `LoginViewController`, and forcibly execute the `returnNotAFlag` method.
5. **Flag Capture:** Bypassed the application's User Interface entirely. The forced execution dumped the 5th flag directly from live memory into the terminal. 

---

## Security Concept: Dynamic Instrumentation and Memory Manipulation

As security researchers, dynamic analysis using instrumentation toolkits like Frida allows us to completely hijack the runtime environment of a compiled application.

### What is happening here?
Instead of just reading the static `.ipa` file, we attached a debugger/instrumentation engine to the app while it was running in the operating system's RAM. We commanded the Objective-C runtime to map out its own classes, found a hidden function, and actively pulled the trigger on that function without ever touching the app's visual interface.

### Why is it a prime target for security researchers?
Developers often suffer from a false sense of security regarding the runtime environment. They assume that a function will only execute if the user physically taps the corresponding button on the screen, or if the correct password is provided first. 

In real-world penetration testing, we use dynamic instrumentation to shatter that assumption by:
* **Bypassing Biometrics:** Hooking the `evaluatePolicy:` methods for FaceID/TouchID and forcing them to return `True` even if the fingerprint fails.
* **Defeating SSL Pinning:** Intercepting the app's network verification functions in memory to force it to trust a malicious proxy certificate.
* **Extracting Runtime Secrets:** Dumping encryption keys or session tokens that only exist temporarily in the device's RAM.

This challenge teaches a critical lesson: **the client environment is fundamentally untrusted.** If the code exists on the device, an attacker with root access or an instrumentation tool can force it to run, completely ignoring the intended application flow.