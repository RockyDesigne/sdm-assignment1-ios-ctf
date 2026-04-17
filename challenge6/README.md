# Challenge 6: [mobile ctf]

## Video Demonstration
[Link to Unlisted Video](https://youtu.be/zQ5cb9CWuZA)

## Steps Taken
1. **Proxy Environment Setup:** Launched Burp Suite and downloaded the PortSwigger CA Certificate (`cacert.der`). 
2. **Certificate Trust Configuration:** Imported the certificate into the macOS Keychain Access application and explicitly set the trust settings to "Always Trust". This allowed Burp Suite to intercept and decrypt HTTPS traffic without the application terminating the connection.
3. **Traffic Routing:** Configured the macOS System Network Settings to route all HTTP and HTTPS traffic through the local Burp Suite proxy (`127.0.0.1:8080`).
4. **Triggering the Network Request:** Launched Headbook v2.0 via PlayCover and submitted a simulated username and password in the User Interface to force the application to communicate with its backend server.
5. **Traffic Analysis & Extraction:** Reviewed the intercepted HTTP History in Burp Suite. Identified a `GET` request targeting the `https://ctf.ivrodriguez.com/analytics` endpoint. Inspected the server's HTTP response body and successfully extracted the plaintext CTF flag.

---

## Security Concept: Man-in-the-Middle (MitM) Attacks and TLS Inspection

As security researchers, inspecting the API traffic flowing between the mobile application and its backend servers is a critical phase of dynamic analysis.

### What is happening here?
By default, the application encrypts its network traffic using HTTPS (TLS). However, encryption only protects the data in transit across the internet. By installing a custom Root Certificate Authority (the Burp Suite CA) onto the device (or in this case, the Mac running PlayCover), we tricked the application into trusting our interception proxy. The app encrypted the data using our key, allowing Burp Suite to decrypt, log, and read the raw HTTP requests and responses before re-encrypting them and sending them to the real server.

### Why is it a prime target for security researchers?
Developers often suffer from a dangerous misconception: they assume that because a network request is sent over HTTPS, the payload is completely hidden from the user. Therefore, they routinely send sensitive information back and forth in plain text, assuming the TLS tunnel is impenetrable. 

In real-world bug bounty hunting, we use local proxy tools like Burp Suite or Proxyman to capture API traffic and uncover:
* **Over-privileged API Responses:** Backend servers sending the entire user database object (including password hashes or flags) when the app only requested a username.
* **Hardcoded Authentication Headers:** Apps sending static API keys or developer tokens in every request header.
* **Insecure Direct Object References (IDOR):** Finding API endpoints where modifying a simple user ID number in the request allows us to read another user's data.

By exposing the flag in the analytics response, the CTF creator highlights the necessity of **SSL Public Key Pinning**. If the application had implemented SSL Pinning, it would have recognized that the Burp Suite certificate was not the genuine `ivrodriguez.com` certificate, and it would have immediately dropped the connection, thwarting the MitM attack.