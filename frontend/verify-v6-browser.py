"""Local, read-only browser checks against the v6a reference (requires Selenium)."""
from pathlib import Path
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

root = Path(__file__).resolve().parent
options = webdriver.ChromeOptions()
options.add_argument('--headless=new')
options.add_argument('--no-sandbox')
options.add_argument('--disable-gpu')
options.set_capability('goog:loggingPrefs', {'browser': 'ALL'})
driver_path = r'C:\Users\Administrator\.cache\selenium\chromedriver\win64\158.0.8127.107\chromedriver.exe'
driver = webdriver.Chrome(service=Service(driver_path), options=options)
reference = (root.parent / 'inner-lab-v6a 1.html').as_uri()
app = 'http://127.0.0.1:5173/'
try:
    for width in (375, 768, 1280, 1920):
        driver.execute_cdp_cmd('Emulation.setDeviceMetricsOverride', {'width': width, 'height': 900, 'deviceScaleFactor': 1, 'mobile': False})
        for label, url in [('reference', reference), ('react', app)]:
            driver.get(url)
            WebDriverWait(driver, 15).until(EC.presence_of_element_located((By.CSS_SELECTOR, '#atlas')))
            WebDriverWait(driver, 15).until(lambda d: d.execute_script('return document.readyState') == 'complete')
            driver.save_screenshot(str(root / f'v6-browser-{label}-{width}.png'))
            overflow = driver.execute_script('return [document.documentElement.scrollWidth, document.documentElement.clientWidth]')
            print(f'{label} {width}px viewport: document width {overflow[0]}, client width {overflow[1]}')
            errors = [x['message'] for x in driver.get_log('browser') if x['level'] == 'SEVERE']
            for error in errors: print(f'{label} {width}px console error: {error[:500]}')
    driver.get(app)
    WebDriverWait(driver, 15).until(EC.presence_of_element_located((By.ID, 'atlas')))
    for section in ('journey', 'atlas', 'lessons', 'practice', 'scenario', 'challenge', 'visuals', 'progress'):
        print(f'{section}:', 'present' if driver.find_elements(By.ID, section) else 'missing')
    images = driver.execute_script("return [...document.images].filter(i => i.complete && i.currentSrc && !i.naturalWidth).map(i => i.currentSrc)")
    print('Broken loaded images:', len(images))
    print('Missing local anchor targets:', driver.execute_script("return [...document.querySelectorAll('a[href^=\"#\"]')].map(a=>a.getAttribute('href')).filter(h=>h.length>1&&!document.getElementById(decodeURIComponent(h.slice(1))))"))
    driver.execute_cdp_cmd('Emulation.setDeviceMetricsOverride', {'width': 375, 'height': 900, 'deviceScaleFactor': 1, 'mobile': False})
    driver.get(app)
    menu=WebDriverWait(driver, 15).until(EC.element_to_be_clickable((By.CSS_SELECTOR, '.menu')))
    menu.click()
    print('Mobile menu opened:', menu.get_attribute('aria-expanded'))
    driver.find_element(By.CSS_SELECTOR, '.links a[href="#atlas"]').click()
    print('Mobile menu closed after navigation:', menu.get_attribute('aria-expanded'))
    driver.execute_cdp_cmd('Emulation.setDeviceMetricsOverride', {'width': 1280, 'height': 900, 'deviceScaleFactor': 1, 'mobile': False})
    for section in ('journey', 'atlas', 'lessons', 'practice'):
        for label, url in [('reference', reference), ('react', app)]:
            driver.get(url)
            WebDriverWait(driver, 15).until(EC.presence_of_element_located((By.ID, section)))
            driver.execute_script("document.documentElement.style.scrollBehavior='auto'; document.getElementById(arguments[0]).scrollIntoView({behavior:'instant'})", section)
            driver.save_screenshot(str(root / f'v6-browser-{label}-{section}.png'))
finally:
    driver.quit()
