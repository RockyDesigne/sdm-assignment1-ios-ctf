# Challenge 2: [mobile ctf]

## Video Demonstration
[Link to Unlisted Video](https://youtu.be/iaNTMtpDSRE)

## Steps Taken
1. **Binary Extraction:** Unzipped the `.ipa` file and located the compiled iOS application binary inside the `Payload/` directory.
2. **Static Disassembly:** Loaded the core binary into Ghidra (a software reverse engineering suite) to analyze the compiled code.
3. **String Search:** Utilized Ghidra's string search functionality to scan the binary's memory blocks.
4. **Flag Extraction:** Searched for the known flag prefix (e.g., "flag"). Located the hardcoded CTF flag sitting in plain text within the binary's text/data section and extracted it.

---

## Security Concept: The Danger of Hardcoded Secrets in Compiled Binaries

As security researchers, analyzing the raw binary for hardcoded strings is a mandatory step in static analysis. 

### What is happening here?
When developers write code in Objective-C or Swift, any plain text strings they use (like `"admin123"` or `"https://api.internal.company.com"`) are stored in specific data sections of the compiled executable (such as `.rodata` for read-only data, or the `__cstring` section in Mach-O binaries). 

### Why is it a prime target for security researchers?
There is a massive misconception among junior developers that because code is "compiled" into machine instructions (ones and zeros), the data inside it is scrambled, encrypted, and safe from prying eyes. **This is completely false.** Compiled binaries do not encrypt plain text strings by default. Anyone with basic command-line tools (like the `strings` command) or a disassembler like Ghidra can extract every single string the developer typed into their code. In real-world bug bounty hunting, we regularly dump binaries to find:
* **Cryptographic Keys:** Hardcoded AES keys or salts used for local encryption.
* **Backend Credentials:** Hardcoded usernames and passwords for internal databases or staging environments.
* **Hidden API Endpoints:** Undocumented administrative URLs that the app communicates with.
