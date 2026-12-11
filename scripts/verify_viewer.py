"""Optional headless integration test. Requires Playwright and Chromium."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import shutil
from threading import Thread

from playwright.sync_api import expect, sync_playwright


class QuietServer(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def verify(browser, url, width, height):
    page = browser.new_page(viewport={"width": width, "height": height},
                            reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("response", lambda response: errors.append(response.url)
            if response.status >= 400 else None)
    page.goto(url, wait_until="networkidle")
    get = page.locator
    expect(get("#markers button:visible")).to_have_count(3)
    expect(get("#engine-error")).to_be_hidden()

    get("#tour-skip").press("Enter")
    expect(get("#catalogue")).to_be_visible()
    expect(get("#catalogue-grid img")).to_have_count(8)
    page.wait_for_function("""() => [...document.querySelectorAll('#catalogue img')]
        .every(img => img.complete && img.naturalWidth)""")
    page.keyboard.press("Escape")
    expect(get("#tour-skip")).to_be_focused()
    get("#tour-skip").click()
    get('#catalogue-grid button[value="unified"]').click()
    expect(get("#markers .station-pin:visible").first).to_be_visible(timeout=15000)
    expect(get("#mode")).to_have_value("unified")
    expect(get("#capture")).to_be_enabled()
    get("#model-next").click()
    expect(get("#mode")).to_have_value("absolute")
    expect(get("#model-index")).to_have_text("01 / 08")
    get("#model-previous").click()
    expect(get("#mode")).to_have_value("unified")
    expect(get("#capture")).to_be_enabled()
    get("#model-next").click()
    get("#full").click()
    expect(get("#viewport.expanded")).to_be_visible()
    page.keyboard.press("Escape")
    expect(get("#full")).to_be_focused()
    expect(get("#viewport.expanded")).to_have_count(0)

    get("#markers button").nth(2).click()
    expect(get("#detail")).to_be_in_viewport()
    if width <= 820:
        expect(get(".workbench > #detail")).to_be_visible()
    get("#detail a").click()
    expect(get(".cp-select")).to_have_value("2")
    expect(get(".cp-trace")).to_have_text("−4")
    expect(get(".cp-marked")).to_have_count(1)
    expect(get(".cp-controls").first).to_be_in_viewport()
    expect(get(".notes-index-links a[aria-current]")).to_have_text("Cubic twists")
    for i, trace in enumerate(["−1", "−4", "5", "5", "−4", "−1"]):
        get(".cp-switch button").nth(i).click()
        expect(get(".cp-trace")).to_have_text(trace)
        expect(get(".cp-marked")).to_have_count(0)
    get(".cp-select").select_option("5")
    page.reload(wait_until="networkidle")
    expect(get(".cp-select")).to_have_value("5")
    expect(get(".cp-cover")).to_have_text("w⁷")
    expect(get(".cp-marked")).to_have_count(1)
    get("#theme-toggle").click()
    expect(get("html")).to_have_attribute("data-theme", "dark")
    get("#nav-observatory").click()
    expect(get("#observatory")).to_be_visible()
    get("#tour-open").click()
    for i in range(1, 22):
        expect(get("#tour-count")).to_have_text(f"{i} of 21")
        if page.evaluate("document.documentElement.scrollWidth > innerWidth"):
            raise AssertionError(f"Horizontal overflow on tour stop {i} at {width}px")
        get("#tour-next").click()
    expect(get("#tour-panel")).to_be_hidden()
    if errors:
        raise AssertionError(errors)
    page.close()
    print(f"{width}px: catalogue, camera, pin, marked lift, reload, theme and 21 tour stops passed.")


def main():
    root = Path(__file__).resolve().parents[1] / "docs"
    handler = partial(QuietServer, directory=str(root))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            with sync_playwright() as playwright:
                browser = playwright.chromium.launch(
                    executable_path=shutil.which("chromium"), headless=True,
                    args=["--enable-unsafe-swiftshader"])
                for width, height in [(390, 844), (1366, 850)]:
                    verify(browser, f"http://127.0.0.1:{server.server_port}/", width, height)
                browser.close()
        finally:
            server.shutdown()


if __name__ == "__main__":
    main()
