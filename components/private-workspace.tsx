"use client";
import {useEffect,useState} from "react";
import { UserButton, useAuth } from "@clerk/nextjs";
import {ProfileSummary} from "./company-profile";
import Workspace from "./workspace";
export default function PrivateWorkspace({
  owner,
  session,
  expiresAt,
}: {
  owner: string;
  session: string;
  expiresAt: number;
}) {
  const { isLoaded, userId, sessionId } = useAuth();
  const [active,setActive]=useState(true);
  useEffect(()=>{
    let disposed=false,deadline=expiresAt;
    let timer:ReturnType<typeof setTimeout>;
    const schedule=()=>{clearTimeout(timer);timer=setTimeout(check,Math.max(1,Math.min(45000,deadline-Date.now())));};
    async function check(){
      try{const res=await fetch("/app/session-status",{cache:"no-store",redirect:"error",signal:AbortSignal.timeout(8000)});
        if(!res.ok)throw Error();
        const state=await res.json();
        if(state.session!==session||state.expiresAt<=Date.now())throw Error();
        deadline=state.expiresAt;if(!disposed){setActive(true);schedule();}
      }catch{if(!disposed)setActive(false);}
    }
    const onFocus=()=>{if(document.visibilityState==="visible")void check();};
    const onShow=(event:PageTransitionEvent)=>{if(event.persisted){setActive(false);void check();}};
    schedule();window.addEventListener("pageshow",onShow);document.addEventListener("visibilitychange",onFocus);
    return ()=>{disposed=true;clearTimeout(timer);window.removeEventListener("pageshow",onShow);document.removeEventListener("visibilitychange",onFocus);};
  },[expiresAt,session]);
  if (!active || !isLoaded || userId !== owner || sessionId !== session)
    return (
      <main className="auth-wrap">
        <p>Account session requires verification.</p>
        <a href="/app">Reload workspace</a>
      </main>
    );
  return (
    <>
      <div className="wrap account-bar">
        <span>Development account · Sample workspace</span>
        <ProfileSummary session={session}/><UserButton />
      </div>
      <Workspace key={session} mode="Authenticated sample" />
    </>
  );
}
