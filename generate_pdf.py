import asyncio
from playwright.async_api import async_playwright
import os

async def generate_pdf():
    async with async_playwright() as p:
        browser = await p.chromium.launch(
            executable_path='/root/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome'
        )
        page = await browser.new_page()
        
        # Load the HTML file
        html_path = os.path.abspath('city-vital-signs-policy.html')
        await page.goto(f'file://{html_path}')
        
        # Wait for charts to render
        await page.wait_for_timeout(3000)
        
        # Generate PDF
        await page.pdf(
            path='city-vital-signs-policy.pdf',
            format='A4',
            print_background=True,
            margin={'top': '20px', 'right': '20px', 'bottom': '20px', 'left': '20px'}
        )
        
        await browser.close()
        print("PDF generated successfully: city-vital-signs-policy.pdf")

asyncio.run(generate_pdf())
