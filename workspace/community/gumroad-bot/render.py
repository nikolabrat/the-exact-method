from playwright.sync_api import sync_playwright
B=open('/home/claude/the-exact-method/workspace/remotion/.browser').read().strip()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=B)
    for n,w,h in [('cover',1280,720),('thumb',600,600)]:
        pg=b.new_page(viewport={'width':w,'height':h}); pg.goto(f'file:///home/claude/the-exact-method/workspace/community/gumroad-bot/{n}.html'); pg.wait_for_timeout(500)
        pg.screenshot(path=f'{n}.png'); 
    b.close()
