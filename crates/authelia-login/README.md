# authelia-login

Signs a person in at [Authelia](https://www.authelia.com) from inside a program, without its web page. The program
gets the session's cookie and sends it with its requests, so it reaches a server behind Authelia as a browser does.

It has no screens and no words for people: every step fails with a typed error, and the program says it in its own way.
It isn't tied to any one program.

**It hasn't been tried with a real security key, nor against a real Authelia.** Its tests use a made-up Authelia on
127.0.0.1 and made-up keys.

| It does | It leaves to the web page |
|---|---|
| Finds the Authelia in front of an address | Duo pushes and recovery codes |
| Name and password, "remember me" | Changing or resetting a password |
| One-time codes | Registering a key or an authenticator app |
| Security keys, as second step or in place of the password | Keys over NFC or Bluetooth, and passkeys on a phone |

Atlas's use of it is `crates/atlas-core/src/gate_login.rs`; the security key on USB is `crates/atlas-app/src/webauthn.rs`,
an implementation of `SecurityKeys`. The library is shared with chorus: a fix belongs in both.

## What keeps it safe

- A password goes only over https. Plain http works only when the server itself is on plain http, as on a test network.
- A key is asked in the name of the address Authelia was found at, never of one a server or the program names, and only for
  that site's own keys.
- The cookie is only given for addresses Authelia set it for. It opens everything the person can reach there, so store it as
  you would a password and send it nowhere else.
- Passwords, codes, PINs, cookies and signatures show in no `Debug` output and no error.
- It doesn't wipe passwords and PINs from memory.
- Show `login.host()` before a password is typed: the server decides where the login is.

## Which Authelia

It speaks the API of Authelia's own web page, which Authelia doesn't promise to keep. It does the same as a library for
Android that was read against 4.39.28 and the development version of 24 December 2026.
