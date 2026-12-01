"use client";

import {createContext,useContext,useState} from "react";

export const profileOptions = {
  Role:["Accountant","Owner","Finance head"],
  "Accounting software":["Tally","Excel","Other"],
  "Monthly invoice volume":["Unknown","1–25","26–100","101+"],
  "Payment terms":["Milestones","Acceptance-based","Mixed"],
  "Registration status":["Unknown","Registered","Unregistered"],
};
type Profile={session:string;values:string[]};
const Context=createContext<{profile:Profile|null;save:(profile:Profile)=>void}>({profile:null,save:()=>{}});
export function CompanyProfileProvider({children}:{children:React.ReactNode}){
  const [profile,save]=useState<Profile|null>(null);
  return <Context.Provider value={{profile,save}}>{children}</Context.Provider>;
}
export function SetupForm({session,action,children}:{session:string;action:(form:FormData)=>Promise<void>;children:React.ReactNode}){
  const {save}=useContext(Context);
  return <form action={action} onSubmit={e=>{const data=new FormData(e.currentTarget);
    save({session,values:Object.keys(profileOptions).map(name=>String(data.get(name)))});}}>{children}</form>;
}
export function ProfileFields(){return <>{Object.entries(profileOptions).map(([name,options])=><label key={name}>{name}<select aria-label={name} name={name}>{options.map(option=><option key={option}>{option}</option>)}</select></label>)}</>}
export function ProfileSummary({session}:{session:string}){
  const {profile}=useContext(Context);
  return profile?.session===session?<details><summary>Company profile</summary><dl>{Object.keys(profileOptions).map((k,i)=><div key={k}><dt>{k}</dt><dd>{profile.values[i]}</dd></div>)}</dl></details>:null;
}
