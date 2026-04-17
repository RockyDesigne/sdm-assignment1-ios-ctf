# Challenge 1: [mobile ctf]

## Video Demonstration
[Link to Unlisted Video](https://youtu.be/iAGpEs77cBs)

## Steps Taken
1. **Static Analysis setup:** Uploaded the target `.ipa` file into the Mobile Security Framework (MobSF) to perform an automated static analysis and extract the application's file system.
2. **Configuration Inspection:** Navigated to the extracted files and opened `Info.plist`, which acts as the primary configuration manifest for the iOS application.
3. **Flag Extraction:** Inspected the raw property list contents. Located the hardcoded CTF flag sitting in plain text at the bottom of the file.
4. **Verification:** Submitted and validated the extracted flag on the CTF platform.

---

## Security Concept: The Significance of `Info.plist`

As security researchers, the `Info.plist` (Information Property List) is almost always our very first stop during the static analysis phase of a mobile penetration test. 

### What is it?
It is a mandatory XML file that tells the iOS operating system how to handle the app. It dictates everything from the app's display name and bundle identifier to the hardware permissions it requests (like camera or location access) and the custom URL schemes it registers.

### Why is it a prime target for security researchers?
Because it acts as a global dictionary for the application, developers frequently (and improperly) use it as a convenient place to store sensitive, non-executable data. In real-world bug bounty hunting and penetration testing, we regularly find critical data leaks inside this file, including:
* **Hardcoded Secrets:** Third-party API keys (AWS, Google Maps, Firebase) or client secrets.
* **Internal Infrastructure:** Staging, QA, or internal developer server URLs.
* **Feature Flags:** Hidden toggles meant only for internal testers that can unlock premium features or debug menus.
* **Security Downgrades:** App Transport Security (ATS) misconfigurations, such as globally allowing unencrypted HTTP traffic (`NSAllowsArbitraryLoads`).
