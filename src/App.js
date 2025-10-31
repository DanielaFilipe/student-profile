import React, { useEffect, useState } from "react";
import { login, me, getProjects, addProject, getDashboard, getToken, clearToken } from "./api";

export default function App(){
    const [token, setToken] = useState(getToken());
    const [role, setRole] = useState("");
    const [projects, setProjects] = useState([]);
    const [error, setError] = useState("");

    async function refreshMe(){
        try{
            if(!getToken()){ setRole(""); return; }
            const info = await me();         // { id, username, role, ... }
            setRole(info.role || "");
        }catch(e){
            setRole("");
            setError(String(e.message||e));
        }
    }

    async function doLogin(){
        setError("");
        try{
            await login("admin","12345");    // usa o admin que registaste
            setToken(getToken());
            await refreshMe();
        }catch(e){ setError(String(e.message||e)); }
    }

    async function doLogout(){
        clearToken();
        setToken("");
        setRole("");
    }

    async function load(){
        setError("");
        try{ setProjects(await getProjects()); }
        catch(e){ setError(String(e.message||e)); }
    }

    async function create(){
        setError("");
        try{
            await addProject({ title:"Projeto 1", description:"Teste" });
            await load();
        }catch(e){ setError(String(e.message||e)); }
    }

    async function dash(){
        setError("");
        try{
            const d = await getDashboard();
            alert(d.message);
        }catch(e){ setError(String(e.message||e)); }
    }

    useEffect(()=>{ load(); },[]);
    useEffect(()=>{ refreshMe(); },[token]);

    const canCreate = !!token && role === "admin";

    return (
        <div style={{ textAlign:"center", marginTop:40 }}>
            <h1>Portfólio Full-Stack 🚀</h1>
            {error && <p style={{color:"red"}}>ERROR: {error}</p>}

            {!token ? (
                <button onClick={doLogin}>Login Admin</button>
            ) : (
                <>
                    <span style={{marginRight:10}}>Role: <b>{role || "?"}</b></span>
                    <button onClick={doLogout}>Logout</button>
                </>
            )}
            <div style={{ marginTop:10 }}>
                <button onClick={create} disabled={!canCreate}>Adicionar Projeto</button>
                <button onClick={dash} disabled={!token}>Ver Dashboard</button>
            </div>

            <h2>Projetos</h2>
            <ul style={{ listStyle:"none", padding:0 }}>
                {projects.map(p => <li key={p.id}>{p.title}</li>)}
            </ul>
        </div>
    );
}