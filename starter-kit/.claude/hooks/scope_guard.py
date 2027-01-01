#!/usr/bin/env python3
"""PreToolUse guard. Exit 2 blocks. Target traffic must go through bin/req, which checks scope itself."""
import json, pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "bin"))
try:
    import scope
    cmd = json.load(sys.stdin).get("tool_input", {}).get("command", "")
except Exception as e:
    print(f"scope-guard: cannot check command ({e})", file=sys.stderr); sys.exit(2)
def block(m): print("scope-guard BLOCKED: " + m, file=sys.stderr); sys.exit(2)
W = r"(?:^|[\s;&|(`/])"
bad = re.search(W + r"(nuclei|ffuf|sqlmap|nmap|masscan|naabu|feroxbuster|gobuster|dirb|dirsearch|wfuzz|nikto|hydra|dalfox|katana|amass|arjun|slowloris|wrk|ab|hey|wpscan|whatweb|wapiti|skipfish|commix|xsser|medusa|ncrack|patator|zaproxy|hping3|sslscan|testssl)(?=\s|$)", cmd)
if bad: block(f"{bad[1]}: scanners and load tools are not used here; most programs ban them")
for part in re.split(r"[;&|\n]+", cmd):
    if re.search(W + r"(curl|wget|http|https|httpx|xh)\s", part):
        urls = re.findall(r"https?://[^\s\"'<>)]+", part)
        if not urls or any("$" in re.sub(r"^https?://", "", u).split("/")[0] for u in urls):
            block("curl with no literal host; use bin/req URL")
        for u in urls:
            h = re.sub(r"^https?://", "", u).split("/")[0].split("?")[0].split(":")[0].lower()
            if h not in scope.RESEARCH: block(f"{h}: use bin/req URL for target traffic")
