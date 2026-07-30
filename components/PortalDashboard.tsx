"use client";
import { useEffect,useState } from "react";
import Link from "next/link";
export default function PortalDashboard({role}:{role:"student"|"trainer"}){
 const [data,setData]=useState<any>(null),[error,setError]=useState("");
 useEffect(()=>{fetch(`/api/${role}/dashboard`).then(async r=>{const d=await r.json();if(!r.ok)setError(d.error);else setData(d)})},[role]);
 if(error)return <div className="portal-page"><h2>{error}</h2></div>;
 if(!data)return <div className="portal-page"><h2>Loading your portal...</h2></div>;
 if(role==="student"){
  const es=data.enrollments||[];
  return <div className="portal-page"><div className="portal-head"><div><div className="eyebrow">STUDENT PORTAL</div><h1>Welcome, {data.user?.name||"Student"}</h1></div><Link href="/" className="btn btn-primary">Website</Link></div>
  <div className="metric-grid"><div className="metric"><span>Active Enrollments</span><strong>{es.length}</strong></div><div className="metric"><span>Assignments</span><strong>{es.reduce((n:any,e:any)=>n+e.batch.assignments.length,0)}</strong></div><div className="metric"><span>Materials</span><strong>{es.reduce((n:any,e:any)=>n+e.batch.materials.length,0)}</strong></div></div>
  {es.map((e:any)=><div className="course-panel" key={e.id}><h2>{e.batch.course.title}</h2><p><b>Batch:</b> {e.batch.name} · <b>Progress:</b> {e.progress?.completionPercent||0}%</p><div className="progressbar"><span style={{width:`${e.progress?.completionPercent||0}%`}}/></div><h3>Assignments</h3>{e.batch.assignments.map((a:any)=><div className="portal-row" key={a.id}><span>{a.title}</span><small>{a.dueDate?new Date(a.dueDate).toLocaleDateString():"No due date"}</small></div>)}<h3>Study Materials</h3>{e.batch.materials.map((m:any)=><div className="portal-row" key={m.id}><span>{m.title}</span>{m.fileUrl&&<a href={m.fileUrl} target="_blank">Open resource</a>}</div>)}</div>)}</div>
 }
 const bs=data.batches||[];
 return <div className="portal-page"><div className="portal-head"><div><div className="eyebrow">TRAINER PORTAL</div><h1>Welcome, {data.user?.name||"Trainer"}</h1></div><Link href="/" className="btn btn-primary">Website</Link></div>
 <div className="metric-grid"><div className="metric"><span>My Batches</span><strong>{bs.length}</strong></div><div className="metric"><span>Students</span><strong>{bs.reduce((n:any,b:any)=>n+b.enrollments.length,0)}</strong></div><div className="metric"><span>Assignments</span><strong>{bs.reduce((n:any,b:any)=>n+b.assignments.length,0)}</strong></div></div>
 {bs.map((b:any)=><div className="course-panel" key={b.id}><h2>{b.name}</h2><p>{b.course.title}</p><h3>Students</h3>{b.enrollments.map((e:any)=><div className="portal-row" key={e.id}><span>{e.student.user.name}</span><small>{e.progress?.completionPercent||0}% complete</small></div>)}</div>)}</div>
}