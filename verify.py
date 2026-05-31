from playwright.sync_api import sync_playwright

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        context = browser.new_context()
        context.add_cookies([{"name": "token", "value": "mock-token", "domain": "localhost", "path": "/"}])

        page = context.new_page()

        page.route("**/user/me", lambda route: route.fulfill(
            status=200,
            content_type="application/json",
            body='{"status": true, "data": {"first_name": "Palette", "last_name": "Agent", "permissions": ["view user", "view role"]}}'
        ))

        try:
            page.goto("http://localhost:3000/")
            page.wait_for_selector("img[alt='logo']", timeout=10000)
            page.screenshot(path="expanded.png")

            collapse_button = page.locator("button[aria-label='Collapse sidebar']").first
            collapse_button.click()

            # Wait for transition
            page.wait_for_timeout(1000)
            page.screenshot(path="collapsed.png")

            # Hover to trigger tooltip
            target = page.locator(".ant-flex button:has(svg)").nth(1)
            target.hover()
            page.wait_for_timeout(500)
            page.screenshot(path="collapsed_hover.png")

        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()

if __name__ == "__main__":
    run()
