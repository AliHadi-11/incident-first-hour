# Incident First Hour

Put a suspected security incident into one reviewable handoff: what happened, what is known, what is still uncertain, and who acts next. Built for student teams, volunteers, and small organizations that need a simple starting point.

**Try it:** download this repository, open `index.html` in your browser, then choose **Load fictional example**. No install, account, or API key.

1. Write a short timeline and note the known impact.
2. Record the next owner and action. Mark the checklist as you go.
3. Review the Markdown preview, then copy it or download a file. Share it only through your approved channel.

## Privacy and limits

The tool runs in the page. It makes no external requests, does not upload entries or collect telemetry, and does not save drafts in browser storage. Copying and downloading leave data in your clipboard or filesystem; those are outside the app's control.

Redaction detects some common formats, including explicit HTTP(S) links, email addresses, IPv4 addresses, and common credential-like strings. It is not a guarantee: it does not reliably identify personal names, all addresses (including IPv6), incident identifiers, or every secret. Do not enter credentials, logs, or personal information. Use fictional details in issues and screenshots.

This organizes notes. It does not scan systems, assign severity, notify anyone, or prescribe response actions. Follow your incident response plan, not this tool, for decisions and escalation. See [NIST SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final) for background.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md). A keyboard-only walkthrough, an improvement to the Markdown export, or a fictional training scenario are useful first contributions. Include browser and OS when reporting usability issues.

Run the dependency-free checks with `node --test`.
