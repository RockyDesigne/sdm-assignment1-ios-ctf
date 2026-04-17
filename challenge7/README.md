# Challenge 7: [mobile ctf]

## Video Demonstration
[Link to Unlisted Video](https://youtu.be/srLzyOSqKLM)

## Steps Taken
1. **Static Cryptographic Analysis:** Loaded the Headbook v2.0 binary into Ghidra to analyze the `LoginViewController` logic. Identified the cryptographic engine located in the `AppDelegate` (specifically the `encryptText:` and `decryptText:` methods).
2. **Reverse-Engineering the Cipher:** Analyzed the decompiled C-pseudocode and determined the app was using Apple's native `CommonCrypto` library (`_CCCrypt`) to perform AES-256 decryption. 
3. **Key and Payload Extraction:** Discovered the AES master key was being fetched dynamically from the `Info.plist` file (`enc_key`). Extracted the obfuscated Base64 payload from the application's memory strings.
4. **Dynamic Cryptographic Hijacking:** Instead of manually recreating the AES decryption offline, authored a custom Frida payload (`force_decrypt.js`) to hijack the live application thread.
5. **Native Method Invocation:** Used Frida to grab the global `UIApplication` delegate and forcibly passed the extracted Base64 string into the app's native `decryptText:` method. 
6. **Flag Capture:** The application blindly decrypted the payload for us, printing the 7th and final plaintext flag directly to the terminal.

---

## Security Concept: Cryptographic Hijacking and Native API Invocation

As security researchers, this challenge demonstrates the absolute pinnacle of client-side compromise: weaponizing an application's own security mechanisms against itself.

### What is happening here?
The developer attempted to protect the flag by encrypting it with AES-256, a military-grade cryptographic standard. However, because the application needs to decrypt the flag at runtime to verify it, the decryption logic (`decryptText:`) and the decryption key (stored in `Info.plist`) both had to be shipped with the app. Rather than attacking the math of AES-256, we used dynamic instrumentation (Frida) to simply ask the app to decrypt the data for us.

### Why is it a prime target for security researchers?
There is a fundamental law in mobile application security: **If the app can decrypt it, the attacker can decrypt it.** Developers frequently make the mistake of relying on strong cryptography to protect data on the client side, forgetting that the attacker controls the execution environment. 

In real-world penetration testing, we use this exact technique (Cryptographic API Hooking) to bypass complex security measures:
* **Stealing API Tokens:** Hooking the exact function a banking app uses to decrypt its OAuth tokens before sending them to the server.
* **Bypassing DRM:** Forcing media applications to hand over the decrypted video stream right after the DRM module processes it.
* **Defeating Custom Obfuscation:** Ignoring complex, custom-written obfuscation algorithms by simply hooking the method that returns the final, clean string.

This challenge proves that cryptography is completely useless if the keys and the engine are left in an untrusted environment. It perfectly illustrates why sensitive cryptographic operations should always happen on the backend server, never on the client's device.