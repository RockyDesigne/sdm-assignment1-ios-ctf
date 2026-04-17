# Challenge 3: [mobile ctf]

## Video Demonstration
[Link to Unlisted Video](https://youtu.be/NUWXcKNeuU8)

## Steps Taken
1. **Application Unpacking:** Unzipped the target `.ipa` file and navigated into the extracted `Payload/[AppName].app/` directory.
2. **UI Directory Navigation:** Navigated into the `Base.lproj` directory, which houses the application's base localized User Interface files.
3. **Targeting Compiled Storyboards:** Identified the compiled storyboard directories (ending in `.storyboardc`), which contain the underlying `.nib` files detailing the visual layout.
4. **Extraction:** Ran the `strings` command against the compiled UI files to dump the text of all UI labels, piping the output to `grep` to filter for the flag.
   * *Command used:* `strings Base.lproj/Main.storyboardc/*.nib | grep -i "flag"`
   * *(Note: Apple's native `ibtool` could also be used to decompile the `.nib` back into readable XML).*
5. **Flag Capture:** Located the flag that was hidden within the UI layout and submitted it for validation.

---

## Security Concept: The Flaw of "Invisible" UI Elements

As security researchers, analyzing the application's view hierarchy and UI definitions is a critical step because developers frequently confuse visual invisibility with actual security.

### What is happening here?
iOS applications use Storyboards and NIBs (NextStep Interface Builder files) to define the visual layout of screens, buttons, and text labels. In this challenge, the developer placed the flag directly onto the application's screen but attempted to hide it from the user by altering its visual properties (e.g., setting the opacity/alpha to 0%, moving the X/Y coordinates entirely off-screen, or making the text color identical to the background color). 

### Why is it a prime target for security researchers?
Hiding sensitive data in the View Layer is a textbook example of "security through obscurity." The developer assumed that if the user cannot physically see the text on their iPhone screen, the data is safe. However, the raw `.nib` files bundled inside the `.ipa` contain the plaintext definitions of every single label, button, and text field loaded into the app. 

In real-world penetration testing, we look for hidden UI elements because they often reveal:
* **Hidden Developer Menus:** Buttons that are visually hidden but still clickable, leading to staging environments or administrative panels.
* **Sensitive State Data:** Labels used to temporarily store session tokens, user roles (e.g., `role=admin`), or debug information that the developer meant to hide before production.

This challenge reinforces the rule that the client-side environment is completely controlled by the attacker. You can never rely on UI rendering to protect sensitive information.