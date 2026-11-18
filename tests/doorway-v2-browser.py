import asyncio,json
from pathlib import Path
from playwright.async_api import async_playwright
OUT=Path('/tmp/browser/doorway-v2')
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch(headless=True)
  results=[]
  for width in [360,390,430,768,1024,1440]:
   context=await browser.new_context(viewport={'width':width,'height':900 if width>=768 else 729})
   page=await context.new_page()
   for route in ['/','/home','/customer','/provider']:
    errors=[]; requests=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:requests.append(r.url))
    await page.goto('http://localhost:8080'+route,wait_until='networkidle')
    await page.screenshot(path=str(OUT/f'{width}-{route.strip("/") or "index"}.png'))
    info=await page.evaluate('''() => ({overflow:document.documentElement.scrollWidth>innerWidth, links:[...document.querySelectorAll('main a')].map(a=>({text:a.innerText,href:a.getAttribute('href'),height:a.getBoundingClientRect().height})), footerVisible:document.querySelector('footer').getBoundingClientRect().bottom<=innerHeight})''')
    assert not info['overflow'],(width,route,'overflow')
    assert not errors,(width,route,errors)
    assert all(a['height']>=48 for a in info['links'])
    if route in ['/','/home']:
     assert len(info['links'])==2
     assert info['footerVisible']
     bad=[u for u in requests if any(x in u for x in ['/rest/v1','/auth/v1','/rpc/','maps.googleapis','featured-providers','role-entry','routes/customer','routes/provider.index'])]
     assert not bad,bad
     await page.get_by_role('link',name="I'M A CUSTOMER").hover()
     await page.wait_for_timeout(500)
     assert not [u for u in requests if any(x in u for x in ['/rest/v1','/auth/v1','/rpc/','role-entry','routes/customer','routes/provider.index'])]
     await page.keyboard.press('Tab')
     focus=await page.evaluate('document.activeElement.tagName')
     assert focus=='A'
    results.append({'width':width,'route':route,**info,'requests':len(requests),'errors':errors})
   await context.close()
  context=await browser.new_context(viewport={'width':1280,'height':1800})
  page=await context.new_page()
  for choice,destination,options in [("I'M A CUSTOMER",'/customer',{'Create customer account':'/signup','Customer login':'/login','Browse available services':'/services','Book a delivery':'/delivery','Book a service':'/book'}),("I'M A SERVICE PROVIDER",'/provider',{'Register as a service provider':'/provider-signup','Existing provider login':'/provider-login','Delivery provider access':'/driver','Provider hub':'/provider/dashboard'})]:
   await page.goto('http://localhost:8080/home',wait_until='networkidle')
   await page.get_by_role('link',name=choice,exact=True).click()
   await page.wait_for_url('**'+destination)
   await page.wait_for_load_state('networkidle')
   for label,path in options.items():
    link=page.get_by_role('link',name=label,exact=True)
    assert await link.get_attribute('href')==path
    await link.click(); await page.wait_for_load_state('networkidle')
    if path in ['/driver','/provider/dashboard']:
     await page.wait_for_url('**/login',timeout=15000)
    assert 'Page not found' not in await page.locator('body').inner_text(),(label,page.url)
    print('destination',label,page.url.split('localhost:8080')[-1])
    await page.goto('http://localhost:8080'+destination,wait_until='networkidle')
  (OUT/'results.json').write_text(json.dumps(results,indent=2))
  print('PASS 24 route/viewport checks and 9 entry destinations')
  await browser.close()
asyncio.run(main())
