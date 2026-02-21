from playwright.sync_api import sync_playwright

def verify_designs():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Design 1
        print("Navigating to Design 1...")
        page.goto("http://localhost:4000/#/1")
        page.wait_for_load_state("networkidle")
        page.screenshot(path="verification/design1.png", full_page=True)
        print("Captured Design 1")

        # Design 2
        print("Navigating to Design 2...")
        page.goto("http://localhost:4000/#/2")
        page.wait_for_load_state("networkidle")
        page.screenshot(path="verification/design2.png", full_page=True)
        print("Captured Design 2")

        # Design 3
        print("Navigating to Design 3...")
        page.goto("http://localhost:4000/#/3")
        page.wait_for_load_state("networkidle")
        page.screenshot(path="verification/design3.png", full_page=True)
        print("Captured Design 3")

        # Design 4
        print("Navigating to Design 4...")
        page.goto("http://localhost:4000/#/4")
        page.wait_for_load_state("networkidle")
        page.screenshot(path="verification/design4.png", full_page=True)
        print("Captured Design 4")

        # Design 5
        print("Navigating to Design 5...")
        page.goto("http://localhost:4000/#/5")
        page.wait_for_load_state("networkidle")
        page.screenshot(path="verification/design5.png", full_page=True)
        print("Captured Design 5")

        browser.close()

if __name__ == "__main__":
    verify_designs()
