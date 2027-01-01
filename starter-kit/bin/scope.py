"""Shared scope logic. A program lives in targets/<name>/ with scope.txt and out-of-scope.txt.
Entries are host globs, optionally followed by a path glob: *.example.com  or  example.com/app/*"""
import fnmatch, os, pathlib, re, urllib.parse
ROOT = pathlib.Path(__file__).resolve().parent.parent
# Not targets, but needed for research. Reads only.
RESEARCH = {"api.yeswehack.com", "yeswehack.com", "crt.sh", "github.com", "raw.githubusercontent.com",
            "api.github.com", "registry.npmjs.org", "127.0.0.1", "localhost"}

def entries(path):
    out = []
    for line in path.read_text().splitlines():
        line = line.split("#", 1)[0].strip().lower()
        if line:
            host, _, p = line.partition("/")
            out.append((host, "/" + p if p else None))
    return out

def active():
    """HUNT_PROGRAM lets agents work on different targets at the same time; otherwise targets/.active decides."""
    name = os.environ.get("HUNT_PROGRAM") or (ROOT / "targets" / ".active").read_text().strip()
    if not re.fullmatch(r"[a-z0-9][a-z0-9-]*", name) or not (ROOT / "targets" / name / "scope.txt").is_file():
        raise SystemExit(f"unknown program {name!r}")
    return name

def hold(name):
    f = ROOT / "targets" / name / "HOLD"
    return f.read_text().strip().splitlines()[0] if f.is_file() else None

def check(url, program=None):
    """Return (allowed, reason). Anything unparseable or unlisted is refused."""
    d = ROOT / "targets" / (program or active())
    if hold(d.name):
        return False, f"{d.name} is ON HOLD: {hold(d.name)}"
    if "://" not in url:
        url = "https://" + url
    try:
        u = urllib.parse.urlsplit(url)
        host = (u.hostname or "").rstrip(".").lower()
    except ValueError:
        return False, "unparseable URL"
    if u.scheme not in ("http", "https") or not host or "\\" in url:
        return False, "unsupported URL"
    # Decode so %2e or %2f cannot hide an excluded path.
    path = urllib.parse.unquote(u.path or "/").lower()
    def hit(rows):
        return any(fnmatch.fnmatchcase(host, h) and (p is None or fnmatch.fnmatchcase(path, p)) for h, p in rows)
    if hit(entries(d / "out-of-scope.txt")):
        return False, f"{host} is excluded for {d.name}"
    if hit(entries(d / "scope.txt")):
        return True, "in scope"
    return False, f"{host} is not in scope for {d.name}"
