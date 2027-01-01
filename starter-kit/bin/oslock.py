"""A lock between processes that works on Linux, Windows and macOS. Usage: with oslock.lock(path): ..."""
import contextlib, time
try: import fcntl
except ImportError: fcntl = None; import msvcrt
@contextlib.contextmanager
def lock(path):
    with open(str(path) + ".oslock", "a+b") as f:
        if fcntl: fcntl.flock(f, fcntl.LOCK_EX)
        else:
            while True:
                try: f.seek(0); msvcrt.locking(f.fileno(), msvcrt.LK_NBLCK, 1); break
                except OSError: time.sleep(0.1)
        try: yield
        finally:
            if not fcntl: f.seek(0); msvcrt.locking(f.fileno(), msvcrt.LK_UNLCK, 1)
