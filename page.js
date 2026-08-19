 "use client";
import {useState} from "react";

export default function Home(){
 const [messages,setMessages]=useState([{id:1,from:"bot",text:"Hi! Welcome to your chat app 👋"}]);
 const [text,setText]=useState("");
 function send(){
   const t=text.trim(); if(!t)return;
   setMessages(m=>[...m,{id:Date.now(),from:"me",text:t}]); setText("");
   setTimeout(()=>setMessages(m=>[...m,{id:Date.now()+1,from:"bot",text:"Demo reply — connect an AI/chat backend to make this live."}]),500);
 }
 return <main className="shell">
   <aside className="sidebar">
     <div className="brand">YEAKUB <span>CHAT</span></div>
     <button className="new">＋ New chat</button>
     <div className="side-title">Recent chats</div>
     <div className="chat-item active">💬 New conversation</div>
   </aside>
   <section className="chat">
     <header><div><b>New conversation</b><small>● Online</small></div><button className="icon">⋮</button></header>
     <div className="messages">{messages.map(x=><div key={x.id} className={"row "+x.from}><div className="bubble">{x.text}</div></div>)}</div>
     <div className="composer">
       <input value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Type a message..." />
       <button onClick={send}>➤</button>
     </div>
     <p className="hint">Demo UI • Connect your own backend/API for real messaging</p>
   </section>
 </main>
}