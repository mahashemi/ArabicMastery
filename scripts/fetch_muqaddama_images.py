#!/usr/bin/env python3
"""Fetch licensed, local vocabulary photos for Muqaddama from Wikimedia Commons."""
import json, re, time, urllib.parse, urllib.request, urllib.error
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
SCENES=ROOT/"src/muqaddama/scenes"
PUBLIC=ROOT/"public/images/muqaddama/words"
BEGINNER=ROOT/"src/BeginnerArabic.tsx"
ATTRIBUTION=PUBLIC/"ATTRIBUTION.md"
UA="SarfMastery/1.0 (https://github.com/mahashemi/SarfMastery; educational vocabulary image downloader)"
ALLOWED={"CC0","CC0 1.0 Universal","CC0 1.0","CC BY 2.0","CC BY 3.0","CC BY 4.0","CC BY-SA 3.0","CC BY-SA 4.0","Public domain","Public domain mark","PDM"}

def get(url):
    req=urllib.request.Request(url,headers={"User-Agent":UA})
    for attempt in range(6):
        try:
            with urllib.request.urlopen(req,timeout=40) as response:
                return response.read(),response.headers.get("Content-Type","")
        except urllib.error.HTTPError as exc:
            if exc.code != 429 or attempt == 5:
                raise
            retry_after=exc.headers.get("Retry-After")
            delay=max(int(retry_after) if retry_after and retry_after.isdigit() else 0, min(60, 10 * (attempt + 1)))
            print(f"Wikimedia rate limit; waiting {delay}s before retry.")
            time.sleep(delay)
    raise RuntimeError("Wikimedia request retries exhausted")

def api(params):
    raw,_=get("https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode(params))
    time.sleep(2.0)  # Respect Wikimedia API etiquette and avoid burst traffic.
    return json.loads(raw)

def slug(value):
    value=value.lower()
    for a,b in (("ḥ","h"),("ṣ","s"),("ṭ","t"),("ḍ","d"),("ẓ","z"),("ʿ",""),("ʾ","")): value=value.replace(a,b)
    return re.sub(r"[^a-z0-9]+","-",value).strip("-") or "word"

def plain(value):
    return re.sub(r"<[^>]+>","",value or "").strip()

def find_photo(term, strict=False):
    term_tokens=set(re.findall(r"[a-z0-9]+",term.lower()))
    term_tokens-={"a","an","the","of","and"}
    data=api({"action":"query","format":"json","generator":"search","gsrsearch":f"{term} filetype:bitmap","gsrnamespace":6,"gsrlimit":50,"prop":"imageinfo","iiprop":"url|extmetadata","iiurlwidth":640})
    pages=list(data.get("query",{}).get("pages",{}).values())
    for page in pages:
        info=(page.get("imageinfo") or [{}])[0]
        meta=info.get("extmetadata",{})
        license_name=plain(meta.get("LicenseShortName",{}).get("value",""))
        url=info.get("thumburl") or info.get("url")
        title=page.get("title","")
        description=plain(meta.get("ImageDescription",{}).get("value",""))
        searchable=(title+" "+description).lower()
        matched=term_tokens.intersection(re.findall(r"[a-z0-9]+",searchable))
        if license_name in ALLOWED and url and (term_tokens.issubset(set(re.findall(r'[a-z0-9]+',searchable))) if strict else matched):
            return {"title":title,"url":url,"source":"https://commons.wikimedia.org/wiki/"+urllib.parse.quote(title.replace(" ","_")),"creator":plain(meta.get("Artist",{}).get("value","Unknown")),"license":license_name,"license_url":meta.get("LicenseUrl",{}).get("value","")}
    return None

def find_file(file_title):
    title=file_title if file_title.startswith("File:") else "File:"+file_title
    data=api({"action":"query","format":"json","titles":title,"prop":"imageinfo","iiprop":"url|extmetadata","iiurlwidth":640})
    pages=list(data.get("query",{}).get("pages",{}).values())
    if not pages or not pages[0].get("imageinfo"): return None
    page=pages[0]; info=page["imageinfo"][0]; meta=info.get("extmetadata",{})
    license_name=plain(meta.get("LicenseShortName",{}).get("value",""))
    url=info.get("thumburl") or info.get("url")
    if license_name not in ALLOWED or not url: return None
    actual_title=page.get("title",title)
    return {"title":actual_title,"url":url,"source":"https://commons.wikimedia.org/wiki/"+urllib.parse.quote(actual_title.replace(" ","_")),"creator":plain(meta.get("Artist",{}).get("value","Unknown")),"license":license_name,"license_url":meta.get("LicenseUrl",{}).get("value","")}

def save(photo,target):
    raw,mime=get(photo["url"])
    if len(raw)<4000: raise ValueError("image response too small")
    from PIL import Image
    import io
    image=Image.open(io.BytesIO(raw)).convert("RGB")
    image.thumbnail((640,640))
    image.save(target,"JPEG",quality=82,optimize=True)

def optimize_library():
    from PIL import Image
    for target in PUBLIC.rglob("*.jpg"):
        try:
            with Image.open(target) as source:
                image=source.convert("RGB")
                image.thumbnail((640,640))
                image.save(target,"JPEG",quality=82,optimize=True)
        except Exception as exc:
            print("IMAGE OPTIMIZATION FAILED:",target.relative_to(ROOT),exc)

def main():
    PUBLIC.mkdir(parents=True,exist_ok=True)
    credits=[]
    missing=[]
    rows=[]
    for source in sorted(SCENES.glob("*.ts")):
        text=source.read_text(encoding="utf-8")
        for transliteration,meaning in re.findall(r'\{emoji:"[^"]*",arabic:"[^"]*",transliteration:"([^"]+)",meaning:"([^"]+)"',text):
            rows.append((source.stem,transliteration,re.sub(r"^(a|an|the)\s+","",meaning.strip(),flags=re.I)))
    print(f"Found {len(rows)} scene vocabulary entries.")
    # Carefully curated replacements for obvious mismatches from broad legacy searches.
    overrides={
        ("body","ʿaynun"): "File:Human-Eye.jpg",
        ("body","anfun"): "File:Human Nose.JPG",
        ("body","iṣbaʿun"): "File:Fingers.jpg",
        ("body","yadun"): "File:Human Palm.jpg",
        ("body","wajhun"): "File:Human faces.jpg",
        ("classroom","sabbūratun"): "File:Chalkboard at school.jpg",
        ("classroom","daftarun"): "File:Person writing in a notebook while sitting at a desk.jpg",
        ("classroom","waraqatun"): "File:Plain sheet of paper.jpg",
        ("bedroom","furshātun"): "File:Hair brush.jpg",
        ("animals","baṭṭatun"): "File:Bird, Duck.jpg",
        ("dining","bayḍatun"): "File:6-Pack-Chicken-Eggs.jpg",
        ("dining","khubzun"): "File:Loaf of bread.jpg",
    }
    replaced_paths=set()
    for scene,translit,meaning in rows:
        folder=PUBLIC/scene
        folder.mkdir(parents=True,exist_ok=True)
        target=folder/(slug(translit)+".jpg")
        query=overrides.get((scene,translit))
        if target.exists() and target.stat().st_size>4000 and not query: continue
        try:
            photo=find_file(query) if query else find_photo(meaning)
            if not photo:
                missing.append(f"{scene}/{translit} ({meaning})")
                print("NO LICENSED IMAGE:",scene,translit,meaning)
                continue
            save(photo,target)
            credits.append((target.relative_to(ROOT).as_posix(),photo))
            if query: replaced_paths.add(target.relative_to(ROOT).as_posix())
            print("SAVED",target.relative_to(ROOT),photo["title"],photo["license"])
        except Exception as exc:
            missing.append(f"{scene}/{translit} ({exc})")
            print("FAILED:",scene,translit,exc)
        time.sleep(.15)

    # Move the existing beginner-word and picture-chat Commons photos into the same local library.
    # Keep the repository image tree easy to browse: scene art is separate from word photos.
    scene_art=PUBLIC.parent/"scenes"
    scene_art.mkdir(parents=True,exist_ok=True)
    for svg in PUBLIC.parent.glob("*.svg"):
        svg.replace(scene_art/svg.name)
    source=BEGINNER.read_text(encoding="utf-8")
    urls=sorted(set(re.findall(r"https://upload\.wikimedia\.org/[^\s'\"]+",source)))
    beginner_dir=PUBLIC/"beginner"
    beginner_dir.mkdir(parents=True,exist_ok=True)
    for url in urls:
        tail=urllib.parse.unquote(url.rsplit("/",1)[-1])
        tail=re.sub(r"^(640px-|thumb-)","",tail)
        filename=slug(re.sub(r"\.(jpg|jpeg|png|webp)$","",tail))+".jpg"
        target=beginner_dir/filename
        if not target.exists():
            # Extract Commons file title from the standard thumb URL and verify license metadata.
            parts=urllib.parse.urlparse(url).path.split("/")
            if "thumb" in parts:
                thumb_index=parts.index("thumb")
                title=urllib.parse.unquote(parts[-2]).replace("_"," ") if len(parts)>thumb_index+3 else ""
            else:
                title=urllib.parse.unquote(parts[-1]).replace("_"," ")
            if title and not title.startswith("File:"): title="File:"+title
            photo=None
            if title:
                data=api({"action":"query","format":"json","titles":title,"prop":"imageinfo","iiprop":"url|extmetadata","iiurlwidth":640})
                pages=list(data.get("query",{}).get("pages",{}).values())
                if pages and pages[0].get("imageinfo"):
                    info=pages[0]["imageinfo"][0]; meta=info.get("extmetadata",{})
                    license_name=plain(meta.get("LicenseShortName",{}).get("value",""))
                    if license_name in ALLOWED:
                        photo={"title":pages[0].get("title",title),"url":info.get("thumburl") or url,"source":"https://commons.wikimedia.org/wiki/"+urllib.parse.quote(title.replace(" ","_")),"creator":plain(meta.get("Artist",{}).get("value","Unknown")),"license":license_name,"license_url":meta.get("LicenseUrl",{}).get("value","")}
            if not photo:
                print("SKIP UNVERIFIED LEGACY IMAGE:",url)
                continue
            save(photo,target)
            credits.append((target.relative_to(ROOT).as_posix(),photo))
        source=source.replace(url,"/SarfMastery/images/muqaddama/words/beginner/"+filename)
    # Fill three legacy examples whose old Commons files did not have an approved reusable license.
    replacements=[
        ("apples fruit","apples-many.jpg"),
        ("pen school supplies","pen-school-supplies.jpg"),
        ("car vehicle","car.jpg"),
    ]
    for query,filename in replacements:
        target=beginner_dir/filename
        if not target.exists():
            photo=find_photo(query)
            if photo:
                save(photo,target)
                credits.append((target.relative_to(ROOT).as_posix(),photo))
            else:
                missing.append(f"beginner/{filename} ({query})")
    source=source.replace("https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Apples_fruit.jpg/640px-Apples_fruit.jpg","/SarfMastery/images/muqaddama/words/beginner/apples-many.jpg")
    source=source.replace("https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/School_Supplies.jpg/640px-School_Supplies.jpg","/SarfMastery/images/muqaddama/words/beginner/pen-school-supplies.jpg")
    source=source.replace("https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Car_Photography.jpg/640px-Car_Photography.jpg","/SarfMastery/images/muqaddama/words/beginner/car.jpg")
    BEGINNER.write_text(source,encoding="utf-8")
    scenes_component=ROOT/"src/MuqaddamaScenes.tsx"
    if scenes_component.exists():
        component_text=scenes_component.read_text(encoding="utf-8")
        component_text=component_text.replace("/images/muqaddama/classroom.svg","/images/muqaddama/scenes/classroom.svg").replace("/images/muqaddama/home.svg","/images/muqaddama/scenes/home.svg").replace("/images/muqaddama/dining.svg","/images/muqaddama/scenes/dining.svg").replace("/images/muqaddama/produce.svg","/images/muqaddama/scenes/produce.svg").replace("/images/muqaddama/animals.svg","/images/muqaddama/scenes/animals.svg").replace("/images/muqaddama/nature.svg","/images/muqaddama/scenes/nature.svg").replace("/images/muqaddama/transport.svg","/images/muqaddama/scenes/transport.svg")
        scenes_component.write_text(component_text,encoding="utf-8")

    existing=ATTRIBUTION.read_text(encoding="utf-8") if ATTRIBUTION.exists() else "# Muqaddama image credits\n"
    if replaced_paths:
        existing="\n".join(line for line in existing.splitlines() if not any(line.startswith("| "+path+" |") for path in replaced_paths))+"\n"
    known=set(re.findall(r"^\| ([^|]+) \|",existing,re.M))
    new=[]
    for path,photo in credits:
        if path not in known:
            new.append(f"| {path} | [{photo['title']}]({photo['source']}) | {photo['creator']} | [{photo['license']}]({photo['license_url']}) |")
    if new:
        if "## Downloaded vocabulary photographs" not in existing:
            existing+="\n## Downloaded vocabulary photographs\n\n| Local file | Commons source | Creator | License |\n|---|---|---|---|\n"
        existing+="\n".join(new)+"\n"
        ATTRIBUTION.write_text(existing,encoding="utf-8")
    optimize_library()
    report=PUBLIC/"DOWNLOAD_REPORT.md"
    scene_images=[p for p in PUBLIC.rglob("*.jpg") if p.parent.name!="beginner"]
    beginner_images=list((PUBLIC/"beginner").glob("*.jpg"))
    total_bytes=sum(p.stat().st_size for p in scene_images+beginner_images)
    report.write_text("# Image download report\n\n"+f"- Scene vocabulary entries: {len(rows)}\n- Local scene photos: {len(scene_images)}\n- Beginner lesson photos: {len(beginner_images)}\n- Total local JPEGs: {len(scene_images)+len(beginner_images)}\n- Optimized library size: {total_bytes/1024/1024:.2f} MB\n- Missing or failed: {len(missing)}\n\n"+("\n".join("- "+item for item in missing) if missing else "All scene entries have a local photo.\n"),encoding="utf-8")
    print(f"Finished. Scene entries: {len(rows)}; missing: {len(missing)}.")

if __name__=="__main__":
    main()
