"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function SecurePortal() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [projects, setProjects] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState<any>(null);

  // Form states
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [result, setResult] = useState("");
  const [tech, setTech] = useState("");
  const [link, setLink] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [currentImageUrl, setCurrentImageUrl] = useState("");

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await fetch("/api/auth");
      const { authenticated } = await res.json();
      if (authenticated) {
        setIsAuthenticated(true);
        fetchProjects();
      }
    } catch {
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchProjects = async () => {
    try {
      const res = await fetch("/api/projects");
      const data = await res.json();
      setProjects(data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    
    if (res.ok) {
      setIsAuthenticated(true);
      fetchProjects();
    } else {
      alert("Invalid credentials / Rate Limit Exceeded");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setIsAuthenticated(false);
  };

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const formData = new FormData();
    if (isEditing) formData.append("id", isEditing.id);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("result", result);
    formData.append("tech", tech);
    formData.append("link", link);
    formData.append("imageUrl", currentImageUrl);
    if (imageFile) {
      formData.append("projectImage", imageFile);
    }

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        body: formData
      });

      if (!res.ok) {
         if (res.status === 401) alert("Unauthorized. Session may have expired.");
         else alert("Failed to save. Check inputs or file size (Max 5MB).");
         return;
      }

      setIsEditing(null);
      setTitle("");
      setDescription("");
      setResult("");
      setTech("");
      setLink("");
      setImageFile(null);
      setCurrentImageUrl("");
      
      const fileInput = document.getElementById("imageUpload") as HTMLInputElement;
      if (fileInput) fileInput.value = "";
      
      fetchProjects();
    } catch (error) {
      console.error(error);
      alert("Upload failed.");
    }
  };

  const editProject = (p: any) => {
    setIsEditing(p);
    setTitle(p.title);
    setDescription(p.description);
    setResult(p.result);
    setTech(Array.isArray(p.tech) ? p.tech.join(", ") : "");
    setLink(p.link || "");
    setCurrentImageUrl(p.imageUrl || "");
    setImageFile(null);
  };

  const deleteProject = async (id: string) => {
    if (confirm("Are you sure you want to completely remove this project?")) {
      const res = await fetch(`/api/projects?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchProjects();
      } else {
        alert("Delete failed. Verification required.");
      }
    }
  };

  if (isLoading) {
    return <div className="min-h-screen bg-black flex items-center justify-center text-white font-bold">Verifying Secure Context...</div>;
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center bg-black px-4">
        <form onSubmit={handleLogin} className="w-full max-w-sm glass-card p-8 rounded-2xl flex flex-col space-y-6 animate-fade-in border border-[rgba(255,255,255,0.05)]">
          <h2 className="text-3xl font-heading font-black text-white text-center">Secure <span className="text-[#FFD700]">Portal</span></h2>
          <div>
            <label className="text-xs text-text-secondary uppercase tracking-widest mb-2 block">Agent Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full bg-[rgba(255,255,255,0.05)] text-white p-3 rounded-lg border border-[rgba(255,255,255,0.1)] focus:border-[#FFD700] outline-none" />
          </div>
          <div>
            <label className="text-xs text-text-secondary uppercase tracking-widest mb-2 block">Agent Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full bg-[rgba(255,255,255,0.05)] text-white p-3 rounded-lg border border-[rgba(255,255,255,0.1)] focus:border-[#FFD700] outline-none" />
          </div>
          <button type="submit" className="w-full py-4 text-black bg-[#FFD700] hover:bg-white font-bold rounded-full transition-colors">Authenticate</button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 bg-black text-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex justify-between items-center mb-12 border-b border-[rgba(255,255,255,0.1)] pb-6">
          <h1 className="text-4xl lg:text-5xl font-heading font-black">Portal <span className="text-[#FFD700]">Command</span></h1>
          <button onClick={handleLogout} className="px-6 py-2 border border-[#FFD700] text-[#FFD700] hover:bg-[#FFD700] hover:text-black rounded-full font-bold transition-colors">End Session</button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          {/* Form */}
          <div className="lg:col-span-1 border border-[rgba(255,255,255,0.05)] rounded-2xl p-6 sticky top-32 bg-[rgba(0,0,0,0.5)] backdrop-blur-md">
            <h2 className="text-xl font-bold mb-6 text-[#FFD700]">{isEditing ? "Modify Project Array" : "Deploy Project Entry"}</h2>
            <form onSubmit={submitForm} className="space-y-4">
              <div>
                <label className="text-xs text-text-secondary uppercase block mb-1">Title</label>
                <input value={title} onChange={e => setTitle(e.target.value)} required className="w-full bg-[rgba(255,255,255,0.05)] p-2 rounded border border-[rgba(255,255,255,0.1)] focus:border-[#FFD700] outline-none text-sm" />
              </div>
              <div>
                <label className="text-xs text-text-secondary uppercase block mb-1">Description</label>
                <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3} required className="w-full bg-[rgba(255,255,255,0.05)] p-2 rounded border border-[rgba(255,255,255,0.1)] focus:border-[#FFD700] outline-none resize-none text-sm leading-relaxed" />
              </div>
              
              <div className="p-3 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] rounded mb-4">
                <label className="text-xs text-[#FFD700] font-bold uppercase block mb-2">Visual Asset (Image)</label>
                {currentImageUrl && !imageFile && (
                  <div className="mb-2 relative w-full h-24 rounded overflow-hidden">
                    <Image src={currentImageUrl} alt="Preview" fill className="object-cover" />
                  </div>
                )}
                {imageFile && (
                  <p className="text-xs text-green-400 mb-2 truncate">Selected: {imageFile.name}</p>
                )}
                <input id="imageUpload" type="file" accept="image/*" onChange={e => setImageFile(e.target.files?.[0] || null)} className="w-full text-xs text-text-secondary file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[rgba(255,255,255,0.1)] file:text-white hover:file:bg-[#FFD700] hover:file:text-black transition-all cursor-pointer" />
              </div>

              <div>
                <label className="text-xs text-text-secondary uppercase block mb-1">Result Metric</label>
                <input value={result} onChange={e => setResult(e.target.value)} required className="w-full bg-[rgba(255,255,255,0.05)] p-2 rounded border border-[rgba(255,255,255,0.1)] focus:border-[#FFD700] outline-none text-sm" />
              </div>
              <div>
                <label className="text-xs text-text-secondary uppercase block mb-1">Stack (CSV)</label>
                <input value={tech} onChange={e => setTech(e.target.value)} required placeholder="Next.js, Node.js" className="w-full bg-[rgba(255,255,255,0.05)] p-2 rounded border border-[rgba(255,255,255,0.1)] focus:border-[#FFD700] outline-none text-sm" />
              </div>
              <div>
                <label className="text-xs text-text-secondary uppercase block mb-1">Target URL</label>
                <input value={link} onChange={e => setLink(e.target.value)} placeholder="https://..." type="url" className="w-full bg-[rgba(255,255,255,0.05)] p-2 rounded border border-[rgba(255,255,255,0.1)] focus:border-[#FFD700] outline-none text-sm" />
              </div>
              
              <div className="pt-4 flex gap-4">
                <button type="submit" className="flex-1 py-3 bg-[#FFD700] hover:bg-white text-black font-bold rounded transition-colors text-sm uppercase cursor-pointer">
                  {isEditing ? "Sync Data" : "Deploy"}
                </button>
                {isEditing && (
                  <button type="button" onClick={() => { setIsEditing(null); setImageFile(null); setCurrentImageUrl(""); const f = document.getElementById("imageUpload") as HTMLInputElement; if (f) f.value = ""; }} className="flex-1 py-3 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white font-bold rounded transition-colors text-sm uppercase cursor-pointer">
                    Abort
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* List */}
          <div className="lg:col-span-2 space-y-4">
             {projects.map((p) => (
                <div key={p.id} className="bg-[rgba(255,255,255,0.02)] rounded-2xl border border-[rgba(255,255,255,0.05)] relative flex flex-col sm:flex-row overflow-hidden">
                  
                  {p.imageUrl && (
                    <div className="relative w-full sm:w-1/3 h-48 sm:h-auto border-r border-[rgba(255,255,255,0.05)]">
                      <Image src={p.imageUrl} alt={p.title} fill className="object-cover filter grayscale hover:grayscale-0 transition-all duration-500" />
                    </div>
                  )}

                  <div className={`p-6 flex-1 pr-32 ${!p.imageUrl ? 'w-full' : ''}`}>
                    <h3 className="text-2xl font-bold text-white mb-2">{p.title}</h3>
                    <p className="text-sm text-text-secondary mb-3">{p.description}</p>
                    {p.link && <a href={p.link} target="_blank" className="text-xs text-blue-400 hover:underline block mb-3 truncate max-w-xs cursor-pointer">{p.link}</a>}
                    <div className="flex flex-wrap gap-2 mb-3">
                      {p.tech.map((t: string, i: number) => (
                        <span key={i} className="text-[10px] uppercase bg-black text-[#FFD700] px-2 py-1 rounded border border-[rgba(255,215,0,0.2)]">{t}</span>
                      ))}
                    </div>
                  </div>

                  <div className="absolute top-6 right-6 flex flex-col gap-2">
                    <button onClick={() => editProject(p)} className="px-5 py-2 bg-[rgba(255,255,255,0.1)] hover:bg-[#FFD700] hover:text-black rounded text-sm font-bold transition-colors cursor-pointer">Configure</button>
                    <button onClick={() => deleteProject(p.id)} className="px-5 py-2 bg-[rgba(255,255,255,0.1)] hover:bg-red-500 hover:text-white rounded text-sm font-bold transition-colors cursor-pointer">Purge</button>
                  </div>
                </div>
             ))}
             {projects.length === 0 && (
               <div className="p-12 text-center border-dashed border-2 border-[rgba(255,255,255,0.1)] rounded-xl">
                 <p className="text-text-secondary text-lg">Empty Data Node. Upload projects to begin.</p>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
}
