// src/api.js
const API_BASE = (import.meta?.env?.VITE_API_URL) || "http://localhost:5050";
const API = `${API_BASE}/api`;
const TOKEN_KEY = "token";

export function getToken(){ try{return localStorage.getItem(TOKEN_KEY)||""}catch{return""} }
export function setToken(t){ try{localStorage.setItem(TOKEN_KEY,t)}catch{} }
export function clearToken(){ try{localStorage.removeItem(TOKEN_KEY)}catch{} }

async function request(url, {method="GET", body, auth=false}={}){
    const headers = {"Content-Type":"application/json"};
    if(auth){
        const t = getToken();
        if(t) headers.Authorization = `Bearer ${t}`;
    }
    const res = await fetch(url, {method, headers, body: body?JSON.stringify(body):undefined});
    const isJson = (res.headers.get("content-type")||"").includes("application/json");
    const data = isJson ? await res.json().catch(()=>null) : null;
    if(!res.ok) throw new Error(`${method} ${new URL(url).pathname} failed: ${res.status}${data?.message?` - ${data.message}`:""}`);
    return data;
}

export async function register(username,password,role="admin"){
    return request(`${API}/auth/register`,{method:"POST",body:{username,password,role}});
}
export async function login(username,password){
    const data = await request(`${API}/auth/login`,{method:"POST",body:{username,password}});
    if(data?.token) setToken(data.token);
    return data;
}
export async function me(){
    return request(`${API}/auth/me`,{auth:true});
}
export async function getProjects(){
    return request(`${API}/projects`);
}
export async function addProject(project){
    return request(`${API}/projects`,{method:"POST",body:project,auth:true});
}
export async function getDashboard(){
    return request(`${API_BASE}/dashboard`,{auth:true});
}