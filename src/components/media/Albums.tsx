"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";
import type { ClubPhoto } from "@/types/clubMedia";
import SocialShare from "./SocialShare";
import "./media.css";
import "./albums.css";

type Album = {id:number; title:string; photos:ClubPhoto[]};
const path = "/gallery/albums";

function Picture({photo}:{photo:ClubPhoto}) {
  const [failed, fail] = useState(false);
  return failed ? <span>Photo unavailable</span> :
    <Image unoptimized width={1000} height={750} src={photo.image_url}
      alt={photo.caption || photo.title} onError={()=>fail(true)} />;
}

function Viewer({album,index,close}:{album:Album; index:number; close:()=>void}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef([0,0]);
  const [i,set] = useState(index);
  const n = album.photos.length;
  function move(step:number){ set(v=>(v+step+n)%n); }
  useEffect(()=>{ dialog.current?.showModal(); },[]);
  return <dialog ref={dialog} className="ab-view" aria-label={album.title} onClose={close}
    onKeyDown={e=>{if(e.key==="ArrowRight")move(1); if(e.key==="ArrowLeft")move(-1);}}
    onTouchStart={e=>{touch.current=[e.touches[0].clientX,e.touches[0].clientY];}}
    onTouchEnd={e=>{
      const dx=e.changedTouches[0].clientX-touch.current[0];
      const dy=e.changedTouches[0].clientY-touch.current[1];
      if(Math.abs(dx)>Math.max(50,Math.abs(dy)))move(dx<0?1:-1);
    }}>
    <div><strong>{album.title}</strong><button onClick={()=>dialog.current?.close()}>Close ×</button></div>
    <Picture key={i} photo={album.photos[i]} />
    <div><button disabled={n===1} aria-label="Previous photo" onClick={()=>move(-1)}>←</button>
      <span aria-live="polite">{album.photos[i].caption} · {i+1} / {n}</span>
      <button disabled={n===1} aria-label="Next photo" onClick={()=>move(1)}>→</button></div>
  </dialog>;
}

function Publisher({token,album,done}:{token:string;album?:Album;done:(id:number)=>void}) {
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  return <details className="ab-form"><summary>{album?"+ Add photos":"+ Create album"}</summary>
    <form onSubmit={async e=>{
      e.preventDefault();
      const form=e.currentTarget;
      const data=new FormData(form);
      const title=album?.title || String(data.get("title")).trim();
      const urls=String(data.get("links")).split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
      if(!title || urls.length<1 || urls.length>50 || urls.some(s=>!/^https?:\/\//i.test(s))){
        setError("Enter a title and 1–50 direct image links, one per line.");return;
      }
      setBusy(true);setError("");
      try {
        const result=await api<{id:number}>(path,{method:"POST",body:JSON.stringify({
          album_id:album?.id,photos:urls.map(image_url=>({title,image_url}))
        })},token);
        form.reset();
        form.closest("details")?.removeAttribute("open");
        done(result.id);
      } catch(err){setError(err instanceof Error?err.message:"Could not publish.");}
      finally{setBusy(false);}
    }}>
      {!album && <label>Album title<input required name="title" maxLength={200} placeholder="Hanthana sunrise hike" /></label>}
      <label>Public image links · one per line, up to 50<textarea required name="links" rows={5} placeholder="https://example.com/photo.jpg" /></label>
      {!album && <small>The first photo becomes the cover.</small>}
      {error && <p role="alert">{error}</p>}
      <button disabled={busy}>{busy?"Publishing…":"Publish publicly"}</button>
    </form>
  </details>;
}

export default function Albums(){
  const {isAdmin,token}=useAuth();
  const [items,setItems]=useState<Album[]>([]);
  const [hash,setHash]=useState("");
  const [index,view]=useState<number|null>(null);
  const [reload,refresh]=useState(0);
  const [state,status]=useState("loading");
  useEffect(()=>{
    function sync(){setHash(location.hash);view(null);}
    sync();window.addEventListener("hashchange",sync);
    return ()=>window.removeEventListener("hashchange",sync);
  },[]);
  useEffect(()=>{
    const c=new AbortController();
    api<Album[]>(path,{signal:c.signal}).then(rows=>{
      if(!c.signal.aborted){setItems(rows.filter(a=>a.photos.length));status("ready");}
    }).catch(()=>{if(!c.signal.aborted)status("error");});
    return ()=>c.abort();
  },[reload]);
  const album=items.find(a=>hash==="#album-"+a.id || a.photos.some(p=>hash==="#photo-"+p.media_id));
  function load(){status("loading");refresh(v=>v+1);}
  return <div className="mc-media">
    <header><nav><Link href="/">← Mora Hiking Club</Link><Link href="/announcements">Winner announcements ↗</Link></nav>
      <p>University of Moratuwa</p><h1>Photo gallery<span>.</span></h1>
    </header>
    <div className="mc-body">
      {state==="loading"? <p>Loading albums…</p>:state==="error"?
        <p>Could not load albums. <button onClick={load}>Try again</button></p>:<>
        {album && <><a href="#albums">← All albums</a><div className="ab-title"><h2>{album.title} · {album.photos.length}</h2>
          <SocialShare anchor={"album-"+album.id} title={album.title}/></div></>}
        {isAdmin && token && <Publisher key={album?.id??0} token={token} album={album}
          done={id=>{location.hash="album-"+id;load();}}/>}
        {!items.length && <p>No albums published yet.</p>}
        <div className="ab-grid">
          {album?album.photos.map((photo,i)=>
            <button className="ab-tile" key={photo.media_id} aria-label={"View photo "+(i+1)} onClick={()=>view(i)}>
              <Picture photo={photo}/></button>):
            items.map(a=><article key={a.id} className="ab-card">
              <a href={"#album-"+a.id}><div className="ab-tile"><Picture photo={a.photos[0]}/>
                <span className="ab-count">{a.photos.length} {a.photos.length===1?"photo":"photos"}</span></div>
                <h2>{a.title} ↗</h2></a>
              <SocialShare title={a.title} anchor={"album-"+a.id}/>
            </article>)}
        </div>
        {album && index!==null && <Viewer album={album} index={index} close={()=>view(null)}/>}
      </>}
    </div>
  </div>;
}
